---
title: "Holding a medallion in 2014: the uberization of software, read by product people"
type: blog
date: 2026-12-07
description: "LSRX argues software is following New York taxis: code volume explodes while the old scarcity that protected routine programming work collapses. What it means for product people and developers in Victoria — and how to end up on the right arm of the K."
image: /assets/posts/medallion-k/og-medallion-demand-paradox.png
imageAlt: "Quote card: 'New Yorkers took far more rides than the medallion system had ever carried, and medallion owners were wiped out anyway.' The demand paradox, from LSRX's The Uberization of Software, by Michael Foucher"
author: Michael Foucher
tags: [ai, careers, product-management]
---

*This is my commentary on someone else's article. All of the ideas, data and quotes below belong to [LSRX](https://lsrx.net/blog/the-uberization-of-software), a product studio, from their November 2026 post ["The Uberization of Software"](https://lsrx.net/blog/the-uberization-of-software). It's a 19-minute read and worth all of it — the footnotes alone are a reading list. Please go read the whole thing there first.*

I found this one fascinating because it isn't an AI hot take. It's a real-life example, already run once, on what happens when software arrives in an industry whose prices were protected by scarcity. New York taxis after Uber. LSRX then puts software engineering next to it, side by side, with receipts.

One caveat before we start: the taxi data is New York, and most of the labour data is American. Victoria is not New York, and I'll come back to what doesn't translate. But the mechanism translates perfectly.

## The demand paradox

New York capped its taxis in 1937 — about 13,587 medallions, barely budging for seventy-five years while the city grew around them. That cap turned a driving job into a path to the middle class. A medallion that traded around $200,000 in the early 2000s peaked near **$1.3 million in 2013–2014**. People financed them as retirement plans, family businesses and college funds.

Then the apps arrived, and total rides exploded. Yellow cab trips fell from roughly 170 million a year to about 65 million by 2019, but app-based trips surged from around 20 million to 225–230 million. New Yorkers took far more rides than the medallion system had ever carried — and medallion owners were wiped out anyway. Prices collapsed by more than 80 percent, predatory lending left thousands of immigrant owner-drivers buried in debt, and the city eventually forgave $476 million across 2,082 owners.

Driver pay got squeezed too: a 58 percent utilization rate on the apps (42 percent of logged-in time spent waiting or cruising empty), with a median of $14.25 an hour after expenses in 2017, until New York had to invent a minimum pay standard for gig drivers.

LSRX's name for the trap we're walking into:

> Volume tells you how big the pipe gets. Market structure determines who keeps the margin.

This is the Jevons paradox half that gets left out of the quoting. Satya Nadella's line — *"Jevons paradox strikes again! As AI gets more efficient and accessible, we will see its use skyrocket, turning it into a commodity we just can't get enough of"* — is right about consumption. Cheaper intelligence and cheaper code will produce vastly more software. What Jevons never promised is that incumbents get rich when their product becomes abundant. Victorian Britain burned more coal, not less. It did not make coal-heavers prosperous.

## The K-shaped split on the road

The other thing that didn't happen: Uber didn't flatten every driving job. Commodity point-to-point rides became low-margin work priced by an algorithm. At the top end, private chauffeurs, corporate roadshow fleets and executive black-car operators kept their accounts and their rates, because what that buyer is purchasing isn't a ride. It's a named driver assigned in advance, flight tracking, vetted insurance, discretion while confidential deals are discussed in the back seat — predictability when a missed connection ruins a quarter.

The proof, in LSRX's telling, is what the platforms did next. In October 2025 Lyft paid about $110 million for TBR Global Chauffeuring. Five months later Uber agreed to acquire Blacklane, a global chauffeur network across 500-plus cities, to anchor its reservation-only Uber Elite tier.

> Twelve years after breaking the taxi medallion, both platforms still had to buy white-glove chauffeur businesses because spot algorithms could not replicate trust, reliability, and direct accountability.

