# Slides for the "Stuff my AI writer got wrong" series. Every artifact below is real text from the project's own runs.
# Run: python3 src/build.py   (head.py = template theme/helpers, posts.py = this file)
import base64, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent


def b64(p):
    return "data:image/png;base64," + base64.b64encode((ROOT / p).read_bytes()).decode()


def opt(letter, text, bad=False):
    border = T["bad"] if bad else T["ink"]
    return (f"<div style='display:flex;gap:28px;align-items:flex-start;padding:26px 32px;border:3px solid {border};"
            f"border-radius:22px;margin-bottom:22px;background:rgba(255,255,255,.6)'>"
            f"<span class='mono' style='font-size:52px;font-weight:600;line-height:1'>{letter}</span>"
            f"<span style='font-size:36px;line-height:1.28'>{text}</span></div>")


def step(n, text):
    return (f"<div style='display:flex;gap:30px;align-items:flex-start;margin-top:34px'>"
            f"<span class='serif y' style='font-size:92px;line-height:.8'>{n}</span>"
            f"<span style='font-size:40px;line-height:1.28;padding-top:6px'>{text}</span></div>")


def code(lines):
    body = "<br>".join(lines)
    return (f"<div class='mono' style='background:#0f1729;border:2px solid rgba(255,255,255,.14);border-radius:22px;"
            f"padding:42px 46px;font-size:34px;line-height:1.55;color:#e8ecf6'>{body}</div>")


# ------------------------------------------------------------------ POST 1: quiz carousel
p1 = [
    slide(f"""<div class='center'>
      {chat("Write a LinkedIn post about: I fine-tuned a 1.5B text-to-SQL model on a free Colab GPU for $0 and accuracy on unseen databases went from 54.6% to 62.4%.",
            "Of course! Here is a LinkedIn post crafted for maximum impact, complete with relevant hashtags and a clear call to action.",
            cust_label="Me", bot_label="Chatbot")}
      <h1 style='margin-top:84px;font-size:98px'>One line in it<br>is <span class='r'>false</span>.</h1>
    </div>""", 1, right="swipe →"),
    slide(f"""<div class='center' style='padding-bottom:130px'>
      <p class='mono' style='font-size:26px;letter-spacing:.1em;margin-bottom:34px;opacity:.7'>FOUR LINES FROM THE POST</p>
      {opt("A", "I just fine-tuned a 1.5 billion parameter text-to-SQL model")}
      {opt("B", "on a free Google Colab GPU for a total cost of $0")}
      {opt("C", "Selected a powerful 1.5B parameter T5-based model")}
      {opt("D", "accuracy on unseen database schemas jumped from 54.6% to 62.4%")}
    </div>""", 1, cls="paper"),
    slide("""<div class='center'>
      <h1 style='font-size:150px'>Your turn.</h1>
      <p class='hand' style='margin-top:36px;font-size:66px'>comment A, B, C or D<br>before you swipe</p>
      <p class='lede' style='margin-top:44px'>I will reply to every guess.</p>
    </div>""", 1),
    slide(f"""<div class='center'>
      <div style='display:flex;align-items:center;gap:50px'>
        <span class='serif' style='font-size:330px;line-height:.8;color:{T['bad']}'>C</span>
        <div style='font-size:38px;line-height:1.3'><s style='opacity:.7'>Selected a powerful 1.5B parameter T5-based model</s>
        <p style='margin-top:26px;font-size:42px'>It is <b>Qwen2.5-Coder</b>.<br>The other three are true.</p></div>
      </div>
      {stamp("Invented", 800, 600)}
    </div>""", 1, cls="paper"),
    slide(f"""<div class='center'>
      <h2>Why you miss it.</h2>
      <p class='lede'>Three true lines make the fourth one look true. And the wrong word sat in the middle of a sentence, where nobody reads.</p>
      <p class='hand' style='margin-top:50px;font-size:70px'>camouflage</p>
    </div>""", 1),
    slide(f"""<div class='center' style='padding-bottom:130px'>
      <h2>A 20-second check.</h2>
      {step(1, "Underline every name, number and tool.")}
      {step(2, "For each one ask: did <b>I</b> tell it this?")}
      {step(3, "No? Delete it, or find where it came from.")}
      <p class='mono' style='margin-top:64px;font-size:26px;opacity:.65'>I built this check into my tool, so I stop doing it by hand.</p>
    </div>""", 1, cls="paper"),
]
page("p1-quiz", p1)

