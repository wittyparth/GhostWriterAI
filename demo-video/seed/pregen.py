"""Pre-generate Maya's earlier posts through the real streaming API (demo history).
Answers to clarifying questions are written in-persona by a cheap DeepSeek model via OpenRouter."""
import json, os, sys, httpx

B = "http://localhost:8000/api/v1"
persona = json.load(open("profile.json"))
tok = open("/tmp/demo.tok").read().strip()
H = {"authorization": f"Bearer {tok}"}
OR = {"Authorization": f"Bearer {os.environ['OPENROUTER_API_KEY']}"}

def sse(resp):
    ev = None
    for line in resp.iter_lines():
        if line.startswith("event:"): ev = line[6:].strip()
        elif line.startswith("data:"):
            try: yield ev, json.loads(line[5:])
            except Exception: pass

def answer_as_maya(idea, questions):
    qs = "\n".join(f"{q['question_id']}: {q['question']}" for q in questions)
    facts = open("facts.txt").read()
    prompt = (f"You are Partha Saradhi Munakala. FACTS:\n{facts}\n"
              f"Post idea: {idea}\nAnswer each question in the first person with 1-3 concrete sentences using ONLY the FACTS above "
              f"(exact numbers, honest caveats). If the facts do not cover a question, answer briefly and generally without inventing "
              f"numbers, names or events. Reply ONLY as a JSON object mapping question id to answer.\n{qs}")
    r = httpx.post("https://openrouter.ai/api/v1/chat/completions", headers=OR, timeout=90,
        json={"model": "deepseek/deepseek-chat-v3.1", "response_format": {"type": "json_object"},
              "messages": [{"role": "user", "content": prompt}]})
    t = r.json()["choices"][0]["message"]["content"]
    return {k: (v if isinstance(v, str) else json.dumps(v)) for k, v in json.loads(t[t.find("{"): t.rfind("}") + 1]).items()}

def run(idea, fmt=None):
    body = {"raw_idea": idea}
    if fmt: body["preferred_format"] = fmt
    post_id, questions = None, []
    with httpx.stream("POST", f"{B}/posts/generate/stream", headers=H, json=body, timeout=180) as r:
        for ev, d in sse(r):
            if ev == "complete":
                data = d.get("data", {})
                post_id = data.get("post_id"); questions = data.get("questions", [])
                if not questions: print("complete keys:", list(data.keys()))
    print(idea[:50], "->", post_id, len(questions), "questions")
    if not questions: return
    ans = answer_as_maya(idea, questions)
    with httpx.stream("POST", f"{B}/posts/{post_id}/answers/stream", headers=H, json=ans, timeout=300) as r:
        for ev, d in sse(r):
            if ev in ("complete", "error"): print("  ", ev, d.get("message", "")[:80])

if __name__ == "__main__":
    for line in open("ideas.txt").read().strip().splitlines():
        fmt, idea = line.split("|", 1)
        run(idea, fmt or None)