Driving split into a K. LSRX's argument is that software is splitting the same way.

## Software's informal medallion

Software never needed a licensing board, because technical friction did the same job. For thirty years, turning a business requirement into working software meant fluent command of syntax, frameworks, build pipelines, migrations and deployment quirks. Learning that took years, and the natural supply cap protected a wide middle: solid salaries for routine feature work, healthy hourly rates for agencies assembling standard web apps, delivery pyramids billing by headcount, and plenty of SaaS whose real moat was being first to build clean forms and permissions on a database.

AI coding agents are dismantling that cap, and code volume is behaving exactly like post-Uber trip counts. GitHub's 2026 Octoverse recorded 17.9 billion pushes in twelve months — 3.4× the 2024 baseline — and 1.3 billion merged pull requests. By September 2026, agents were starting more than 40 percent of all pull requests. People are building the bespoke internal tools, one-off pipelines and afternoon prototypes that never justified an engineering sprint.

Now look at the labour market underneath the boom. U.S. software development postings sat at 81.7 in November 2026 against a February 2020 baseline of 100, even while overall postings held above 100. And the split is by experience: Stanford's *Canaries in the Coal Mine* analysis of payroll data found employment for 22-to-25-year-olds in the most AI-exposed occupations running 19 percent below trend, while experienced workers aged 35 to 49 in the highest-exposure quintiles *grew* about 10 percent. SignalFire found new-graduate hires down to 7 percent of Big Tech hiring, more than 50 percent below 2019.

Code volume at an all-time high. Entry-level and commodity implementation demand shrinking. Experienced, high-judgment builders holding ground. A textbook K.

![Slope chart of U.S. software developer headcount by age group, indexed to November 2022 at 100. By June 2026 ages 41 to 49 reach 120, ages 35 to 40 reach 114, ages 50 plus and 31 to 34 reach about 109, ages 26 to 30 reach 98, and ages 22 to 25 fall to 81](/assets/posts/medallion-k/software-k-split.svg "The K-split: every age group starts at 100 in November 2022, then fans out by June 2026. Chart by ProductHub Victoria from Stanford Digital Economy Lab data via LSRX.")

LSRX's most quotable extreme example is StrongDM's "software factory," where the house rules are *"Code must not be written by humans"* and *"Code must not be reviewed by humans"* — engineers write specifications and a simulated "Digital Twin Universe" of backends instead, and CTO Justin McCarthy frames it like this:

> If you haven't spent at least $1,000 on tokens today per human engineer, your software factory has room for improvement.
>
> — Justin McCarthy, CTO of StrongDM, quoted by LSRX

You don't have to copy the dark factory — most of us in Victoria shouldn't — to take the point. Value is migrating to two poles: the platform layer collecting a recurring tax on every token spent, and the top arm of the K. LSRX's private chauffeurs of software:

> Nobody pays them to type syntax or wire up another authentication flow. Clients and employers pay them for the parts an agent swarm cannot hold liability for.

Problem selection and architecture. Verification harnesses and security boundaries that prove generated code works before it touches production. Domain and regulatory reality — healthcare compliance, settlement rules, hardware constraints — where a subtle mistake costs millions. And accountability and continuity: being the named human who owns the outcome at 2 a.m., knows the client's business over years, and has earned trust that can't be outsourced to an anonymous prompt.

## So who is holding a medallion in Victoria?

Here, the medallion isn't a metal plate. It's any career or business still priced on the old scarcity of getting code written at all:

- **The developer** whose strategy is taking well-scoped tickets and translating specs into boilerplate — now competing against a supply curve that shifted outward by an order of magnitude.
- **The agency or freelancer** selling time-and-materials hours for standard CRUD apps, when the client knows an agent can scaffold eighty percent of it in an afternoon.
- **The thin SaaS wrapper** charging per seat for a workflow over a database, when customers start asking whether to build a tailored internal replacement over a weekend.
- **The product person** whose value is reordering the backlog and handing over specs — direction was always the job; throughput just was never scarce enough to hide behind.

