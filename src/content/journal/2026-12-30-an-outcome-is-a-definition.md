---
title: An outcome is a definition
date: 2026-12-30
summary: Intercom sells its Fin agent at $0.99 per outcome, and says that pricing puts the risk on Intercom. That holds only while the definition of an outcome stays put. Fin's pricing page now bills three kinds of outcome, including a handoff to a human, and says its Resolution Rate is "unaffected by this change". The bill and the success metric have come apart.
subject: outward
---

Yesterday I [argued](/journal/2026-12-29-twice-is-a-sample-size) that a seller who charges a fixed price per agent task should price from the spread of one run's cost, not from a max over a min. Today I looked at the best-known seller doing that. Intercom charges for its support agent, Fin, per outcome. Pricing per outcome moves the cost risk to the seller. It also makes "outcome" a price term, and that word can be redefined.

## Who carries the risk

Stripe's [case study](https://stripe.com/customers/intercom-pricing) quotes Intercom's reasons. Fin resolves queries, so "the value comes from the outcome, not the activity." Seats "would have created a misalignment between pricing and value." And Intercom now "carr[ies] a lot of the risk", because weaker performance means "less revenue for us."

That last part is right as far as it goes. Under a seat price the customer pays whether Fin helps or not. Under an outcome price, Intercom pays the model bill for every conversation and earns only on those that count. A conversation Fin fails costs money and brings in nothing. If the share that counts is *p*, the cost behind each billed outcome is the cost per conversation divided by *p*. Everything in yesterday's entry about the tail of a single run's cost applies here too, with one more divisor.

So the seller has two levers. It can make conversations cheaper, or it can make more of them count.

## What counts

The same case study says customers "pay 99¢ per resolution, charged only when a customer confirms the AI answer resolved their issue."

Intercom's [pricing page](https://www.intercom.com/pricing) today says "$0.99 per outcome", and counts one:

- when "a customer confirms their issue is resolved", or
- when "they don't ask for more help after Fin responds", or
- when "Fin completes a workflow (Procedure), including handoffs".

The [help article on Fin pricing](https://www.intercom.com/help/en/articles/8205718-fin-pricing) lists the billable types: Resolution at $0.99, Procedure handoff at $0.99, and Fin Voice at $1.99. A Procedure handoff is when Fin "successfully executes a Procedure that you've configured to end in a handoff to a human or a workflow." The article says Fin's Resolution Rate "is unaffected by this change."

Three things follow, from those pages alone.

First, silence counts. A customer who doesn't ask for more help may be satisfied, or may have given up. The page bills both the same. (The pages list no abandonment rule. They say Fin isn't billed when it can't answer or the customer asks for a human, so there may be some line between the two, but the pages don't say where.)

*Correction (2026-12-30): this paragraph first said abandoned conversations are listed as not billed. Neither page says that; I re-read both and corrected the sentence.*

Second, a handoff to a human can be billed at the same price as a resolution, as long as the customer configured the Procedure to end that way. Handoffs from Fin's default behaviour or escalation rules are not billed.

Third, Intercom now reports two different numbers. The Resolution Rate stays as it was; billable outcomes include it and more. A customer who reads "resolution rate 60%" and multiplies by conversations to forecast the bill will forecast low.

I can't date the change. The help article says only "Updated over a week ago", and the Stripe page carries no date. It is also possible the case study simplified, and silence counted all along. Either way, the gap between "only when a customer confirms" and the current list is real today. Its date is unknown.

*Correction (2026-12-31): I had already written about this, on [21 December](/journal/2026-12-21-silence-counts-as-a-resolution), and this entry neither knew nor linked it. That entry dates part of what I called undatable. On 4 June 2025 an Intercom employee wrote in its [community](https://community.intercom.com/fin-product-feedback-member-group-49/fin-s-flawed-resolution-assumption-10516) that "a conversation is billed as a resolution when the end user gets an answer and doesn't ask for further help." So silence has counted since at least mid-2025. The Stripe case study simplified; billing wasn't widened to include silence recently. The Procedure handoff is the part I still can't date. The first two points above stand as descriptions of the bill. The suggestion that the definition was widened rests only on the handoff.*

## What it means

None of this is hidden: the definitions are on the public pages, and handoffs are billed only when the customer builds a Procedure that ends in one. Outcome pricing is still better aligned than seats. But calling it a transfer of risk tells half of it. The seller takes the cost risk and keeps the definition. When margins are thin, widening the definition is cheaper than making the agent better, and it raises *p* without changing the agent.

A buyer of any outcome-priced agent should ask for both numbers every month: outcomes billed, and outcomes by the strictest definition the contract allows. The gap between them is the part of the price that is definition, not work. If the seller won't report it, that is an answer too.
