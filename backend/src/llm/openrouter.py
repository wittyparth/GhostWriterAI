"""
OpenRouter client (OpenAI-compatible) with the same interface as GeminiClient.

Defaults to a cheap, strong open model (DeepSeek) instead of premium models.
Embeddings (RAG) are delegated to Gemini when a key is available.
"""

import json
import logging
import re
from typing import Any

import httpx

from src.config.settings import get_settings
from src.llm.gemini import GeminiClient

logger = logging.getLogger(__name__)

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
# USD per million tokens (approximate, DeepSeek-class pricing)
_IN, _OUT = 0.27, 1.10


class OpenRouterClient(GeminiClient):
    def __init__(self, model: str | None = None):
        self.settings = get_settings()
        key = self.settings.openrouter_api_key
        if not key or not key.get_secret_value():
            raise RuntimeError("OPENROUTER_API_KEY is not set")
        self._key = key.get_secret_value()
        self.model = model or self.settings.openrouter_model
        self.embedding_model = self.settings.embedding_model
        self.client = None  # Gemini SDK client created lazily for embeddings only
        self.total_input_tokens = 0
        self.total_output_tokens = 0
        self.total_embedding_tokens = 0
        self._http = httpx.AsyncClient(timeout=120)
        logger.info(f"OpenRouterClient initialized with model: {self.model}")

    async def generate(
        self,
        prompt: str,
        system_instruction: str | None = None,
        temperature: float = 0.7,
        max_output_tokens: int = 4096,
        response_schema: dict[str, Any] | None = None,
        model: str | None = None,
    ) -> str:
        messages = []
        sys_text = system_instruction or ""
        body: dict[str, Any] = {
            "model": model or self.model,
            "temperature": temperature,
            "max_tokens": max(max_output_tokens, 4096),
        }
        if response_schema:
            sys_text += (
                "\n\nRespond ONLY with a single valid JSON object (no markdown, no prose) "
                f"that conforms to this JSON schema:\n{json.dumps(response_schema)}"
            )
            body["response_format"] = {"type": "json_object"}
        if sys_text.strip():
            messages.append({"role": "system", "content": sys_text.strip()})
        messages.append({"role": "user", "content": prompt})
        body["messages"] = messages

        headers = {
            "Authorization": f"Bearer {self._key}",
            "HTTP-Referer": "https://github.com/ghostwriter-ai",
            "X-Title": "GhostWriter AI",
        }
        try:
            r = await self._http.post(OPENROUTER_URL, json=body, headers=headers)
            r.raise_for_status()
            data = r.json()
            usage = data.get("usage") or {}
            self.total_input_tokens += usage.get("prompt_tokens", 0)
            self.total_output_tokens += usage.get("completion_tokens", 0)
            return data["choices"][0]["message"]["content"] or ""
        except Exception as e:
            logger.error(f"OpenRouter generation failed: {e}")
            raise

    async def generate_json(self, prompt, system_instruction=None, temperature=0.3,
                            max_output_tokens=4096, response_schema=None, model=None):
        if not response_schema:
            prompt = f"{prompt}\n\nRespond ONLY with valid JSON, no other text."
        last: Exception | None = None
        for _ in range(2):
            text = await self.generate(
                prompt, system_instruction, temperature, max_output_tokens,
                response_schema or {"type": "object"}, model,
            )
            try:
                return json.loads(_extract_json(text))
            except json.JSONDecodeError as e:
                last = e
                logger.warning(f"Bad JSON from OpenRouter, retrying: {e}")
        raise ValueError(f"Invalid JSON from OpenRouter: {last}")

    async def embed(self, texts, task_type="RETRIEVAL_DOCUMENT"):
        if self.client is None:
            from google import genai
            self.client = genai.Client(api_key=self.settings.gemini_api_key.get_secret_value())
        return await super().embed(texts, task_type)

    def get_cost_estimate(self) -> dict[str, float]:
        cost = self.total_input_tokens / 1e6 * _IN + self.total_output_tokens / 1e6 * _OUT
        return {
            "input_tokens": self.total_input_tokens,
            "output_tokens": self.total_output_tokens,
            "embedding_tokens": self.total_embedding_tokens,
            "total_cost_usd": round(cost, 6),
        }


def _extract_json(text: str) -> str:
    t = text.strip()
    m = re.search(r"```(?:json)?\s*(.*?)```", t, re.S)
    if m:
        t = m.group(1).strip()
    if not t.startswith(("{", "[")):
        s, e = t.find("{"), t.rfind("}")
        if s != -1 and e > s:
            t = t[s:e + 1]
    return t
