"""
Author memory: recall relevant earlier posts so new posts can build on them.

Lightweight, dependency-free retrieval (TF-IDF style token overlap) over the author's own
completed posts. Deterministic, free and fast; good enough for a personal archive of dozens of posts.
"""

import math
import re
from collections import Counter
from datetime import datetime
from typing import Any
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from src.database.models import Post

_STOP = set(
    "a an the and or but if then of to in on for with at by from as is are was were be been it its this that these those "
    "i we you they he she my our your their me us them not no so do did does have has had will would can could should "
    "just about into over than too very more most some any what which who when where why how all each".split()
)
_NUM = re.compile(r"\d[\d.,]*\s?(?:%|x|k|ms|s)?", re.I)


def _tokens(text: str) -> list[str]:
    return [t for t in re.findall(r"[a-z0-9][a-z0-9\-+.]*", text.lower()) if t not in _STOP and len(t) > 1]


def _snippet(content: str, limit: int = 220) -> str:
    body = [p.strip() for p in content.split("\n\n") if p.strip()]
    text = " ".join(body[1:3]) if len(body) > 2 else " ".join(body)
    return (text[:limit] + "...") if len(text) > limit else text


async def recall(
    session: AsyncSession,
    user_id: UUID,
    query: str,
    k: int = 2,
    exclude_post_id: UUID | None = None,
) -> list[dict[str, Any]]:
    """Return up to k earlier completed posts most relevant to `query`.

    Each item: {post_id, title, date, snippet, numbers, score}. Posts with no overlap are never returned.
    """
    stmt = select(Post).where(Post.user_id == user_id, Post.status == "completed", Post.final_content.is_not(None))
    posts = [p for p in (await session.execute(stmt)).scalars().all() if p.post_id != exclude_post_id]
    if not posts:
        return []

    docs = {p.post_id: _tokens(f"{p.raw_idea} {p.raw_idea} {p.final_content}") for p in posts}
    df: Counter[str] = Counter()
    for toks in docs.values():
        df.update(set(toks))
    n = len(docs)
    q = Counter(_tokens(query))
    if not q:
        return []

    scored = []
    for p in posts:
        tf = Counter(docs[p.post_id])
        length = max(len(docs[p.post_id]), 1)
        score = sum(
            (tf[t] / length) * math.log(1 + n / (1 + df[t])) * qc
            for t, qc in q.items()
            if t in tf
        )
        if score > 0:
            scored.append((score, p))
    scored.sort(key=lambda x: x[0], reverse=True)

    top = scored[0][0] if scored else 0
    scored = [x for x in scored if x[0] >= 0.5 * top]  # only clearly relevant posts
    out = []
    for score, p in scored[:k]:
        created: datetime | None = p.created_at
        out.append(
            {
                "post_id": str(p.post_id),
                "title": (p.raw_idea or "")[:140],
                "date": created.strftime("%b %d") if created else "",
                "snippet": _snippet(p.final_content or ""),
                "numbers": list(dict.fromkeys(m.strip() for m in _NUM.findall(p.final_content or "")))[:4],
                "score": round(score, 4),
            }
        )
    return out
