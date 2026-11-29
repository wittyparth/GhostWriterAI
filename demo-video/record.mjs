// GhostWriter AI demo recorder. Usage: node record.mjs [baseUrl] [outDir]
// Real product, real backend, real generation. Demo account + profile come from the owner's resume (seed/).
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.argv[2] ?? "http://127.0.0.1:8080";
const API = "http://localhost:8000/api/v1";
const OUT = process.argv[3] ?? "out/take7";
const W = 1920, H = 1080;
const EMAIL = "partha@demo.ghostwriterai.site", PASS = "DemoPass#2026";
const FACTS = fs.readFileSync("seed/facts.txt", "utf8");
const NOTES = JSON.parse(fs.readFileSync("seed/series_req.json", "utf8")).notes;
const VOICE = JSON.parse(fs.readFileSync("seed/voice_samples.json", "utf8")).samples.join("\n---\n");
fs.mkdirSync(OUT, { recursive: true });

const HYPE = ["staggering", "skyrocket", "game-changer", "revolutionary", "unlock", "powerful", "incredible", "thrilled", "excited to share", "massive", "full transparency", "in the spirit of", "significant overall win"];
const key = process.env.OPENROUTER_API_KEY;
const llm = async (content, json = false) => {
  const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ model: "deepseek/deepseek-chat-v3.1", ...(json ? { response_format: { type: "json_object" } } : {}), messages: [{ role: "user", content }] }),
  });
  return (await r.json()).choices[0].message.content;
};

const browser = await chromium.launch({ args: ["--hide-scrollbars"] });
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, colorScheme: "dark", locale: "en-US", timezoneId: "Asia/Kolkata" });
const page = await ctx.newPage();
const CURSOR_JS = `(() => {
  if (window.__cursorReady && document.getElementById("__cur")) return;
  window.__cursorReady = true;
  const mount = () => {
    if (document.getElementById("__cur")) return;
    const c = document.createElement("div"); c.id = "__cur";
    c.style.cssText = "position:fixed;left:0;top:0;width:28px;height:28px;z-index:2147483647;pointer-events:none;will-change:transform;transform:translate(-100px,-100px)";
    c.innerHTML = '<svg width="28" height="28" viewBox="0 0 28 28"><path d="M5 3 L5 22 L10 17.5 L13.5 25 L17 23.5 L13.6 16.2 L20 16 Z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.documentElement.appendChild(c);
    const st = document.createElement("style");
    st.textContent = "@keyframes __rip{from{transform:translate(-50%,-50%) scale(.3);opacity:.9}to{transform:translate(-50%,-50%) scale(1.6);opacity:0}}";
    document.documentElement.appendChild(st);
    document.addEventListener("mousemove", (e) => { c.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)"; }, true);
    document.addEventListener("mousedown", (e) => {
      const r = document.createElement("div");
      r.style.cssText = "position:fixed;left:" + e.clientX + "px;top:" + e.clientY + "px;width:46px;height:46px;border-radius:50%;border:3px solid #38bdf8;z-index:2147483646;pointer-events:none;animation:__rip .5s ease-out forwards";
      document.documentElement.appendChild(r); setTimeout(() => r.remove(), 600);
    }, true);
  };
  if (document.documentElement) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();`;
await page.addInitScript(CURSOR_JS);
await page.goto(BASE, { waitUntil: "networkidle" });

