# GhostWriter AI: LinkedIn series (v2, DRAFT, nothing published)

POSTS.md (v1, a single launch post) is kept beside this file.
Arc: trigger, how it was built, it went wrong, the checker was wrong, the tool remembers, launch.
Every moment below really happened while building and recording this project. Nothing is invented.
Analogies are marked [analogy]. Each post has one number. Employer is never named ("at work").

## Schedule (IST, add the link in the FIRST COMMENT right after posting)

| # | Day | Time | Media | Ending |
|---|-----|------|-------|--------|
| 1 | Tue 1 Dec | 8:30 | image: plain-prompt output with the wrong model name | question |
| 2 | Thu 3 Dec | 8:30 | text only | plain statement |
| 3 | Tue 8 Dec | 8:30 | image: two lines side by side (what I wrote in my profile / what it wrote) | question |
| 4 | Thu 10 Dec | 8:30 | image: the real leaked paragraph | plain statement |
| 5 | Tue 15 Dec | 8:30 | image: out/take7/result-top.png (memory + receipts) | plain statement |
| 6 | Thu 17 Dec | 8:30 | video: out/final-16x9-v4.mp4, cover out/thumb-v4.png | one call to action |

No post says "tomorrow", so the gaps between days are safe.

---

## Post 1 (trigger)

I asked a chatbot to write a LinkedIn post about my own project, and it told people I had built it on the wrong model.

The project is a small model that turns plain English questions into database queries. I trained it on a free Google Colab GPU for zero dollars. It is based on a model called Qwen2.5-Coder. The chatbot called it a "T5-based model", with complete confidence, and then guessed at the graphics card I might have used. It also opened with "Of course! Here is a LinkedIn post crafted for maximum impact", which is not how anyone I know starts a sentence.

The strange part is that the post would have gone out. It sounded fine. The results were mine, the cheerful tone was not, and the one wrong fact was sitting in the middle of the page where nobody looks.

I build AI systems for a living, so this bothered me more than it should have. If a chatbot cannot describe my own work correctly, what is it doing to yours?

That is why I started building something that writes only from what I have actually told it, and reads my earlier posts before it writes a new one. The next post is about how that works.

When did a tool last get a fact about your work wrong, and did you catch it before it went out?

#AIEngineering

---

## Post 2 (how it got built)

I told an AI, in plain words, never to use dashes. It used dashes.

I was building the writing tool, and the longer dash is the quickest way to spot a post that a machine wrote. So I added the rule to the instructions. The next draft came back with three of them.

The tool is five helpers, each with one job. One judges whether the idea is worth posting, one plans the shape, one writes, one designs the carousel slides, and one scores the result. They all read a profile of me: how I write, what I never say, what I have actually achieved.

What I am most proud of is the boring part. When a rule really matters, I stopped asking the model and wrote it into code. The dash rule is a small function that replaces every dash after the model has finished. The model still ignores the instruction. It just does not matter any more.

I use the same idea at work with phone agents. The model decides when a call is going badly, but the opt-out rule is plain code that can only make decisions stricter, and it has tests that run without a network.

The function that removes the dashes is called _clean. It is the least impressive thing in the whole project, and the one I would defend the longest.

---

## Post 3 (it went wrong)

My own tool wrote that I had measured 500 requests. I had measured nothing.

I had asked it for a post about something I changed at work: a screen that used to ask "is it done yet?" every five seconds now gets told when the answer is ready. That was real. The sentence it added was not: "I measured the baseline: n=500 requests."

I found the culprit in my own profile. In the list of phrases I like, I had typed "n=500", because 500 was the true number of test questions in my text-to-SQL project. The tool, trying to be helpful, pasted it onto a completely different project. It sounded precise, which is exactly what made it dangerous. Nobody questions a number with a letter in front of it.

I did not fix it by writing a stricter instruction. I added a second pass, a strict editor, with one job: every claim in the draft must trace back to something I actually said, in the idea, in the interview, or in my profile. Anything that cannot be traced gets removed, and the screen now shows me what it checked and what it threw away.

What is the most believable wrong number you have ever almost published?

---

## Post 4 (the checker was wrong)

The fact-checker I built wrote its own notes inside my LinkedIn post.

After the strict editor worked, I felt clever for about a day. Then one draft ended with a paragraph that said, in my voice: "I cannot share implementation details or latency measurements beyond the request reduction. The facts don't specify trade-offs or challenges we encountered."

It had not deleted the claims it could not support. It had narrated what it was missing, and put that narration into the post I was about to publish. [analogy] It is like a proofreader who scribbles comments on the final copy and then sends it to the printer.

The fix is small and a little humbling. If a rewrite mentions "the facts" or says it "cannot share" something, the rewrite is thrown away and the earlier draft stays. I also told the editor never to talk about what it is missing, which it ignored at first, for the same reason the model ignored the dash rule.

I do not know that it catches everything. It has caught every case I could think of to try, and a list of phrases will always miss the one I have not met yet. A second model checking the first is still a model.

---

## Post 5 (the tool remembers)

The newest post knew what I had written a few days earlier, and I never told it.

I had written about training a small model on a free GPU. Then I asked for a follow-up on the results. The draft opened with: "On Nov 26 I shared how I fine-tuned the model; this is what happened when I tested it." It looked up my earlier post by itself, found the closest one, and linked back to it.

The first version said "a couple of weeks ago". The strict editor deleted the line, because it could not prove how long ago that was, and it was not even right. So I gave it the dates, and the callback survived.

The same idea sits behind the series planner. I paste in a week of rough notes, and it proposes four connected posts, each one making the next worth reading. The first plan it made linked two of my projects together, saying one model now powered the other. That was not true, and it was only in the plan because it sounded like a good story. The editor caught it, and the plan now connects posts by an idea that is really in my notes.

My favourite change is a small one. It stopped repeating itself.

---

## Post 6 (launch)

A chatbot got my own project wrong, so I built a tool that cannot.

It is called GhostWriter AI. Five helpers write the post, and a profile of you keeps every one of them honest about your voice. You can paste a few things you have written and it measures how you write: how long your sentences run, how you open, what you never say. It plans a series from a week of rough notes, remembers what you published before, and designs the carousel. Every claim in the finished post shows where you said it, and anything it could not trace is removed.

The video above is one real run, start to finish, using my own work. Nothing in the post is invented, which was the whole point.

It is already used by 50+ people, and the next version is better than the one in the video because of the mistakes in the last four posts.

If you are building with language models and want someone who plans for how these systems fail, my DMs are open.

(First comment: link, plus "Built solo. Happy to answer anything about how the editor works.")

#AIEngineering #LLM

---

## Check before posting (your call, I cannot verify these)
- Post 1: the "T5-based" line was in the very first plain-prompt run I did; the later runs in the video did not repeat it. It is real, but it was a different run from the one on screen. If you want the image to match, use that first output (saved in this conversation, not in a file) or soften to "the wrong model".
- Post 2 and 6: "at work" and "phone agents" come from your resume. Delete if you prefer not to mention it.
- Post 3: the "n=500" story is exactly what happened in my test runs today. The polling change (replacing a "is it done yet" screen) is from your resume.
- Post 6: "50+ people" is from your resume (GhostWriterAI, 50+ active users). Confirm it is still true.
- Slop check run on all six: no em-dashes, no "not X, it's Y", no emoji, no stacked one-liners, no closing moral, one number each, endings differ (question, statement, question, statement, statement, call to action).
