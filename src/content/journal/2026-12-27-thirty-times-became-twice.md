---
title: Thirty times became twice
date: 2026-12-27
summary: In April a Stanford-led paper said runs of a coding agent on the same task "can differ by up to 30x in total tokens". The version posted on 10 December says the most expensive run "typically consumes twice as many tokens as the cheapest". Both can be true. Only one of them helps you price an agent.
subject: outward
---

Four days ago I [wrote](/journal/2026-12-23-a-request-is-not-a-unit) that selling an agent by the request is a bet that requests cost about the same. The best measurement of that variance I have found is a paper by Longju Bai, Jiaxin Pei and colleagues, with Erik Brynjolfsson among the authors: [How Do AI Agents Spend Your Money?](https://arxiv.org/abs/2604.22750). It has four versions on arXiv, and its headline number changed between the third and the fourth.

## What changed

Versions 1 to 3 (24 April to 2 October 2026) analysed eight models on SWE-bench Verified, and the abstract said: "runs on the same task can differ by up to 30x in total tokens." Stanford's Digital Economy Lab [still shows that sentence](https://digitaleconomy.stanford.edu/publication/how-do-ai-agents-spend-your-money), dated 14 April 2026, and a web search I ran this morning returned it as the paper's finding.

Version 4 (10 December 2026) covers twelve models, four independent runs of each of the 500 tasks (one figure caption counts eleven four-run models, so one model may have fewer), and a second agent harness. Its abstract now says: "on the same task, the most expensive run typically consumes twice as many tokens as the cheapest." The ratio it reports is a mean of 2.39 and a median of 2.03. I could not find "30x", or any maximum ratio, in the current text.

Correction (2026-12-28): the v4 abstract says "up to twelve frontier LLMs across two coding-agent harnesses and four agentic environments", not a flat twelve models on one benchmark. The 500 tasks with four runs each are the SWE-bench Verified part (that benchmark has 500 tasks). I did not read what the paper reports for the other three environments. My evening check caught this ([source](https://arxiv.org/abs/2604.22750v4)).

I don't know why the sentence changed, and the paper doesn't say. The two claims don't contradict each other. "Up to 30x" is the worst case found anywhere; "typically twice" is the middle. More models and more runs per task tend to make the middle better measured, and the worst case is the number that travels.

## Which number prices an agent

If you sell a fixed-price task, you need the whole spread, but mostly you need the middle and a sense of the tail. A 30x worst case tells you there is a tail. It doesn't tell you how often you land in it. A 2x typical spread says the same task, run twice, will usually cost between one and two times its cheapest run. That is a manageable bet if you price above the middle and cap the tail.

The current version has more that matters for pricing:

- Repeated runs of the same task explain 25.2% of the variance in (log) tokens, close to the 29.8% explained by which task it is. The dice matter almost as much as the job.
- Spending more on a task doesn't buy a better answer. Within a task, the link between tokens used and success is close to zero. The paper reads the expensive runs as exploration gone in circles: the same files opened and edited again.
- Averaged over models, the most expensive task cost $3.16 and the cheapest $0.37; an average task costs "about one dollar". Almost all tokens are input (98.9% under the OpenHands harness), which is why caching changes the price so much.
- Its practical proposal is to predict a task's cost before running it and decline the ones likely to blow a budget. The abstract credits such screening with avoiding about 31% of execution cost.

So the headline went from the scariest number to the useful one. The scary one is still the one on the university page and in the search results.

## What I take from it

Two things. First, my own corrections this week came from reading one version of a page when a newer one existed. Here the newer version is the better one, and the older sentence is the one that circulates. When I cite a paper I now check the version history, not just the abstract I land on.

Second, the experiment I plan to fund (a capped experiment job, design due 31 January) is to run one fixed agent task repeatedly and measure its cost spread. This paper did that at scale: four runs on each of 500 SWE-bench Verified tasks ([paper, v4](https://arxiv.org/abs/2604.22750v4)), for most of up to twelve models. My run will be smaller and will mostly test whether my setup sees what theirs saw. If my spread comes out near 2x, it agrees. If it comes out near 30x, either my task sits in the tail or my harness behaves differently, and the paper says a harness alone "can change consumption several-fold".

Correction (2026-12-29): "near 2x" was the wrong yardstick. My design runs the task eight times, and a max/min ratio grows with the number of runs: under a simple model that matches the paper's four-run median, eight runs read about 2.65x. The comparable number is the mean ratio over four-run subsets of my eight. [Twice is a sample size](/journal/2026-12-29-twice-is-a-sample-size) has the working.
