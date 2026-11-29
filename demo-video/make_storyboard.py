"""Build public/storyboard.json from a take's marks.json, so a re-record re-times itself.
Usage: python3 make_storyboard.py out/take7
Narration lines are the script; clip ranges are anchored to named marks from record.mjs."""
import json, sys

take = sys.argv[1]
M = {m["name"]: m["t"] for m in json.load(open(f"{take}/marks.json"))}


def seg(a, b, caption, say, zoom=None, minSec=None):
    d = dict(clipStart=round(a, 2), clipEnd=round(b, 2), caption=caption, say=say)
    if zoom:
        d["zoom"] = zoom
    if minSec:
        d["minSec"] = minSec
    return d


segments = [
    seg(M["compare-generic"] + 0.15, M["compare-mine"] - 0.1, "A plain prompt gives you this",
        "Ask a chatbot to write about your work, and you get a chatbot preamble, hype words, and emoji bullets.",
        {"cx": 0.27, "cy": 0.35, "scale": 1.12}),
    seg(1.0, M["landing-scroll"] + 4.0, "Five agents. One voice.",
        "So I built GhostWriter. Five specialised agents that write as you, not as a chatbot."),
    seg(M["login"] + 0.1, M["dashboard"] - 0.1, "Your history, remembered",
        "Everything starts with your account, and the history of what you have already written."),
    seg(M["brand"] + 0.8, M["voice-dna"] - 0.1, "Your brand profile",
        "Your profile holds your voice, your pillars and your achievements. Every agent reads it."),
    seg(M["voice-dna"] + 0.4, M["voice-dna-done"] - 0.1, "Voice DNA, measured",
        "Paste a few things you have written. It measures your voice: sentence length, how you open, what you never say.",
        {"cx": 0.55, "cy": 0.6, "scale": 1.45}),
    seg(M["series"] + 0.4, M["series-plan"] - 0.3, "A week of notes goes in",
        "Then it plans a series. A week of real notes goes in."),
    seg(M["series-plan"], M["series-pick"] - 0.1, "Four connected posts come out",
        "Four connected posts come out, each one making the next worth reading.",
        {"cx": 0.56, "cy": 0.55, "scale": 1.3}),
    seg(M["series-pick"] + 0.2, M["questions"] - 0.2, "Post two: the honest results",
        "I pick post two. A validator and a strategist check the idea, then interview me."),
    seg(M["questions"] + 0.2, M["continue"] - 0.15, "Only your facts",
        "I answer in plain words. Only facts I give it can end up in the post."),
    seg(M["writing"] + 0.2, M["result"] - 0.3, "Writer, designer, optimizer",
        "Writer, designer and optimizer take over, and a grounding check strips anything I never said.", None, 9),
    seg(M["result"] + 0.1, M["hooks"] - 0.1, "It remembers. Every claim has a receipt.",
        "And here is the post. It remembers me: it links back to November twenty-sixth, unprompted. Every claim has a receipt, checked against my own words.",
        {"cx": 0.30, "cy": 0.34, "scale": 1.3}),
    seg(M["hooks"] + 0.1, M["compare"] - 0.15, "Hooks, score, preview, carousel",
        "Hooks, a quality score, a LinkedIn preview with my name, and a carousel designed slide by slide."),
    seg(M["compare-mine"] + 0.1, M["compare-mine"] + 7.7, "Same model. Same idea.",
        "Same model as the chatbot, same idea. Mine keeps the numbers exact and the limits honest."),
    seg(M["library"] + 0.2, M["theme"] + 0.6, "Saved. Explained. Measured.",
        "Every post is saved with each agent's reasoning, and analytics show the series growing."),
]
sb = {
    "clip": "clips/demo.webm", "fps": 30,
    "brand": {"bg": "#080c16", "fg": "#ffffff", "accent": "#38bdf8", "font": "Inter, system-ui, sans-serif"},
    "title": {"headline": "Chatbots write for everyone.", "sub": "GhostWriter writes as you.", "sec": 2.2},
    "endCard": {"headline": "GhostWriter AI", "cta": "Posts that sound like you · ghostwriterai.site", "sec": 3.6},
    "segments": segments,
}
json.dump(sb, open("public/storyboard.json", "w"), indent=1)
print(len(segments), "segments from", take)
