# Stuff my AI writer got wrong: LinkedIn series (v3, DRAFT, nothing published)

v1 (POSTS.md) and v2 (POSTS_v2.md) are kept beside this file.
All media is in demo-video/linkedin/out/. Every artifact in the images is real text from the project's own runs.
Each post gives the reader one thing to DO. Analogies are marked [analogy]. Employer is never named ("at work").

## Schedule (IST). First comments cannot be scheduled: add the link by hand the moment each post is live.

| # | Day | Time | Format | Upload | Document title / alt text |
|---|-----|------|--------|--------|---------------------------|
| 1 | Tue 1 Dec | 8:30 | Quiz carousel | linkedin/out/p1-quiz.pdf | "Spot the line a chatbot invented about my project" |
| 2 | Thu 3 Dec | 8:30 | Image 4:5 | linkedin/out/p2-n500-01.png | alt: "Two boxes. In my profile, under phrases I like: n=500. In a post about a different project it wrote: I measured the baseline, n=500 requests. Handwritten note: I measured nothing." |
| 3 | Tue 8 Dec | 8:30 | Carousel | linkedin/out/p3-buildlog.pdf | "The two-line fix that taught me where to put AI rules" |
| 4 | Thu 10 Dec | 8:30 | Image 4:5 | linkedin/out/p4-leak-01.png | alt: "A paragraph at the end of an AI draft: I cannot share implementation details... The facts don't specify trade-offs. Handwritten note: it wrote its own notes inside my post." |
| 5 | Tue 15 Dec | 8:30 | Image 4:5 | linkedin/out/p5-memory-01.png | alt: "Screenshot: the tool lists an earlier post it remembered, and the new post opens by linking back to it by date." |
| 6 | Thu 17 Dec | 19:30 (US morning) | Native video | final-16x9-v4.mp4 + cover linkedin/out/p6-cover-01.png | upload the .srt too |

Before day 1: make the profile headline match the theme (AI and LLM systems), add the product link to Featured.
After each post: be online for the first hour and reply to every comment with something real.

---

## Post 1 (quiz carousel)

A chatbot wrote a LinkedIn post about my own project. One of the lines in it is false.

The project is a small AI model I trained on a free Colab GPU, for $0. The post it wrote sounded great: cheerful, confident, using the numbers I'd given it. That's the thing about a wrong fact. It never looks wrong. It just sits in the middle of a sentence looking exactly like the true ones next to it.

I've put four of the lines in the carousel. Have a go before you swipe: comment A, B, C or D, and I'll reply to every guess.

The last slide is a 20-second check you can use on anything an AI writes about your own work. It's also the check I ended up building into a tool, which I'll get to over the next few posts.

**First comment:** (none needed. Optionally: "Answer is slide 4. Slide 6 is the check.")

---

## Post 2 (image)

Everything in this draft was true except one sentence, and it was the sentence that made the whole post sound scientific.

The draft was about something I changed at work. We had a screen that kept asking the server "is it done yet? is it done yet?" every few seconds. Now the server just tells the screen when it's ready. Real change, real result.

The invented sentence said: "I measured the baseline: n=500 requests." I never measured anything.

It took me a while to find where that came from, and it was my own fault. In my writing profile, under "phrases I like", I'd typed "n=500", because 500 was the real size of a test in a completely different project. The tool saw a phrase the author likes and used it, a bit like an eager new intern who has noticed your favourite line and now puts it in every email. [analogy]

Here's a check that takes a minute and works on any AI draft. Underline every number. For each one, ask where you told it that. The precise-looking ones, a sample size or a percentage with a decimal, are the ones a tool makes up best, because nobody argues with a number that has a decimal point.

I ended up building the check into the tool. It now shows me what it verified and what it threw away.

What's the most believable wrong number you've almost published?

---

## Post 3 (carousel)

I told an AI, in plain words, never to use dashes. The next draft came back full of them.

I know it's a very specific thing to be annoyed about. But the long dash is the quickest tell that a machine wrote something, and I was building a tool whose whole job is not to sound like one. I added the rule to the instructions. It ignored it.