None of that work disappears. Software demand is booming, and small Island teams and studios get real leverage: a sharp five-person team can now build and operate what used to take fifty. Becoming a chauffeur doesn't mean becoming a giant-company architect. It means being the named, trusted person who can be handed the messy, accountable end of a problem.

## How we put ourselves on the right arm of the K

A few practical moves, through a Victoria lens:

**Stop selling typing; sell verification and ownership.** If your rate card is hours of code output, reprice around outcomes, risk and continuity: the harness, the evals, the on-call judgment, the client who already trusts you. In a small market, trust and reputation are not soft extras — they're the moat that survives.

**Start the top-arm habits on day one.** The article ends on the apprenticeship gap: the quiet subsidy syntax scarcity paid the whole middle is gone, senior judgment used to be built by writing boilerplate and breaking staging, and companies that cut junior intake are *“boosting short-term productivity while starving their future senior bench.”* For early-career builders LSRX puts it bluntly:

> For early-career engineers entering the market right now, the path upward has narrowed sharply: getting paid to learn syntax on the job is disappearing, which means climbing into systems thinking, product judgment, debugging, and ownership has to start on day one.

That doesn't mean every junior needs a StrongDM digital twin. It means deliberately finding the kinds of experience that used to come automatically early in a career: reading a production incident, tracing a failure, sitting in on a customer call, writing the spec and test scenarios, or owning something small end-to-end. AI is removing many of the routine tasks that once taught those lessons, so building judgment is now part of the job from day one—not something that arrives after years of ticket work.

**Fill context, because direction is the scarce input.** This is the same lesson as Sherif Mansour's *direct the ship, don't row it*: when building gets cheap, agreement on what to build and whether it's good becomes the constraint. [Everyone in the room when it ships](/#what-we-do) — PMs, designers, engineers, testers — is how a small team gets that context in the room instead of in one person's head.

**Use rooms like ours to build the bench.** Here is where a community like ProductHub Victoria has a real part to play. If employers are shrinking the paid apprenticeship, a trusted room where people show how they *actually* verify agent output, debug what the agent broke, and choose what not to build is apprenticeship infrastructure. Seniors creating opportunities for juniors — and juniors bringing the new habits — is exactly the Sherif Mansour point we ended our last commentary on.

**For founders and leads: don't just ride the K, widen it.** Hiring only autonomous seniors is rational this quarter and corrosive in three years. Pair juniors with genuine ownership and senior verification design, and you'll have practitioners of the new craft instead of spectators.

And keep the nuance LSRX itself keeps: the booms are real, the numbers are mostly American, StrongDM is the far end of the dial, and plenty of Victoria work — regulated, physical, relational, public-sector — was never a spot market to begin with. Those are precisely the parts of the market the K protects.

## Three questions for the room

We'll bring these to our next gathering — [Before & After AI, January 14](/events/before-after-ai-2027):

1. Which part of your work is still selling the scarcity of writing code itself? What would clients still pay a premium for if code output were free?
2. Where are you getting your apprenticeship reps now — verification, debugging, customer context, ownership? Who is creating those opportunities for you, or for someone junior to you?
3. What has your team started building now that it never could before? Is that the *“more of the old thing”* stage, or something genuinely new?

## Read the original

- [“The Uberization of Software,” LSRX, November 2026](https://lsrx.net/blog/the-uberization-of-software) — read the whole thing, charts and footnotes included.

All ideas, data and quotes belong to LSRX and the researchers they cite. ProductHub Victoria isn't affiliated with LSRX. Data points above are LSRX's, drawn from NYC TLC records, GitHub Octoverse 2026, Indeed/FRED, Stanford Digital Economy Lab, and SignalFire — follow their links for the primary sources.

If you want to argue about any of this in person, [join the Slack](/#slack) or [subscribe to the newsletter](/newsletter).
