---
title: "Nobody's impressed anymore: Armin Ronacher's Endings and Beginnings, read by product people"
type: blog
date: 2026-12-29
description: "Armin Ronacher, who created Flask, built more software this year than ever and found that hardly any of it impresses people. What that means for product people in Victoria deciding what's worth making."
image: /assets/posts/nobodys-impressed-anymore/og-very-little-impressive.png
imageAlt: "Quote card: 'When it takes you a weekend to build an impressive 3D game, then there is very little impressive about it.' Armin Ronacher, lucumr.pocoo.org, commentary by Michael Foucher"
author: Michael Foucher
tags: [ai, product-management]
draft: true
---

*This is my commentary on someone else's article. All of the ideas and quotes below belong to [Armin Ronacher](https://lucumr.pocoo.org/about), from his December 2026 post ["Endings and Beginnings"](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/). Please go read the whole thing there first.*

Most year-end posts about AI are a victory lap or a eulogy. This one is a developer saying he got it wrong, and then working out in public what that means for him and for his friends. That alone made it worth my time.

Armin Ronacher created Flask, a tool that a huge number of Python websites are built on, and spent about a decade at Sentry. In January he thought AI models had peaked.

> Looking back at this year, I was very wrong.
>
> — Armin Ronacher, [Endings and Beginnings](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/)

Two things to keep in mind. His company, Earendil, looks after a coding agent called Pi, so he has a stake in this going well. And he's writing to open source developers, not to product people. He doesn't talk about customers or product managers at all. I think he has described one of our problems anyway.

## Everything is impressive, so nothing is

Ronacher lists what he made in the last three months. There's a JavaScript implementation, a few programming languages, custom firmware for his router, 3D games for his kids, and Linux running on an old iPhone. A few years ago, any one of those could have been somebody's big project for the year.

Then he explains why it doesn't feel that way:

> When it takes you a weekend to build an impressive 3D game, then there is very little impressive about it.
>
> — Armin Ronacher, [Endings and Beginnings](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/)

His example is Tiny Glade, a gentle little castle-building game made by a two-person studio. He says he was "blown away" when it came out. Since then he has watched clone after clone go by, many of which he thinks look better than the original. He scrolls past them.

> It's impossible to judge these things by the human creative energy that went into them, because you cannot tell any more.
>
> — Armin Ronacher, [Endings and Beginnings](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/)

Effort used to work as a signal. A polished product told you that somebody had cared about it for a long time, and that they'd probably still be around next year. If polish only takes a weekend, it stops telling you that. Your demo has the same problem, and so does your competitor's.

## The work that counted had an audience

This is the part I'd read twice. After that long list of projects, Ronacher asks himself what he accomplished this year that really "moved the needle." His answer is the time he put into just two things, Pi and Roam. He's proud of the rest. But, he says:

> there is not much of an audience for them
>
> — Armin Ronacher, [Endings and Beginnings](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/)

He doesn't turn that into product advice, so this is my reading and not his. Here's someone who can build nearly anything he can think of, and when he looks back at the year, he measures it by whether anyone else needed the thing.

That's the oldest question in product work. It used to be easier to skip, because building was slow enough to feel like progress on its own. When you can make ten things in a quarter, you find out quickly how few of them had someone waiting.

I don't think the other projects were a waste. Building games for your kids is a perfectly good reason to build a game. It's only a problem when a team does the same thing at work and calls it a roadmap.

## Can your team still explain its own product?

Ronacher's second worry is about who can still take part:

> There are now projects that are entirely made with agents and are impenetrable to people who do not use those tools.
>
> — Armin Ronacher, [Endings and Beginnings](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/)

He goes further. On some projects, he says, the developers themselves don't know how to contribute to their own code without an agent's help.

He's talking about code, but I'd ask the same thing about the product. Can someone on your team explain why a feature works the way it does, and who asked for it? If the honest answer is "the agent did it that way," you've lost something that's hard to get back. Support can't answer the customer. A new hire can't learn the reasoning. The next person to change it is guessing.

You don't need everyone to read every line. You do need the reasons written down somewhere a person can find them.

## Some slowness is doing a job

He uses the Rust programming language as his example of a project that will struggle with all this. People have complained for years about how slow its compiler is, and he thinks agents could fix a lot of that quickly. But Rust runs on careful review, written proposals and consensus, and on people feeling responsible for the code.

> Neither the project nor its community is ready to make that switch.
>
> — Armin Ronacher, [Endings and Beginnings](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/)

He thinks the pressure will reach Rust anyway, and he may be right. I'd be a bit more generous to the slow way, though. Review and consensus are also how a community earns trust, and trust is a big part of why people build on something in the first place. If polish no longer proves that anybody cared, a process that shows people do is worth more than it was.

So before you speed up a step, ask what it was for. Some steps were only waiting. Others were how people came to trust the result.

## Don't leave the conversation

The last third of the essay is addressed to friends who want nothing to do with any of this. He takes their moral and social objections seriously. He's also plain about the timing:

> Yet the world will not pause until we have them figured out.
>
> — Armin Ronacher, [Endings and Beginnings](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/)

What he wants is for the skeptics to stay and help shape it:

> I wish many of the people who are currently opting out of that conversation were part of it.
>
> — Armin Ronacher, [Endings and Beginnings](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/)

Product teams have this split too. Somebody is excited and somebody has gone quiet. The quiet person may well be the one who has noticed what's going wrong, so it's worth asking them directly.

## What I'm taking from this for ProductHub Victoria

Ronacher's world is global open source, where a stranger scrolls past your work in half a second. Ours is smaller, and I think that helps. On the Island, you can know the people you're building for, and they can know you. Three things I'd take from this:

**Lead with who it's for.** "Look what we built" is a weaker opening than it was a year ago. "Here's who was stuck, and here's what changed for them" still works, because a clone can't copy it.

**Make the care visible.** If people can't see effort in the polish, show it somewhere else. Answer the support email yourself. Explain why you said no to something. Still be there in year three.

**Keep the reasons where people can find them.** For each thing you ship, write a few sentences on the problem, the person who had it and what you chose not to do.

It's also why we ask people to [show the real work](/#what-we-do), messy parts included. A finished demo doesn't tell you much anymore. The story of how it got there still does.

## Bring the messy version on January 14

Our next gathering, [Before & After AI: How Product Teams Really Work Now](/events/before-after-ai-2027), is on Thursday, January 14, from 5 to 8 pm at PwC. Three local product people will share short, honest stories about how they worked before AI and how they work now, and then we'll map our own product lifecycles on a shared wall. If you're the skeptic on your team, I'd especially like you there. It's free, with food and drinks, and you can [save your spot on Luma](https://luma.com/orvfdkzk).

## Three questions for the room

Have a think about these before you come:

1. Of everything your team built this year, what really moved the needle? Who was waiting for it?
2. Pick a feature you shipped with AI's help. Could someone on your team explain why it works the way it does, without asking the AI?
3. How do your customers know that somebody cares about your product, now that polish is cheap?

## Read the original

- ["Endings and Beginnings," Armin Ronacher, December 2026](https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/), including his thoughts on open models, who gets to control this technology, and raising kids alongside it, which I've skipped here.
- Armin Ronacher's [blog](https://lucumr.pocoo.org/).

All ideas and quotes belong to Armin Ronacher. ProductHub Victoria isn't affiliated with him or with Earendil.

If you want to argue about any of this in person, [join the Slack](/#slack) or [subscribe to the newsletter](/newsletter).