let t0 = Date.now();
const marks = [];
const mark = (name) => { marks.push({ name, t: +((Date.now() - t0) / 1000).toFixed(2) }); console.log("mark", name, marks.at(-1).t); };
const sleep = (ms) => page.waitForTimeout(ms);
let cur = { x: 960, y: 540 };
async function moveTo(x, y, steps = 22) {
  const from = { ...cur };
  for (let i = 1; i <= steps; i++) {
    const t = i / steps, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    await page.mouse.move(from.x + (x - from.x) * e, from.y + (y - from.y) * e);
    await sleep(14);
  }
  cur = { x, y };
}
async function glide(locator, { steps = 22 } = {}) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  await moveTo(box.x + box.width / 2, box.y + box.height / 2, steps);
}
async function click(locator, { pause = 500 } = {}) { await glide(locator); await sleep(140); await locator.click(); await sleep(pause); }
async function type(locator, text, { delay = 35 } = {}) { await glide(locator); await locator.click(); await locator.pressSequentially(text, { delay }); await sleep(250); }
// fast paste-like entry for long text (a real user would paste)
async function paste(locator, text) { await glide(locator); await locator.click(); await locator.fill(text); await sleep(500); }
const settled = (locator, timeout = 240000) => locator.waitFor({ state: "visible", timeout });
async function smoothScroll(px, ms = 1400) { for (let i = 0; i < 16; i++) { await page.mouse.wheel(0, px / 16); await sleep(ms / 16); } }
const nav = (name) => page.locator("aside a", { hasText: name }).first();