# ------------------------------------------------------------------ POST 2: the n=500 image
page("p2-n500", [slide(f"""<div class='center' style='padding-bottom:110px'>
  <p class='mono' style='font-size:27px;letter-spacing:.1em;opacity:.7'>IN MY WRITING PROFILE, UNDER "PHRASES I LIKE"</p>
  <div style='margin-top:24px;padding:36px 42px;border-radius:24px;background:rgba(255,255,255,.1);font-size:72px;font-weight:600' class='mono'>n=500</div>
  <p class='mono' style='font-size:27px;letter-spacing:.1em;margin-top:96px;opacity:.7'>IN THE POST IT WROTE ABOUT A <u>DIFFERENT</u> PROJECT</p>
  <div style='position:relative;margin-top:44px;padding:42px 46px;border-radius:24px;background:#fff;color:{T['ink']};font-size:52px;line-height:1.28'>
    "I measured the baseline: <b>n=500 requests</b>, and it was a lot."
    <div class='marker' style='left:-12px;right:-12px;top:-12px;bottom:-12px;border-radius:34px'></div>
  </div>
  <p class='hand' style='margin-top:76px;font-size:104px'>I measured nothing.</p>
</div>""", 2)])

# ------------------------------------------------------------------ POST 3: build-log carousel
p3 = [
    slide(f"""<div class='center'>
      {code(["<span style='color:#7d8bb0'># the model ignores \"no dashes\"</span>", "text = re.sub(r<span class='y'>\"\\s*[\\u2014\\u2013]\\s*\"</span>, <span class='y'>\", \"</span>, text)"])}
      <h2 style='margin-top:84px'>The most important code in my AI writer is <span class='serif y' style='font-size:84px'>two lines.</span></h2>
    </div>""", 3, right="swipe →"),
    slide(f"""<div class='center'>
      {chat("Never use dashes.", "The obvious move was polling—check every 5 seconds, see if it's done.", cust_label="Me, in the instructions", bot_label="The AI, next draft", stamp="Ignored")}
      <p class='hand' style='margin-top:90px;font-size:64px'>it did this on every draft</p>
    </div>""", 3, cls="paper"),
    slide("""<div class='center'>
      <h2>So I stopped asking.</h2>
      <p class='lede'>I let the AI finish. Then one line of code swaps every dash for a comma.</p>
      <p class='lede'>It works every time, and the AI never has to cooperate.</p>
    </div>""", 3),
    slide(f"""<div class='center' style='padding-bottom:120px'>
      <h2>Two kinds of rules.</h2>
      <div style='display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:56px'>
        <div style='border:3px solid {T['ink']};border-radius:24px;padding:36px'>
          <p class='mono' style='font-size:24px;letter-spacing:.08em'>JUDGEMENT</p>
          <p style='font-size:36px;line-height:1.3;margin-top:18px'>Ask the model.</p>
          <p style='font-size:30px;line-height:1.4;margin-top:22px;opacity:.8'>Is this idea interesting?<br>Which hook is strongest?</p>
        </div>
        <div style='border:3px solid {T['alt']};background:rgba(91,79,224,.08);border-radius:24px;padding:36px'>
          <p class='mono' style='font-size:24px;letter-spacing:.08em;color:{T['alt']}'>GUARANTEE</p>
          <p style='font-size:36px;line-height:1.3;margin-top:18px'>Write it in code.</p>
          <p style='font-size:30px;line-height:1.4;margin-top:22px;opacity:.8'>No invented numbers.<br>No dashes.<br>Opt-outs stay opted out.</p>
        </div>
      </div>
    </div>""", 3, cls="paper"),
    slide("""<div class='center'>
      <p class='mono y' style='font-size:28px;letter-spacing:.1em'>THE TEST</p>
      <h1 style='font-size:92px;margin-top:26px'>If breaking it would embarrass you, it goes in <span class='serif y' style='font-size:112px'>code.</span></h1>
    </div>""", 3),
    slide(f"""<div class='center' style='padding-bottom:130px'>
      <h2>Where else I use it.</h2>
      <p class='lede'>At work I build phone agents. The model decides when a call is going badly. Plain code makes sure an opt-out is respected, and that code can only ever make a decision stricter.</p>
      <p class='mono' style='margin-top:70px;font-size:26px;opacity:.65'>Built over New Year's: 33 commits on 1 January alone.</p>
    </div>""", 3, cls="paper"),
]
page("p3-buildlog", p3)

