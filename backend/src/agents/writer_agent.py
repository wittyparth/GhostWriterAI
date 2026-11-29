"""
Writer Agent - Content generation specialist.

Generates hooks, body content, and CTAs for LinkedIn posts.
"""

import json
import re
from typing import Any
from src.agents.base_agent import BaseAgent
from src.models.schemas import WriterOutput, HookVariation


class WriterAgent(BaseAgent[WriterOutput]):
    """Generates LinkedIn post content with multiple hook variations."""
    
    agent_name = "writer"
    
    @property
    def system_prompt(self) -> str:
        return """You are a ghostwriter who sounds like one specific human being, not like an AI.

Write the post the way this person would tell it to a smart colleague over coffee.

CRAFT RULES
- Open with a concrete moment, a surprising result or a plain-spoken claim. Never open with a question or a platitude.
- Tell it as a short story: what was happening, what they tried, what actually changed, what is still unresolved.
- Use at most 2-3 numbers, and ONLY numbers that appear in the idea, the user's answers or the brand profile. Never invent figures, names, companies, quotes, dates or outcomes. If a detail is missing, leave it out or speak generally.
- Stay on THIS post's idea. Do NOT import facts, systems or projects from elsewhere in the profile, interview or earlier posts unless the idea itself links them. Never present one project's details as part of another.
- Include an honest caveat or limit ONLY if one is stated in the idea, the user's answers or the brand profile (what did not work, what is not proven). If none is given, do not invent one.
- Vary sentence length. Mix short and long. Write in flowing short paragraphs of 1-3 sentences, not one-line staccato fragments.
- Explain jargon in plain words for a smart non-specialist, in one clause.
- Match the BRAND VOICE, personality, preferred phrases and the WORDS TO AVOID exactly.
- End with a specific question that only someone in this audience could answer, not a generic "What do you think?".

BANNED (never use): "No magic here", "Just X." closers, em-dashes, emoji, arrow or checkmark bullets, "Here's the thing", "Let that sink in", "game-changer", "unlock", "In today's fast-paced world", "I'm thrilled/excited to share", "Ship early. Ship often.", "It's not X, it's Y" constructions, rhetorical-question openers, hashtags inside the body, and any closing moral like "Perfection is the enemy of progress".

OUTPUT
- 3 HOOK variations (each a different angle: result-first, moment-first, contrarian), each scored 1-10 honestly with a reason.
- BODY (120-220 words; plain paragraphs separated by blank lines; a short plain list is allowed only if the content is truly a list, using "1." style numbering).
- CTA (one specific question).
- 3-5 HASHTAGS (words only).

Respond in JSON:
{
  "hooks": [
    {"version": 1, "text": "Hook text here", "hook_type": "personal_story", "score": 8.5, "reasoning": "Why this works"}
  ],
  "body_content": "The formatted body content with\\n\\nproper line breaks",
  "cta": "What's your experience with this?",
  "hashtags": ["leadership", "startup", "growthmindset"],
  "formatting_metadata": {"word_count": 150, "reading_time_seconds": 45}
}"""
    
    async def _execute(self, input_data: dict[str, Any]) -> WriterOutput:
        idea = input_data.get("raw_idea", "")
        strategy = input_data.get("strategy", {})
        user_answers = input_data.get("user_answers", {})
        brand_profile = input_data.get("brand_profile", {})
        
        # Build comprehensive brand context
        brand_context = f"""
BRAND VOICE: {brand_profile.get('brand_voice', 'Professional and authentic')}
WRITING STYLE: {brand_profile.get('writing_style', 'conversational')}
PERSONALITY TRAITS: {', '.join(brand_profile.get('personality_traits', []))}

AUTHOR CONTEXT:
- Title: {brand_profile.get('professional_title', 'Professional')}
- Industry: {brand_profile.get('industry', 'Business')}
- Experience: {brand_profile.get('years_of_experience', 'N/A')} years
- Company: {brand_profile.get('company_name', '')}

WORDS TO USE: {', '.join(brand_profile.get('words_to_use', []))}
WORDS TO AVOID: {', '.join(brand_profile.get('words_to_avoid', []))}

UNIQUE POSITIONING: {brand_profile.get('unique_positioning', '')}
UNIQUE PERSPECTIVE: {brand_profile.get('unique_perspective', '')}

ACHIEVEMENTS TO REFERENCE: {', '.join(brand_profile.get('achievements', []))}
PERSONAL EXPERIENCES: {', '.join(brand_profile.get('personal_experiences', []))}
""".strip()
        
        memory = brand_profile.get("memory") or []
        memory_block = ""
        if memory:
            items = "\n".join(f'- "{m["title"]}" ({m["date"]}): {m["snippet"]}' for m in memory)
            memory_block = (
                "AUTHOR'S EARLIER POSTS (their own memory; you may build on these):\n" + items + "\n"
                "Reference the most relevant earlier post in ONE plain sentence near the start, anchored on its exact date, e.g. "
                "'On Nov 26 I shared how I fine-tuned the model; this is what happened when I tested it.' "
                "Do NOT restate its numbers or repeat its content, and never invent details about it beyond what is shown above. "
                "Never say 'a couple of weeks ago' or any relative time; use the date."
            )
        dna = brand_profile.get("voice_dna") or {}
        samples = brand_profile.get("sample_posts") or []
        voice_block = ""
        if dna or samples:
            m = dna.get("metrics", {})
            voice_block = "VOICE DNA (measured from the author's own posts; match it closely):\n"
            if m:
                voice_block += (
                    f"- Average sentence: {m.get('avg_sentence_words')} words (variety {m.get('sentence_variety')}); "
                    f"paragraph: {m.get('avg_paragraph_sentences')} sentences; questions per sentence: {m.get('question_rate')}; "
                    f"emoji: {m.get('emoji_count')}; hashtags in their posts: {m.get('hashtag_count')}\n"
                )
            for key, label in (("openers", "Typical openers"), ("signature_moves", "Signature moves"), ("vocabulary", "Their vocabulary"), ("never_say", "Never says")):
                if dna.get(key):
                    voice_block += f"- {label}: {dna[key]}\n"
            if samples:
                voice_block += "Their own writing for rhythm (do NOT copy sentences or facts from it):\n" + "\n---\n".join(s[:700] for s in samples[:2]) + "\n"
        prompt = f"""Write a LinkedIn post based on:

IDEA: {idea}

STRATEGY:
- Format: {strategy.get('recommended_format', 'text')}
- Structure: {strategy.get('structure_type', 'story_post')}
- Tone: {strategy.get('tone', 'conversational')}
- Hook Types to Use: {strategy.get('hook_types', ['personal_story'])}
- Triggers: {strategy.get('psychological_triggers', ['curiosity_gap'])}

USER'S ADDITIONAL CONTEXT:
{user_answers}

{memory_block}

{voice_block}

{brand_context}

Generate 3 hook variations, body content, CTA, and hashtags.
The content should feel like it was written by this specific person with their unique voice."""
        
        result = await self.generate_structured(prompt)
        result = await self._ground(result, idea, user_answers, brand_profile)
        result["memory_used"] = memory
        return WriterOutput(**_sanitize_output(result))

    async def _ground(self, result: dict[str, Any], idea: str, user_answers: Any, brand_profile: dict[str, Any]) -> dict[str, Any]:
        """Grounding pass: drop any claim that is not supported by what the author actually told us.

        Creative models love to invent numbers, tools and outcomes. This second pass checks the draft against the
        only allowed sources (idea, interview answers, brand profile) and rewrites it without unsupported claims.
        Falls back to the original draft if the check fails, so it can never block a post.
        """
        try:
            source = (
                f"IDEA: {idea}\n\nINTERVIEW ANSWERS: {user_answers}\n\n"
                f"PROFILE ACHIEVEMENTS: {brand_profile.get('achievements', [])}\n"
                f"PROFILE EXPERIENCES: {brand_profile.get('personal_experiences', [])}\n"
                f"EARLIER POSTS (title, date, snippet): {[(m.get('title'), m.get('date'), m.get('snippet')) for m in (brand_profile.get('memory') or [])]}\n"
                "A single sentence that refers to an earlier post by its date and topic IS supported."
            )
            check = f"""You are a strict fact-checking editor.

SOURCE (the ONLY allowed facts):
{source}

DRAFT (JSON):
{json.dumps({k: result.get(k) for k in ("hooks", "body_content", "cta", "hashtags")}, ensure_ascii=False)}

Rewrite the draft so that EVERY factual claim, number, tool, system, team, customer or outcome is supported by the SOURCE.
- Delete any statement about a different project, system or earlier post that is not part of the IDEA (even if it is true elsewhere), unless it is the single dated callback sentence.
- Delete or generalize anything unsupported (invented metrics, invented examples, "I've used this across X" when the source does not say so).
- Keep the voice, the structure and the strongest lines. Keep supported numbers exactly.
- Remove generic closers such as "No magic here", "Just X." and any moral lesson that is not in the source.
- Do not add new facts. Do not use em-dashes.
- NEVER mention the source, the facts, what you cannot share, or what is unspecified. Silently omit unsupported material; the post must read as the author's own words, and keep it 120-200 words using the author's own specifics from the interview answers.
Return JSON with keys: hooks (same objects), body_content, cta, hashtags, and a fact check:
  "verified": up to 5 objects {{"claim": "short claim kept in the post", "source": "Your idea" | "Your interview answer" | "Your profile" | "Earlier post (<date>)"}},
  "removed": a list of short descriptions of unsupported claims you deleted or generalized (empty list if none)."""
            fixed = await self.generate_structured(check)
            leaked = re.search(
                r"(the facts|facts don.t|i cannot share|i can.t share|not specified|unspecified|source says|as an ai)",
                json.dumps({k: fixed.get(k) for k in ("hooks", "body_content", "cta")}, ensure_ascii=False),
                re.I,
            )
            if fixed.get("body_content") and fixed.get("hooks") and not leaked:
                result = {**result, **{k: fixed[k] for k in ("hooks", "body_content", "cta", "hashtags") if k in fixed}}
                result["fact_check"] = {
                    "verified": [v for v in (fixed.get("verified") or []) if isinstance(v, dict)][:5],
                    "removed": [str(x) for x in (fixed.get("removed") or [])][:6],
                }
        except Exception:  # never block a post on the checker
            pass
        return result


def _clean(text: str) -> str:
    """Hard style rule enforced in code (models ignore bans): no em/en-dashes."""
    if not isinstance(text, str):
        return text
    text = re.sub(r"\s*[\u2014\u2013]\s*", ", ", text)
    return text.replace(", ,", ",").replace(",.", ".")


def _sanitize_output(result: dict[str, Any]) -> dict[str, Any]:
    for h in result.get("hooks", []) or []:
        if isinstance(h, dict) and "text" in h:
            h["text"] = _clean(h["text"])
    for key in ("body_content", "cta"):
        if key in result:
            result[key] = _clean(result[key])
    return result
