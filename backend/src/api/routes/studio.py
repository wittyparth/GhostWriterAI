"""
Studio routes: series planning and Voice DNA.

- POST /api/v1/studio/series/plan     notes -> a connected arc of N posts, aware of what was already published
- POST /api/v1/studio/voice-dna       sample posts -> measurable voice fingerprint (optionally saved to the profile)
"""

import logging
import re
import statistics
from typing import Any

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from src.api.routes.auth import get_current_user
from src.database import get_session
from src.database.models import BrandProfile, Post, User
from src.llm.gemini import get_gemini_client

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/v1/studio", tags=["studio"])


# ------------------------------------------------------------------ series

class SeriesRequest(BaseModel):
    notes: str = Field(..., min_length=20, max_length=6000, description="Raw notes, commit log, PR titles, anything real")
    count: int = Field(default=4, ge=2, le=6)


@router.post("/series/plan")
async def plan_series(
    request: SeriesRequest,
    session: AsyncSession = Depends(get_session),
    user: User = Depends(get_current_user),
):
    """Turn raw notes into a connected arc of posts, avoiding what the author already published."""
    profile = (await session.execute(select(BrandProfile).where(BrandProfile.user_id == user.user_id))).scalar_one_or_none()
    past = (
        await session.execute(
            select(Post.raw_idea).where(Post.user_id == user.user_id, Post.status == "completed").order_by(Post.created_at.desc()).limit(8)
        )
    ).scalars().all()

    pillars = [p.get("name") for p in (profile.content_pillars or [])] if profile else []
    prompt = f"""Plan a LinkedIn series of {request.count} connected posts from the author's real notes.

AUTHOR: {user.name}, {getattr(profile, 'professional_title', '') or ''}
CONTENT PILLARS: {pillars}
AUDIENCE: {getattr(profile, 'target_audience', '') or 'general professionals'}
ALREADY PUBLISHED (do not repeat these angles): {list(past)}

NOTES (the ONLY source of facts):
{request.notes}

Rules:
- The posts form ONE story arc where each post makes the next one worth reading (e.g. the problem, what was tried, the turn, the result with honest limits).
- Use ONLY facts from the NOTES. Never invent numbers, names, companies or outcomes.
- Keep before/after pairs together exactly as written (for example 25.9% to 48.1%). Never turn an improvement into a negative or drop the baseline.
- Each post "idea" is written in the author's first person as a one or two sentence raw idea they could paste into a post generator.
- Mix formats: use "carousel" for step-by-step or comparison content, "text" for a story or opinion.
- Order matters: later posts may refer back to earlier ones.
- Connect posts by a shared THEME or principle that is visible in the notes (for example 'never trust the model's own claim, verify it'). NEVER state that one project uses, powers or came from another unless the notes say so.

Return JSON: {{"series_title": "...", "arc": "one sentence on the story across the series",
"posts": [{{"order": 1, "role": "short label such as The problem", "idea": "...", "pillar": "one of the pillars", "format": "carousel|text", "why": "one sentence on why this post comes here"}}]}}"""
    try:
        data = await get_gemini_client().generate_json(prompt=prompt, temperature=0.3, max_output_tokens=2500)
    except Exception as e:
        logger.error(f"Series planning failed: {e}")
        raise HTTPException(status_code=502, detail="Could not plan the series right now. Please try again.")
    # Grounding pass: delete any claim or cross-project link that the notes do not state
    try:
        check = f"""You are a strict fact-checking editor.

NOTES (the ONLY allowed facts):
{request.notes}

PLAN (JSON):
{data}

Rewrite the plan so that every number, tool, outcome and connection between projects is stated in the NOTES. Delete or rephrase unsupported claims
(for example a claim that one project uses or powers another, unless the notes say so). Keep the arc by shared theme. Keep the same JSON keys and number of posts.
Never mention the notes or what is missing; just write clean ideas in the author's first person."""
        fixed = await get_gemini_client().generate_json(prompt=check, temperature=0.1, max_output_tokens=2500)
        if isinstance(fixed.get("posts"), list) and len(fixed["posts"]) >= 2:
            data = fixed
    except Exception as e:
        logger.warning(f"Series grounding skipped: {e}")
    posts = [p for p in (data.get("posts") or []) if isinstance(p, dict) and p.get("idea")]
    for i, p in enumerate(posts, 1):
        p["order"] = i
        for key in ("idea", "role", "why"):
            if isinstance(p.get(key), str):
                p[key] = re.sub(r"\s*[\u2014\u2013]\s*", ", ", p[key])
        p["format"] = p.get("format") if p.get("format") in ("carousel", "text") else "text"
    return {"series_title": data.get("series_title", "Your series"), "arc": data.get("arc", ""), "posts": posts[: request.count]}