So I stopped asking. I wrote two lines of code that run after the AI has finished and swap every dash for a comma. The problem is gone, for good, and the AI never had to cooperate.

That turned into the one rule I use for the whole tool. Let the model make judgement calls, like "is this idea interesting?". Put anything that must never go wrong into plain code. The quickest way to tell which is which: if breaking the rule would embarrass you, it belongs in code, not in the prompt.

The carousel has the actual two lines if you want to steal them. I use the same split on the phone agents I build at work.

Most of this tool was built over New Year's. 33 commits on the first of January alone, and not one of them as satisfying as those two lines.

---

## Post 4 (image)

The fact-checker I built wrote its own notes inside my LinkedIn post.

I'd just added a second pass to the tool: an editor whose only job is to delete anything I never actually said. I was very pleased with myself. Then a draft came back ending with the paragraph in the picture, in my voice.

You can see what happened. It couldn't verify some claims, so instead of quietly cutting them, it wrote a little confession about what it didn't know and put the confession in the post. [analogy] It's like a proofreader who scribbles comments on the final copy and then sends it to the printer.

The fix was boring. If a rewrite ever contains phrases like "the facts don't specify" or "I cannot share", the tool throws that rewrite away and keeps the earlier draft.

The bit I'd actually want you to take away: whenever you add a checker to anything AI, spend an hour trying to break the checker itself. Give it things it can't verify, things that are half true, things that are almost the same as something true. Mine leaked in the very first post it handled. Much better to find that out privately than in public.

I don't think it catches everything now. I think it catches everything I've managed to think of, which is a different sentence.

---

## Post 5 (image)

My newest post knew what I'd written before, and I never reminded it.

The follow-up opened with: "On Nov 26 I shared how I fine-tuned the model; this is what happened when I tested it." I didn't type that. The tool found my earlier post on the same project, decided it was relevant, and linked back to it, the way a friend says "remember that thing I told you about?"

It's the feature I wanted most, because it fixes something I hate in my own writing. Every post starts from zero, as if I've never spoken to anyone before. People who follow you aren't reading one post, they're following a thread, and the thread snaps when the posts don't know about each other.

It didn't work first time. The tool wrote "a couple of weeks ago", and my editor pass deleted the line, because it couldn't prove how long ago that was (and it wasn't even right). So now it uses real dates instead.

You can do a by-hand version today. Before you write post two, paste post one at the top of the chat and say: "Refer back to this in one sentence, using its date. Don't repeat it." That's most of the idea.

How do you stop your posts from feeling like a series of strangers?

---

## Post 6 (launch video)

A chatbot got my own project wrong, so I built a LinkedIn writing tool that can't.

The video above is one real run, start to finish, using my own work, with the waiting sped up. In the order you'd use it:

You paste a few things you've written and it measures how you write: how long your sentences run, how you open, what you never say. You paste a week of rough notes and it plans a connected series. It checks the idea, interviews you for the details, remembers what you've published before, and writes the post. Then every claim shows where you said it, and anything it couldn't trace is removed.

I've spent the last five posts telling you what it got wrong, because each of those became a rule it follows now: the dashes, the invented number, the checker that wrote in the margins. Every rule in it came from a mistake I could point at.

It's already used by 50+ people.

If you're building with language models and want someone who plans for how they fail, my DMs are open.

**First comment:** ghostwriterai.site (built solo, happy to answer anything about how the editor works)

---

## Check before posting (I cannot verify these)
- Facts used: the quiz lines and the "Of course!" opening are verbatim from the chatbot's real output; "n=500", the dash slip-through, the leaked paragraph and the "a couple of weeks ago" deletion all happened in test runs while building. The "T5-based" line came from my first plain-prompt run.
- Posts 2, 3 and 6 use resume facts: the "is it done yet" polling change, the phone agents, "50+ people". Delete anything you would rather not mention.
- Post 5: the earlier post was generated in the app, not published on LinkedIn, and the dates in the demo data are seeded. Fine to describe the feature as is; do not claim a real LinkedIn post was dated Nov 26.
- Slop check run on all six: no em-dashes, no "not X, it's Y", no emoji, no stacked one-liners, no closing moral. Endings differ: invitation, question, plain, plain, question, call to action.
