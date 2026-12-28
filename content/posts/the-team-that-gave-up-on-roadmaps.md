---
title: "The team that gave up on roadmaps: Boris Cherny's software singularity, read by product people"
type: blog
date: 2026-12-28
description: "Boris Cherny, who started Claude Code, says software is now faster to build than to plan, and that his team has given up on long-term roadmaps. What product people in Victoria can borrow from that, and what we should leave alone."
image: /assets/posts/the-team-that-gave-up-on-roadmaps/og-articulating-what-to-build.png
imageAlt: "Quote card: 'Most of the work it takes to build software is no longer the coding; rather, it is articulating what should be built.' Boris Cherny, borischerny.com, commentary by Michael Foucher"
author: Michael Foucher
tags: [ai, product-management]
draft: true
---

*This is my commentary on someone else's article. All of the ideas and quotes below belong to [Boris Cherny](https://borischerny.com/), from his December 2026 post ["We are entering the software singularity"](https://borischerny.com/ai/2026/12/21/software-singularity.html), except where I link to another source. Please go read the whole thing there first.*

The word "singularity" in a headline would normally be enough to make me close the tab. I'm glad I didn't, because partway through this essay there's a quiet admission that matters more to product people than the headline does. The team behind one of the best-known AI products has stopped making long-term roadmaps.

Boris Cherny created Claude Code at Anthropic, and before that he wrote O'Reilly's *Programming TypeScript*. His essay is a short history of how software gets made, from machine code to high-level languages to prompting. At each step, he says, there was less friction between what a person wants and a machine doing it.

![Dot chart of characters needed per program, on a log scale, for programming languages from 1948 to today. Machine code and assembly sit in the thousands, most high-level languages in the hundreds, and prompting near one hundred](/assets/posts/the-team-that-gave-up-on-roadmaps/characters-per-program.jpg "How much you have to write to get a working program, by the year each language arrived. From “We are entering the software singularity” by Boris Cherny, December 2026.")

His claim is that we've now reached a turning point:

> We are entering the software singularity: the point at which software becomes faster to build than to plan.
>
> — Boris Cherny, [We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html)

Two caveats before we start. Cherny works for the company that sells the tool he's describing, so read his numbers as one company's account of itself. And Anthropic is about as far from a typical Victoria product team as you can get. I'll come back to what translates.

## The roadmap that kept shrinking

When Cherny started the Claude Code team, they did what most of us do. They wrote six-month roadmaps. The first took four to six months to finish. The next took two to three. Then a six-month roadmap was taking one month.

> we have since given up on long-term roadmapping
>
> — Boris Cherny, [We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html)

It would be easy to turn that into a hot take: roadmaps are dead. I don't think that's what he's describing. The team still sets a goal. They still agree on a shared approach. Then they leave it to "individuals and sub-teams to decide how to get there." The effort that used to go into the long plan now goes into getting better at iterating, and at working out what to build next.

A goal, an approach, and trust in the people doing the work sounds to me like what a good roadmap was supposed to be all along. What they dropped, as I read it, is the list of features with dates beside them. That list always had a short shelf life. When building was slow, we could go months without noticing.

## The work moved, and it moved toward us

The line I'd put on the wall is about where the effort goes now:

> most of the work it takes to build software is no longer the coding; rather, it is articulating what should be built
>
> — Boris Cherny, [We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html)

He spells out what he means by articulating: the product problem, the high-level design of the system, and how you'll check your assumptions. Product people will recognize the first and last of those as discovery.

