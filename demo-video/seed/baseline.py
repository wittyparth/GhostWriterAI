"""Generic baseline: same model, plain prompt, no brand profile, no agents."""
import os, httpx, json
idea = open("live_idea.txt").read().strip()
r = httpx.post("https://openrouter.ai/api/v1/chat/completions", timeout=120,
    headers={"Authorization": f"Bearer {os.environ['OPENROUTER_API_KEY']}"},
    json={"model": "deepseek/deepseek-chat-v3.1", "messages": [{"role": "user", "content": f"Write a LinkedIn post about: {idea}"}]})
t = r.json()["choices"][0]["message"]["content"].strip()
open("baseline_post.txt", "w").write(t)
print(t)