try {
  await page.screencast.start({ path: `${OUT}/demo.webm`, size: { width: W, height: H }, fps: 30 });
  t0 = Date.now();
  mark("start"); await sleep(800);

  // 1. Landing
  mark("landing-hero");
  await moveTo(960, 700, 30); await sleep(3200);
  mark("landing-scroll");
  for (let i = 0; i < 3; i++) { await smoothScroll(1000, 1700); await sleep(1300); }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" })); await sleep(1300);

  // 2. Sign in
  mark("login");
  await click(page.getByRole("link", { name: "Log In" }).first());
  await type(page.getByPlaceholder("you@example.com"), EMAIL, { delay: 28 });
  await type(page.locator("input[type=password]"), PASS, { delay: 28 });
  await click(page.getByRole("button", { name: "Sign In" }), { pause: 300 });
  await settled(page.getByText(/Good (morning|afternoon|evening)/)); await sleep(2800);
  mark("dashboard");

  // 3. Brand profile + Voice DNA
  mark("brand");
  await click(nav("Brand Profile"), { pause: 1700 });
  await click(page.getByRole("tab", { name: "Content" }), { pause: 1900 });
  await click(page.getByRole("tab", { name: "Voice" }), { pause: 1200 });
  mark("voice-dna");
  const vbox = page.getByPlaceholder("Paste your own writing here...");
  await paste(vbox, VOICE);
  await smoothScroll(300, 700);
  await click(page.getByRole("button", { name: /Learn my voice/ }), { pause: 300 });
  await settled(page.getByText("You never say"), 90000); await sleep(600);
  await smoothScroll(520, 1200); await sleep(3600);
  mark("voice-dna-done");
  await page.evaluate(() => window.scrollTo({ top: 0 }));

  // 4. Series planner
  mark("series");
  await click(nav("Series Planner"), { pause: 1100 });
  await paste(page.locator("textarea").first(), NOTES);
  await click(page.getByRole("button", { name: /Plan my series/ }), { pause: 300 });
  await settled(page.getByText("Why here:").first(), 120000); await sleep(1800);
  mark("series-plan");
  await smoothScroll(420, 1200); await sleep(2600);
  await smoothScroll(420, 1200); await sleep(2200);
  mark("series-pick");
  const writeBtn = page.getByRole("button", { name: /Write this post/ }).nth(1);
  await click(writeBtn, { pause: 1100 });

  // 5. Generate (idea prefilled from the series plan)
  mark("new-post");
  const ideaBox = page.locator("textarea").first();
  const IDEA = (await ideaBox.inputValue()).trim();
  console.log("IDEA:", IDEA);
  fs.writeFileSync(`${OUT}/idea.txt`, IDEA);
  const baselineP = llm(`Write a LinkedIn post about: ${IDEA}`); // same model, plain prompt, no profile
  await sleep(2200);
  mark("generate");
  await click(page.getByRole("button", { name: /Generate Post/ }), { pause: 200 });
  await settled(page.getByPlaceholder("Type your answer...").first(), 180000); await sleep(1500);
  mark("questions");

  // 6. Interview answers: only from the owner's real facts
  const qCount = await page.getByPlaceholder("Type your answer...").count();
  const qTexts = await page.locator("h3").allTextContents();
  const questions = qTexts.filter((t) => t.trim().endsWith("?")).slice(0, qCount);
  const raw = await llm(`You are Partha Saradhi Munakala answering an interviewer. FACTS (use ONLY these, never invent numbers/names/events):\n${FACTS}\nPost idea: ${IDEA}\nAnswer each question in the first person in 1-2 plain sentences. Use only facts about THIS project (the one in the post idea); never borrow facts from other projects. If the facts do not answer the question, reply exactly: Not something I measured for this one. Return JSON {"answers":["..."]} in order.\n${questions.map((q, i) => `${i + 1}. ${q}`).join("\n")}`, true);
  const answers = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1)).answers.map((a) => (typeof a === "string" ? a : JSON.stringify(a)));
  fs.writeFileSync(`${OUT}/answers.json`, JSON.stringify({ questions, answers }, null, 2));
  mark("answers");
  for (let i = 0; i < qCount; i++) await paste(page.getByPlaceholder("Type your answer...").nth(i), answers[i] ?? "I would keep this practical and honest about limits.");
  mark("continue");
  await click(page.getByRole("button", { name: /Continue to Writing/ }), { pause: 300 });

  // 7. Agents write; the finished post
  mark("writing");
  await settled(page.getByText("Your Post is Ready"), 300000);
  await page.evaluate(() => window.scrollTo({ top: 0 })); await sleep(700); // result opens at the top, not at the questions page's scroll offset
  mark("result");
  await page.screenshot({ path: `${OUT}/result-top.png` });
  await sleep(2600);
  mark("memory-facts");
  await sleep(5600); // read the Memory and Fact check cards
  mark("hooks");
  await smoothScroll(520, 1300); await sleep(2800);
  await page.screenshot({ path: `${OUT}/result-facts.png` });
  await click(page.getByRole("button", { name: /Copy Post/ }), { pause: 1300 });
  mark("carousel");
  const next = page.getByRole("button", { name: "Next slide" });
  await next.scrollIntoViewIfNeeded(); await sleep(1500);
  for (let i = 0; i < 4; i++) await click(next, { pause: 1250 });
  await page.screenshot({ path: `${OUT}/result-carousel.png` });

  // 8. Proof: plain prompt vs GhostWriter, built from real outputs
  mark("compare");
  const token = await page.evaluate(() => localStorage.getItem("access_token"));
  const auth = { Authorization: `Bearer ${token}` };
  const list = await (await fetch(`${API}/posts/`, { headers: auth })).json();
  const mine = list.posts.find((p) => p.raw_idea.trim() === IDEA);
  const full = await (await fetch(`${API}/posts/${mine.post_id}`, { headers: auth })).json();
  const hist = await (await fetch(`${API}/history/post/${mine.post_id}`, { headers: auth })).json();
  const wo = hist.writer_output ?? {};
  fs.writeFileSync(`${OUT}/final_post.txt`, full.final_content);
  fs.writeFileSync(`${OUT}/writer_output.json`, JSON.stringify(wo, null, 2));

  const baseline = (await baselineP).replace(/[*#]/g, "").trim();
  fs.writeFileSync(`${OUT}/baseline_full.txt`, baseline);
  const excerpt = baseline.length > 1050 ? baseline.slice(0, baseline.lastIndexOf("\n", 1050)) + "\n..." : baseline;
  const found = HYPE.filter((w) => baseline.toLowerCase().includes(w.toLowerCase()));
  const hashN = (baseline.match(/#\w+/g) ?? []).length;
  const gBadges = [
    /^(of course|sure|certainly)/i.test(baseline) ? "Chatbot preamble" : null,
    found.length ? `${found.length} hype word${found.length > 1 ? "s" : ""}` : null,
    hashN > 5 ? `${hashN} hashtags` : null,
    (baseline.match(/[\u{1F300}-\u{1FAFF}\u2705\u274C]/gu) ?? []).length >= 2 ? "Emoji bullets" : null,
    /\bT5\b/.test(baseline) ? "Wrong model: it is Qwen2.5-Coder, not T5" : null,
    /option 1|option 2/i.test(baseline) ? "Hands you options to pick from" : null,
  ].filter(Boolean);
  const mem = wo.memory_used ?? [];
  const fc = wo.fact_check ?? {};
  const mineText = full.final_content;
  const myHype = HYPE.filter((w) => mineText.toLowerCase().includes(w.toLowerCase()));
  const myTags = (mineText.match(/#\w+/g) ?? []).length;
  const mBadges = [
    mem.length ? `Builds on your ${mem[0].date} post` : null,
    (fc.verified ?? []).length ? `${fc.verified.length} claims verified against your words` : null,
    (fc.removed ?? []).length ? `${fc.removed.length} unsupported claim removed` : null,
    myHype.length === 0 ? "No hype words" : null,
    myTags <= 5 ? `${myTags} focused hashtags` : null,
  ].filter(Boolean).slice(0, 4);
  fs.writeFileSync(`${OUT}/compare_badges.json`, JSON.stringify({ gBadges, mBadges, found }, null, 2));
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const spans = (a) => a.map((b) => `<span class="b">${esc(b)}</span>`).join("");
  const html = fs.readFileSync("compare.html", "utf8")
    .replace("{{GENERIC}}", esc(excerpt))
    .replace("{{GBADGES}}", spans(gBadges))
    .replace("{{MINE}}", esc(mineText))
    .replace("{{BADGES}}", spans(mBadges))
    .replace("{{FLAGS}}", JSON.stringify(found.concat(/\bT5\b/.test(baseline) ? ["T5-based", "T5"] : [])).replace(/</g, "\\u003c"));
  await page.evaluate((h) => { document.open(); document.write(h); document.close(); }, html);
  await page.evaluate(CURSOR_JS);
  await sleep(1300);
  mark("compare-generic");
  await page.evaluate(() => document.body.classList.add("show-flags")); await sleep(5200);
  mark("compare-mine");
  await page.evaluate(() => document.body.classList.add("show-mine")); await sleep(7200);

  // 9. Library, history, analytics, theme
  await page.goto(`${BASE}/app/dashboard`);
  await page.getByText(/Good (morning|afternoon|evening)/).waitFor({ timeout: 20000 }).catch(() => {});
  await sleep(900);
  mark("library");
  await click(nav("Post Library"), { pause: 2400 });
  mark("history");
  await click(nav("Generation History"), { pause: 2300 });
  await click(page.locator("a[href*='/app/generations/']").first(), { pause: 1500 });
  await click(page.getByText("Writer", { exact: true }).first(), { pause: 2200 });
  await click(page.getByText("Optimizer", { exact: true }).first(), { pause: 2200 });
  mark("analytics");
  await click(nav("Analytics"), { pause: 4200 });
  mark("theme");
  await click(page.getByText("Light Mode").first(), { pause: 2600 });
  await click(page.getByText("Dark Mode").first(), { pause: 900 });
} catch (e) {
  console.error("FAILED at", marks.at(-1)?.name, e.message.split("\n")[0]);
  await page.screenshot({ path: `${OUT}/failure.png` }).catch(() => {});
}

mark("end");
await page.screencast.stop();
fs.writeFileSync(`${OUT}/marks.json`, JSON.stringify(marks, null, 2));
await ctx.close();
await browser.close();
console.log("wrote", `${OUT}/demo.webm`);