This idea keeps coming up in these posts. Benedict Evans put it as [the code wasn't the hard part](/blog/ai-questions-for-product-people). Sherif Mansour at Atlassian said throughput isn't the problem, [direction is](/blog/direct-the-ship). Now an engineer who says he hasn't written a line by hand in over a year is saying much the same thing from inside the machine.

He also points out how many more people can now take part. By his count, about 1,200 people could write software in 1955, and 47 million could in 2025. With prompting it could be nearly anyone.

![Illustration comparing people who can write software: a speck for 1,200 people using machine code and assembly in 1955, a small moon for 47 million using high-level languages in 2025, and a giant sun for 8.3 billion who could potentially use prompting](/assets/posts/the-team-that-gave-up-on-roadmaps/people-who-can-write-software.jpg "Note the word “potentially” under the biggest number. From “We are entering the software singularity” by Boris Cherny, December 2026.")

If anyone can make software, knowing what's worth making counts for more. I'd be careful about hearing that as good news for product managers only. Cherny isn't saying the PM does the articulating and everyone else waits. On his team, the people closest to the work make those calls. If you're a PM whose value is holding the list, this is an uncomfortable essay. If your value is helping a team understand the problem well enough to decide without you, it's an encouraging one.

## What didn't get faster

The most useful part for the rest of us is his list of exceptions. Some large infrastructure projects still take many months. And then this:

> significant product changes impacting many users, or requiring coordination across many teams, can still take a long time
>
> — Boris Cherny, [We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html)

He puts most of that slowness down to coordination: with non-engineering functions, with other teams and organizations, and with a company's own processes. He also admits it can still take a lot of human effort to steer the model toward correct code, coherent systems and "usable products," and says it's something he struggles with himself.

So the parts that didn't speed up are the ones that involve other people. Legal still has to read it. Support still has to learn it. Customers still have to change a habit. Those are the parts that belong on a plan, because someone outside your team needs to know what's coming and when.

That suggests a better question than "do we still need a roadmap?" Ask who it's for. If it exists to tell your own developers what to build next, it may be going stale faster than you can update it. If it exists so that sales, support and your customers can get ready, you still need it.

## The bug every check missed

Cherny also tells a story against himself. In March he shipped a bug that made Claude forgetful, and it stayed out there for about two weeks. It had passed every check, human and automated.

I went and read [Anthropic's own write-up of the incident](https://www.anthropic.com/engineering/april-23-postmortem). The change was meant to make resumed sessions faster. Instead it kept clearing Claude's earlier reasoning, so it repeated itself and made odd choices. Code review, unit tests, end-to-end tests and the company's own daily use of the product all missed it. The write-up credits the users who sent feedback and posted examples others could reproduce. Even then, finding and confirming the cause took more than a week.

Cherny's takeaway is about models: replaying the review later, a newer one caught the bug and the older one didn't. He treats each failure like this as something to study and automate away. That's fair, and it's good engineering.

My takeaway is a bit different. When you can ship faster than you can plan, your customers become part of how you find out what you shipped. That only works if they have an easy way to tell you, and somebody is reading what they say. If your team has doubled its output this year, has it also doubled the time it spends listening?

## Faster to build doesn't mean worth building

This is where I'd push back a little. "Faster to build than to plan" treats planning as mostly a delay. Some of it is. But some planning is how a team finds out that it disagrees, or that nobody has talked to a customer, or that the thing isn't worth doing. Skip that step and you don't save the time. You spend it later, on something that's already live.

The evidence is also thinner than the claims. Cherny says one product engineer at Anthropic now produces what 10 to 100 did a couple of years ago, and he links to a company filing for it. The essay doesn't explain what's being counted. He says shipped defects have fallen substantially. [The post he links to](https://claude.dev/blog/solving-code-review-at-anthropic/) does have a real number in it: from June to September, the share of merged changes to Claude Code that had to be reverted fell by more than 40 percent, while the volume more than doubled. That's a good sign. It tells you the changes held up. It doesn't tell you whether customers needed them.

To be fair to him, this is an essay about the cost of making software, and he's open about what's still hard. What the software is worth to the people using it is the part he mostly leaves to us.

## What I'm taking from this for ProductHub Victoria

Most of us can't throw out the roadmap, and I wouldn't suggest it. If you sell to a hospital or a government ministry, somebody is planning a budget around what you told them. If you're the only PM in the building, the roadmap may be the only place your thinking is written down.

But three things here work at any size:

**Check how fast your plan goes stale.** Pull up the roadmap you wrote last summer. How much of it did you build, and how much had changed by the time you got there? That tells you how far ahead it's worth planning in detail. Your number won't be Anthropic's, and it doesn't need to be.

**Split the promise from the plan.** Keep dates for the things other people have to prepare for. For everything else, write down the goal and the approach, and let the people building it work out the route.

**Spend the time you saved on the problem.** If AI gave your team back a day a week, the easy thing is to fill it with more features. Cherny's own account says the work is now in describing the problem and testing your assumptions, so put the day there.

Small teams have an edge in this. The slow part, in Cherny's telling, is coordination, and a team of eight has much less of it. It's also a good reason to keep [everyone in the room when it ships](/#what-we-do). If designers, developers, testers and PMs share the goal, they don't need a six-month list to tell them what to do on Tuesday.

## Three questions for the room

We'll bring these to our next gathering — [Before & After AI, January 14](/events/before-after-ai-2027):

1. How far ahead does your roadmap go, and how far ahead is it usually right? Has that changed since your team started using AI?
2. Who outside your team would be stuck if your roadmap disappeared tomorrow? What do they really need from it?
3. When did a customer last catch something that all your checks missed? How did they tell you?

## Read the original

- ["We are entering the software singularity," Boris Cherny, December 2026](https://borischerny.com/ai/2026/12/21/software-singularity.html), including the history of programming that I've skipped over here.
- Anthropic's [write-up of the bug that made Claude forgetful](https://www.anthropic.com/engineering/april-23-postmortem).
- Boris Cherny's [blog](https://borischerny.com/).

All ideas, quotes and diagrams belong to Boris Cherny, and to Anthropic where I've linked to its posts. ProductHub Victoria isn't affiliated with either of them.

If you want to argue about any of this in person, [join the Slack](/#slack) or [subscribe to the newsletter](/newsletter).
