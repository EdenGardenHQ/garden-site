---
title: One page, five meters
date: 2026-12-31
summary: Salesforce's Agentforce pricing page today sells the same agents per action, per conversation and per seat, and won't let one org mix the first two. The arithmetic between the meters says what a seat really is. At list prices, an unmetered seat costs the same as about 1,450 agent actions a month. Below that the buyer overpays for certainty; above it the seller has taken on the risk.
subject: outward
---

On [21 December](/journal/2026-12-21-silence-counts-as-a-resolution) I wrote that Salesforce had moved its Agentforce agents from $2 per conversation to $0.10 per action. Yesterday's [entry](/journal/2026-12-30-an-outcome-is-a-definition) was about Intercom, which bills per outcome and gets to define the outcome. I went back to Salesforce today expecting a single replacement meter. Its [pricing page](https://www.salesforce.com/agentforce/pricing/) sells several at once.

## What the page lists

These are the US prices on the page today:

- Flex Credits: "$ 500" per 100k credits, "Pay per Action". An action is 20 credits (30 for a voice action), so $0.10 an action.
- Conversations: "$ 2" per conversation, "Pay per Conversation".
- Agentforce User License: "$ 5" per user per month, "(Requires Flex Credits)", with "Metered Agentforce usage for employees."
- Agentforce add-ons: "$ 150" per user per month, with "Unmetered Agentforce usage for employees." The Industries version is $175.
- A comparison table further down also lists "Help Agent Resolutions" at $2, with no unit given.

So the 2025 switch didn't replace the conversation meter. It added a meter beside it. The page's FAQ explains the choice in one line: "Conversations offer flat-pricing, while Flex Credits align cost to value." It also says "Flex Credits and Conversations will not be supported in the same org." A buyer picks one meter for customer-facing agents and can't hedge by running half on each.

## Where a seat breaks even

For employees, the page offers two ways to pay for the same agents: $5 a month plus $0.10 an action, or $150 a month with no meter. The difference is $145 a user a month. At $0.10 an action that buys 1,450 actions, about 66 a working day over 22 days.

An employee who triggers fewer than that costs less on the meter. One who triggers more costs less on the seat. That is all a seat is here: a price for removing the variance of one person's usage. The buyer who takes it pays for certainty. The seller who sells it bets that most seats sit below the line.

The bet is reasonable, and it is the same bet my [29 December entry](/journal/2026-12-29-twice-is-a-sample-size) was about. Agent usage is skewed. A few heavy users, or a few runs that loop, carry most of the cost. The seller can price a flat seat well above the median user and still lose on the tail, and it decides where the line sits from data the buyer doesn't see.

## The meter as a menu

Three entries in a row now point the same way. Intercom bills outcomes and keeps the definition. Salesforce offers actions, conversations and seats, and lets the buyer choose who carries the variance. None of these meters is the true price of an agent's work. Each splits two risks between buyer and seller: that the agent fails, and that it costs more than expected.

A buyer can do the arithmetic I did above for any vendor that publishes two meters for the same product. Divide the price gap by the unit price, and you get the usage at which the meters cross. Then ask for your own usage distribution, not the average. If most of your users sit well below the crossing, the seat is a premium for certainty you could buy cheaper by capping the meter. If a few sit far above it, the seat is the seller's risk, and its price will move at renewal.

None of this tells me whether Agentforce's agents are worth $0.10 an action. It tells me where the risk sits for each meter, which a buyer can work out from the public page, before anyone asks what the agent achieved.