# --------------------------------------------------------------- voice DNA

class VoiceRequest(BaseModel):
    samples: list[str] = Field(..., min_length=1, max_length=8)
    apply: bool = False


def _metrics(samples: list[str]) -> dict[str, Any]:
    text = "\n\n".join(samples)
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n+", text) if len(s.split()) > 1]
    lens = [len(s.split()) for s in sentences] or [0]
    words = re.findall(r"[A-Za-z']+", text)
    paras = [p for p in re.split(r"\n\s*\n", text) if p.strip()]
    first_person = sum(1 for w in words if w.lower() in {"i", "i'm", "i've", "my", "me", "we", "our"})
    return {
        "avg_sentence_words": round(statistics.mean(lens), 1),
        "sentence_variety": round(statistics.pstdev(lens), 1),
        "avg_paragraph_sentences": round(len(sentences) / max(len(paras), 1), 1),
        "question_rate": round(text.count("?") / max(len(sentences), 1), 2),
        "numbers_per_100_words": round(100 * len(re.findall(r"\d[\d.,]*", text)) / max(len(words), 1), 1),
        "first_person_share": round(first_person / max(len(words), 1), 3),
        "emoji_count": len(re.findall(r"[\U0001F300-\U0001FAFF☀-➿]", text)),
        "em_dash_count": text.count("—") + text.count("–"),
        "hashtag_count": len(re.findall(r"#\w+", text)),
        "word_count": len(words),
    }


@router.post("/voice-dna")
async def voice_dna(
    request: VoiceRequest,
    session: AsyncSession = Depends(get_session),
    user: User = Depends(get_current_user),
):
    """Extract a measurable voice fingerprint from the author's own writing."""
    samples = [s.strip() for s in request.samples if len(s.strip()) > 80]
    if not samples:
        raise HTTPException(status_code=400, detail="Add at least one sample post (80+ characters).")
    metrics = _metrics(samples)
    numbered = "\n\n".join(f"SAMPLE {i + 1}:\n{s[:2500]}" for i, s in enumerate(samples))
    prompt = f"""Analyse how this author writes. Describe ONLY what the samples show.

{numbered}

Return JSON:
{{"summary": "2 sentences describing the voice in plain words",
"openers": ["up to 3 typical ways they open a post, as short patterns"],
"signature_moves": ["up to 4 habits that make it sound like them"],
"vocabulary": ["up to 6 characteristic words or phrases actually used"],
"never_say": ["up to 5 things this author clearly avoids or would never write (hype words, clichés), inferred from the samples' restraint"],
"tone": {{"formality": 0-100, "humor": 0-100, "emotion": 0-100, "technicality": 0-100}}}}"""
    try:
        qual = await get_gemini_client().generate_json(prompt=prompt, temperature=0.2, max_output_tokens=1200)
    except Exception as e:
        logger.error(f"Voice DNA failed: {e}")
        raise HTTPException(status_code=502, detail="Could not analyse the voice right now. Please try again.")

    dna = {"metrics": metrics, **{k: qual.get(k) for k in ("summary", "openers", "signature_moves", "vocabulary", "never_say", "tone")}}

    if request.apply:
        profile = (await session.execute(select(BrandProfile).where(BrandProfile.user_id == user.user_id))).scalar_one_or_none()
        if not profile:
            raise HTTPException(status_code=404, detail="Create your brand profile first.")
        profile.sample_posts = samples
        prefs = dict(profile.tone_preferences or {})
        prefs["voice_dna"] = dna
        profile.tone_preferences = prefs
        if dna.get("summary"):
            profile.brand_voice = dna["summary"]
        await session.commit()
    return dna