# ------------------------------------------------------------------ POST 4: the leaked paragraph
page("p4-leak", [slide(f"""<div class='center' style='padding-bottom:120px'>
  <h2>My fact-checker<br>left a <span class='serif y' style='font-size:92px'>note.</span></h2>
  <div style='position:relative;margin-top:64px;padding:40px 44px;border-radius:22px;background:#fff;color:{T['ink']};font-size:44px;line-height:1.38'>
    <p class='mono' style='font-size:22px;letter-spacing:.08em;opacity:.55;margin-bottom:16px'>LAST PARAGRAPH OF A DRAFT, IN MY VOICE</p>
    I cannot share implementation details or latency measurements beyond the request reduction.
    <b style='background:rgba(255,106,74,.25)'>The facts don't specify trade-offs or challenges we encountered,</b>
    but I'm always honest about limits when they exist.
  </div>
  <p class='hand' style='margin-top:56px;font-size:88px'>it wrote its own notes<br>inside my post.</p>
</div>""", 4)])

# ------------------------------------------------------------------ POST 5: memory proof (real screenshot)
page("p5-memory", [slide(f"""<div class='center' style='padding-bottom:100px'>
  <h2>I never told it<br>about my <span class='serif y' style='font-size:92px'>last post.</span></h2>
  <p class='mono' style='font-size:25px;letter-spacing:.1em;margin-top:50px;opacity:.7'>WHAT IT REMEMBERED</p>
  <div style='position:relative;margin-top:16px'>
    <img class='shot' src='{b64("assets/memory-card.png")}'>
    <div class='marker' style='left:18px;top:74px;width:874px;height:126px;border-radius:30px'></div>
  </div>
  <p class='mono' style='font-size:25px;letter-spacing:.1em;margin-top:46px;opacity:.7'>WHAT IT WROTE, BY ITSELF</p>
  <div style='position:relative;margin-top:16px'>
    <img class='shot' src='{b64("assets/callback.png")}'>
    <div class='marker' style='left:14px;top:108px;width:882px;height:94px;border-radius:34px'></div>
  </div>
  <p class='hand' style='margin-top:50px;font-size:72px'>it linked back, by date.</p>
</div>""", 5)])

# ------------------------------------------------------------------ POST 6: video cover (16:9)
page("p6-cover", [slide(f"""<div style='flex:1;display:flex;gap:70px;align-items:center;padding-bottom:110px'>
  <div style='flex:1'>
    <p class='mono y' style='font-size:28px;letter-spacing:.1em'>SOUND ON · 1:46</p>
    <h1 style='font-size:104px;margin-top:26px'>A chatbot got my project wrong.</h1>
    <h2 class='serif y' style='font-size:82px;margin-top:26px;font-weight:400'>So I built one that can't.</h2>
  </div>
  <div style='width:760px;position:relative'>
    {chat("Write a LinkedIn post about my project.", "Of course. Here is a LinkedIn post crafted from your data, structured to highlight the key achievements for a technical audience.", cust_label="Me", bot_label="Chatbot", stamp="Not my words")}
  </div>
</div>""", 6, label="Launch")], w=1920, h=1080)
