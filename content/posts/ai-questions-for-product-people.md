---
title: "The code wasn't the hard part: Benedict Evans's AI Questions, read by product people"
type: blog
date: 2026-11-28
description: "Benedict Evans's November 2026 deck asks big questions about AI. We went through all 86 slides and pulled out the ones that matter most to product managers and developers."
image: /assets/posts/evans-ai-questions/slide-44-tool-builders.jpg
imageAlt: "Slide from Benedict Evans's AI Questions deck titled 'Most people aren't tool-builders'"
author: Michael Foucher
tags: [ai, product-management]
draft: true
---

Twice a year, Benedict Evans publishes a big presentation on where tech is heading. The November 2026 edition is called [AI Questions](https://www.ben-evans.com/presentations). It runs to 86 slides of charts, quotes and, true to the title, a lot of questions. He presented it at Slush in Helsinki, and the deck and the video are both free on his site. It's worth the hour.

Most of the deck is about money: data centre spending, chips, and who pays for all of it. That's fascinating, but it's not what most of us in Victoria do all day. So we went through every slide looking for the ones that speak to people who build products: product managers, designers and developers trying to work out what their jobs look like in a year or two. Here's what stood out.

## It's still very early

Evans's summary of 2026 is short: it's still very early. AI found clear product-market fit in one place this year, which was software development. Coding agents drove much of the growth at the big AI labs. Everywhere else, the picture is murkier.

![Bar chart of workplace generative AI use by industry in the US, 2023 to 2026, split into any, weekly and daily use](/assets/posts/evans-ai-questions/slide-40-capacity-gap.jpg "Slide 40 from AI Questions by Benedict Evans, November 2026.")

Use is broad but shallow. Lots of people have tried AI at work, and far fewer use it every day, even in tech. Spending is concentrated in a small group of companies that are going all in, while the typical company has barely started. Evans's point is that if you live inside the bubble, it's easy to think everyone is already there.

For product people, that cuts two ways. If you're building AI features, your users are probably further behind than your team is. And if you feel behind yourself, you probably aren't.

## The code wasn't the hard part

![Slide titled 'Most people aren't tool-builders', with three circles: Excel and AI are life-changing for 5 to 10 percent; most people don't think that way or have permission; the code wasn't the hard part](/assets/posts/evans-ai-questions/slide-44-tool-builders.jpg "Slide 44 from AI Questions by Benedict Evans, November 2026.")

This is the slide we keep coming back to. Builders tend to assume everyone wants to build their own tools. Most people don't think that way, don't have those use cases, or don't have permission. And the real work, Evans says, is reinventing how everything works, not writing the code.

AI has made code much faster and cheaper to write, and developers feel that first. But code was rarely what slowed a product down. Working out what to build, for whom, and getting an organization to change how it works still takes as long as it ever did. If anything, the bottleneck has moved closer to the work product managers do.

He backs this up with history. Rolling out spreadsheets in the 1980s didn't rebuild anyone's finance team, and rolling out Netscape in the 1990s didn't rebuild anyone's business around the internet. Giving everyone a chat assistant in the 2020s won't do it either. Spreading a tool around is not the same as changing how the work gets done.

## Faster and cheaper is only the first step

![Slide titled 'How does software go beyond faster and cheaper?', a sequence of four circles ending in 'How do you use a new layer of abstraction?'](/assets/posts/evans-ai-questions/slide-64-beyond-faster-cheaper.jpg "Slide 64 from AI Questions by Benedict Evans, November 2026.")

Evans describes three stages for any new technology. First you absorb it, doing the old things with the new tool, just more of them. Then you innovate, doing things that weren't possible before. Sometimes you disrupt, and the market itself changes shape. Most AI work today, including most AI features on product roadmaps, is still in the first stage.

His best example is the barcode. Grocery barcodes arrived in 1974 to speed up checkout. What they really unlocked was inventory management, which let supermarkets stock several times as many products. The big change was the second-order one, and nobody standing at the checkout would have predicted it.

That makes a good prompt for your next roadmap review. For each AI feature, are you automating the old task, or asking what becomes possible once the task is nearly free?

A note for developers from the same part of the deck: reported security vulnerabilities at large tech companies climbed steeply through 2026. Faster and cheaper code can also mean faster and cheaper bugs.

## Ask better questions

![Slide titled 'What are the new questions?', four circles from 'Does the AI like our brand?' to 'Does this change the whole shape of the curve?'](/assets/posts/evans-ai-questions/slide-71-new-questions.jpg "Slide 71 from AI Questions by Benedict Evans, November 2026.")

A few slides start with a simple automation question and end with a much bigger one. "Automate my daily data entry" grows into "who should I call today?" and then "why is our churn changing?" "Find this product at the best price" grows into "look at what I like and suggest something I'd want." The first question is automation. The last one is a product nobody has built yet. Evans's advice is to stop asking how the new thing does the old things.

One line from the deck has stuck with us:

> A computer should never ask you a question if it can work out the answer.
>
> — from AI Questions, Benedict Evans

That's a useful test for any feature you're designing, with or without AI.

## Who owns the customer?

![Slide titled 'Where is that a challenge?', a chart of Amazon advertising revenue rising since 2017, asking whether you want to be someone else's dumb API call](/assets/posts/evans-ai-questions/slide-76-customer-ownership.jpg "Slide 76 from AI Questions by Benedict Evans, November 2026.")

AI agents that shop, book and compare on a person's behalf are just starting. Food delivery and ride-hailing companies reported only a few hundred agent-made orders in a recent quarter, so it's very early. But the question for product teams is real. If an agent sits between you and your customer, who owns the relationship? Amazon's ad business exists because Amazon owns the customer at the moment they decide. You can end up as the destination, or as someone else's API call.

![Slide titled 'A provisional thesis': models look like commodities, models need product on top for broad adoption, and power moves up the stack](/assets/posts/evans-ai-questions/slide-36-provisional-thesis.jpg "Slide 36 from AI Questions by Benedict Evans, November 2026.")

There's good news here too. Evans's working thesis is that AI models are starting to look like commodities, that they need products built on top before most people will use them, and that the labs can't build all of those themselves. If that holds, there will be many models, many apps and many price points, and the value moves up the stack to whoever builds the product. That's where product managers and developers already work.

## Who invents the new questions?

Near the end, Evans asks the question we think matters most for a room like ours: who invents the new questions? Can the model do it well enough? Who's the right company to build it? Are you automating the old thing or inventing something new? And since most people aren't tool-builders, someone has to do that inventing for them.

That sounds a lot like the job description of a product manager.

He closes by saying every AI question has one of two answers: nobody knows yet, or look at what happened the last time everything changed. That's how we want to talk about AI at ProductHub Victoria. Fewer predictions, more comparing notes on what's actually working, messy parts included.

## Three questions for the room

We'll bring these to our next gathering:

1. Where has AI made your team faster, and where has it changed what you actually build?
2. Which of your AI features would still make sense if the task cost nothing?
3. If an agent showed up between you and your customer tomorrow, what would you lose?

You can read [the full AI Questions deck](https://www.ben-evans.com/presentations) on Benedict Evans's site, where you'll also find a link to the video of the talk. All slide images in this post are his, shared here with credit.

If you want to argue about any of this in person, [join the Slack](/#slack) or [subscribe to the newsletter](/newsletter).
