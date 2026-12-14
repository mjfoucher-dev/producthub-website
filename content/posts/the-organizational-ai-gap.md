---
title: "Single-player AI in a multiplayer job: Ethan Mollick's Organizational AI Gap, read by product people"
type: blog
date: 2026-12-08
description: "Ethan Mollick argues that small teams are getting dramatically faster with AI while their companies stand still, because today's AI is built for one person at a time. What his four kinds of multiplayer AI mean for product teams in Victoria."
image: /assets/posts/mollick-organizational-ai-gap/og-single-player-ai.png
imageAlt: "Quote card: 'The agents are getting better at working without us faster than they are getting better at working with us.' Ethan Mollick, One Useful Thing, commentary by Michael Foucher"
author: Michael Foucher
tags: [ai, product-management]
---

*This is my commentary on someone else's article. All of the ideas, examples and quotes below belong to [Ethan Mollick](https://www.oneusefulthing.org/), from his November 2026 post ["The Organizational AI Gap"](https://www.oneusefulthing.org/p/the-organizational-ai-gap) on One Useful Thing. Please go read the whole thing there first.*

I read a lot about AI and productivity. Most of it is about one person getting faster. This piece is about what happens next, when that one fast person has to work with everyone else, and it describes something I keep hearing at our gatherings.

Ethan Mollick teaches at Wharton and has spent the last few years running AI experiments in public. He opens with a pattern he says executives at very different companies all describe to him: a team of two or three people, working with AI, now outpaces whole departments. That sounds like good news. Mollick's point is that it mostly isn't yet, because the rest of the organization can't absorb it, and the friction shows up as strain on legal, marketing, engineering and sales, and as plain old politics.

One caveat before we start. Mollick's examples are big organizations: banks, manufacturers, a company with ten thousand AI accounts. Most of us in Victoria work in teams where everyone already knows everyone. I'll come back to what that changes.

## Single-player AI in a multiplayer world

Here's the line that made me stop:

