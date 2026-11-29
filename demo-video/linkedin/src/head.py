"""LinkedIn media generator: HTML slides rendered to PNG/PDF by render.mjs.

Edit THEME + SERIES, then replace the EXAMPLES section with your posts.
One page() call = one HTML file = one post (1 slide -> PNG image; >1 slides -> PDF carousel too).
Run: python3 src/build.py  (writes ../html/*.html)
"""
from pathlib import Path
import html

OUT = Path(__file__).resolve().parent.parent / "html"
OUT.mkdir(exist_ok=True)
e = html.escape

# ---------- identity: take these from the project's landing page / brand ----------
THEME = dict(
    bg="#080c16", fg="#e8ecf6", paper="#eef1f7", ink="#0b1020",
    accent="#38bdf8", bad="#ff6a4a", good="#34d399", alt="#5b4fe0",
    sans="Host Grotesk", mono="Fragment Mono", serif="Instrument Serif", hand="Caveat",
)
SERIES = dict(name="GhostWriter", label="Build log", total=6, author="Partha Saradhi Munakala", place="Bangalore")

T = THEME
FONT_URL = "https://fonts.googleapis.com/css2?" + "&".join(
    "family=" + fam.replace(" ", "+") + spec
    for fam, spec in [(T["sans"], ":wght@400;600;800"), (T["mono"], ""), (T["serif"], ":ital@0;1"), (T["hand"], ":wght@600")]
) + "&display=swap"
CSS = f"""
@import url('{FONT_URL}');
*{{box-sizing:border-box;margin:0;padding:0}}
.slide{{position:relative;overflow:hidden;font-family:'{T['sans']}',sans-serif;color:{T['fg']};background:{T['bg']};
  padding:84px 84px 0;page-break-after:always;display:flex;flex-direction:column}}
.slide.paper{{background:{T['paper']};color:{T['ink']}}}
.slide::before{{content:"";position:absolute;inset:0;pointer-events:none;opacity:.07;
  background-image:radial-gradient(rgba(255,255,255,.9) 1px,transparent 1px);background-size:5px 5px}}
.slide.paper::before{{background-image:radial-gradient(rgba(0,0,0,.9) 1px,transparent 1px);opacity:.05}}
.top{{display:flex;justify-content:space-between;font-family:'{T['mono']}',monospace;font-size:22px;letter-spacing:.08em;text-transform:uppercase;opacity:.75}}
.top b{{color:{T['accent']};font-weight:400}} .paper .top b{{color:{T['alt']}}}
.foot{{position:absolute;left:84px;right:84px;bottom:64px;display:flex;justify-content:space-between;font-family:'{T['mono']}',monospace;font-size:22px;opacity:.7}}
.center{{flex:1;display:flex;flex-direction:column;justify-content:center;padding-bottom:150px}}
h1{{font-size:104px;line-height:.98;font-weight:800;letter-spacing:-.035em}}
h2{{font-size:68px;line-height:1.02;font-weight:800;letter-spacing:-.03em}}
.serif{{font-family:'{T['serif']}',serif;font-weight:400;font-style:italic}}
.mono{{font-family:'{T['mono']}',monospace}}
.hand{{font-family:'{T['hand']}',cursive;color:{T['bad']};font-size:46px;line-height:1.1}}
.lede{{font-size:36px;line-height:1.35;margin-top:36px;opacity:.86;max-width:880px}}
.y{{color:{T['accent']}}} .r{{color:{T['bad']}}} .g{{color:{T['good']}}} .paper .y{{color:{T['alt']}}}
.chat{{display:flex;flex-direction:column;gap:22px}}
.b{{max-width:820px;padding:26px 30px;border-radius:28px;font-size:32px;line-height:1.38}}
.b small{{display:block;font-family:'{T['mono']}',monospace;font-size:19px;letter-spacing:.06em;opacity:.6;margin-bottom:10px;text-transform:uppercase}}
.cust{{align-self:flex-end;background:rgba(255,255,255,.1);border-bottom-right-radius:8px}}
.bot{{align-self:flex-start;background:#fff;color:{T['ink']};border-bottom-left-radius:8px;box-shadow:0 18px 50px rgba(0,0,0,.25)}}
.paper .cust{{background:rgba(0,0,0,.1)}} .paper .bot{{border:2px solid {T['ink']}}}
.stamp{{position:absolute;font-family:'{T['mono']}',monospace;font-size:34px;letter-spacing:.12em;color:{T['bad']};border:5px solid {T['bad']};
  padding:14px 26px;border-radius:10px;transform:rotate(-8deg);text-transform:uppercase}}
.marker{{position:absolute;border:6px solid {T['bad']};border-radius:50%;transform:rotate(-3deg)}}
.dots{{display:grid;grid-template-columns:repeat(5,90px);gap:22px}}
.dot{{width:90px;height:90px;border-radius:50%;border:4px solid currentColor;opacity:.35}}
.dot.on{{background:{T['good']};border-color:{T['good']};opacity:1}} .dot.miss{{border-color:{T['bad']};opacity:1}}
.shot{{width:100%;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.4)}}
"""

def page(name, slides, w=1080, h=1350):
    css = CSS + f".slide{{width:{w}px;height:{h}px}}"
    (OUT / f"{name}.html").write_text(
        f"<!doctype html><html><head><meta charset='utf-8'><meta name='size' content='{w}x{h}'><style>{css}</style></head><body>{''.join(slides)}</body></html>")

def top(n, label=None):
    return (f"<div class='top'><span>{e(SERIES['name'])} / {e(label or SERIES['label'])}</span>"
            f"<span><b>{n:02d}</b> / {SERIES['total']:02d}</span></div>")

def foot(right=""):
    return f"<div class='foot'><span>{e(SERIES['author'])} · {e(SERIES['place'])}</span><span>{right}</span></div>"

def slide(inner, n, cls="", right="", label=None):
    return f"<section class='slide {cls}'>{top(n, label)}{inner}{foot(right)}</section>"

def chat(cust, bot, cust_label="Customer", bot_label="Support bot", stamp=None):
    """Customer/bot exchange. stamp="Not allowed" pins a rubber stamp to the bot reply."""
    st = f"<div class='stamp' style='right:-60px;bottom:-56px'>{e(stamp)}</div>" if stamp else ""
    return (f"<div class='chat'><div class='b cust'><small>{e(cust_label)}</small>{e(cust)}</div>"
            f"<div class='b bot' style='position:relative'><small>{e(bot_label)}</small>{e(bot)}{st}</div></div>")

def stamp(text, top_px, left_px):
    """Free-standing stamp, absolute on the slide."""
    return f"<div class='stamp' style='top:{top_px}px;left:{left_px}px'>{e(text)}</div>"

def dots(caught, total=15):
    return "<div class='dots'>" + "".join(
        f"<div class='dot {'on' if i < caught else 'miss'}'></div>" for i in range(total)) + "</div>"