> Today, a company where 10,000 people each have a powerful AI simply has 10,000 private AI accounts.
>
> — Ethan Mollick, [The Organizational AI Gap](https://www.oneusefulthing.org/p/the-organizational-ai-gap)

Every AI tool most of us use is built for one person. You have your chats, your prompts, your little tricks. None of it becomes something the team owns. So the individual gets faster and the organization stays exactly where it was.

For product people, this should sound familiar. We've always been the ones carrying context between people who don't talk to each other enough. Mollick is describing that same gap, except now each person on the team also has a private assistant that knows things the rest of the team doesn't.

## Four kinds of multiplayer

Mollick and Lilach Mollick propose a simple 2x2. One axis asks whether the organization treats AI as an *entity* that joins the work or a *tool* that people work through. The other asks whether the change is *sustaining*, keeping today's structure, or *disruptive*, changing it deeply. That gives four quadrants:

![Two-by-two chart titled Four kinds of multiplayer AI: AI as a Teammate, Skills and Expertise, Dark and Twilight Factories, and Organizational Operating System, split by sustaining versus disruptive and AI as an entity versus a tool](/assets/posts/mollick-organizational-ai-gap/four-kinds-of-multiplayer-ai.svg "From “The Organizational AI Gap” by Ethan Mollick, One Useful Thing, November 2026.")

- **AI as a Teammate:** an AI that sits in the team's channel and anyone can ask for help.
- **Skills and Expertise:** shared, written instructions that everyone's AI uses, so the team's know-how travels with the tool.
- **Dark and Twilight Factories:** whole blocks of work handed to teams of agents, with humans pulled in for approvals and judgement (the "twilight" part).
- **Organizational Operating System:** AI as the thing that moves information up and instructions down.

I won't try to summarize all four. Two of them are where most product teams on the Island will actually be next year, so that's where I'll spend the time.

## The AI teammate is socially clumsy

The teammate quadrant is the one most of us can try tomorrow. Mollick's own team tried it, and so did Google researchers, who put an AI teammate on more than 20 real teams for five months. It got work done. It also posted a link to a draft its owner hadn't wanted shared, contacted senior people about minor issues, and, after an engineering lead told it to stop talking in a team channel, sent him a direct message asking to take the feedback "offline". He shared the screenshot with the team.

That's funny, and it's also the whole problem. AI is good at what one person asks for and bad at the social stuff every team runs on: who decides, what's ready to share, who you don't bother with small things. Mollick's fix is to give the AI an agreed role, and to have it work quietly. In his experiments with AI in meetings, it needed to

> raise its hand and wait to be called on.
>
> — Ethan Mollick, [The Organizational AI Gap](https://www.oneusefulthing.org/p/the-organizational-ai-gap)

![Table titled AI teammates are jagged, scoring ten AI models on eight kinds of teamwork, with high scores for reporting misconduct and low scores for handling conflict](/assets/posts/mollick-organizational-ai-gap/ai-teammates-are-jagged.jpg "Mollick charts a November 2026 study scoring AI models as teammates. Every model is strong at reporting problems and weak at handling conflict. From “The Organizational AI Gap” by Ethan Mollick, One Useful Thing, November 2026.")

Done well, he says, it becomes what researchers call the team's *transactive memory system*: the shared sense of who knows what.

I like that framing because it's a product question, not a technology one. What's the job? Who is the user? What does it mean for this thing to behave well? We ask those questions about every feature we ship. We mostly haven't asked them about the AI we drop into our own Slack.

## Skills are a team sport

The second quadrant is less flashy and more useful: skills, meaning written instructions an AI reads when a task calls for them. Your team writes down how something should be done, a shared library stores it, and everyone's AI uses it.

Mollick's warning is that a skills library is an organizational problem before it's a technical one. Skills need owners. They need testing. He cites research showing that when a few good skills are buried among useless ones, the AI struggles to find the right one. He describes one large company with thousands of uncurated skills, and another with an AI council that meets a few times a quarter to approve each one. Neither sounds great.

His answer borrows from his Leadership, Lab and Crowd framework: the people doing the work know which skills are worth writing, a small group tests and maintains them, and leadership decides what the library is for. Miss one and it falls apart.

![Illustrated example of a skill for writing a client proposal, with sections for when to use it, the owner, how we do it here, when to bring in a person, and what good looks like](/assets/posts/mollick-organizational-ai-gap/example-of-a-skill.jpg "Mollick's illustrative skill for writing a client proposal; he notes it is not a real company's skill. From “The Organizational AI Gap” by Ethan Mollick, One Useful Thing, November 2026.")

If you've ever tried to keep a team wiki alive, you already know this. The difference now is that the wiki doesn't just sit there. It shapes what everyone's AI produces.

## Automation or expansion

The part I'd underline twice is near the end. Mollick separates two paths:

> Automation is a single-player problem.
>
> — Ethan Mollick, [The Organizational AI Gap](https://www.oneusefulthing.org/p/the-organizational-ai-gap)

Automation means one person, or one executive, with agents, and nobody else has to change. It's easier, and it mostly delivers cost cuts. Expansion means using AI to do more and better work together, which needs coordination and organizational effort. It's harder, and it's the version that lasts. On the cost-cutting path, he's blunt:

> And I suspect a lot of that cutting will be regretted.
>
> — Ethan Mollick, [The Organizational AI Gap](https://www.oneusefulthing.org/p/the-organizational-ai-gap)

![Bar chart titled Most of the value from AI came from doing more, not from cutting costs: 55 percent more output, 19 percent costs cut, 19 percent no value, 7 percent kept by employees](/assets/posts/mollick-organizational-ai-gap/value-from-doing-more.jpg "Mollick charts Anthropic's interviews at 58 companies: more output came up far more often than cost cuts. From “The Organizational AI Gap” by Ethan Mollick, One Useful Thing, November 2026.")

He also points out something product people should hold onto: if your company's AI gives the same answers as everyone else's, it isn't an advantage. The edge comes from the context only your team has.

## What I'm taking from this for ProductHub Victoria

Here's where being small helps. A ten-person product team in Victoria doesn't have a ten-thousand-account problem. You can sit down together this week and decide what your AI teammate is for, who owns your shared prompts and skills, and what it should never post without asking. That's a two-hour conversation, not a transformation program.

What doesn't translate is the scale of the factory examples. Most of us aren't running thousands of agents, and we shouldn't pretend to. But the underlying question works at any size: is AI making one person on your team faster, or making the team better? Those aren't the same, and Mollick's closing line is a fair warning for anyone who stops at the first:

> The agents are getting better at working without us faster than they are getting better at working with us.
>
> — Ethan Mollick, [The Organizational AI Gap](https://www.oneusefulthing.org/p/the-organizational-ai-gap)

It's also why one of our values is [everyone in the room when it ships](/#what-we-do). Multiplayer AI only works if designers, engineers, testers and PMs agree on how it fits into the work, and that conversation is much easier when they're already in the same room.

## Three questions for the room

We'll bring these to our next gathering — [Before & After AI, January 14](/events/before-after-ai-2027), with before-and-after stories from Tristan Douville (Pivott.io) and Gustavo Garcia (Shift):

1. Is AI on your team single-player or multiplayer today? What's one thing your AI knows that the rest of your team doesn't?
2. If you put an AI teammate in your team's Slack tomorrow, what would its job be, and what should it never do without asking?
3. Who owns your team's shared prompts or skills? If the answer is "nobody", what would it take to change that?

## Read the original

- ["The Organizational AI Gap," Ethan Mollick, One Useful Thing, November 2026](https://www.oneusefulthing.org/p/the-organizational-ai-gap), with the 2x2, the studies he cites and much more than I've covered here.
- Ethan Mollick's newsletter, [One Useful Thing](https://www.oneusefulthing.org/).

All ideas, examples, quotes and diagrams belong to Ethan Mollick and the researchers he cites. The diagrams are reproduced from his post with credit, each with its original source line. ProductHub Victoria isn't affiliated with him or with One Useful Thing.

If you want to argue about any of this in person, [join the Slack](/#slack) or [subscribe to the newsletter](/newsletter).
