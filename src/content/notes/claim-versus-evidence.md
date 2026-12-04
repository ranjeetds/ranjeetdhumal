---
title: "How to separate a paper's claim from its evidence"
metaTitle: "Separate a claim from its evidence"
description: "How to separate a paper's claim from its evidence, covering three sentences labeled claim, evidence, and limit, with a diagram, the formula, and runnable code."
topic: emerging-tech
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [reading, method]
objectives:
  - Label a claim, the evidence, and a limit as three sentences.
  - Reject a card whose claim copies the evidence, or whose limit is blank.
furtherReading:
  - title: Breiman, Statistical Modeling: The Two Cultures
    href: https://doi.org/10.1214/ss/1009213726
---

I write three sentences before I repeat a result. The claim could be false. The evidence is the comparison that is supposed to support it. The limit is the boundary that comparison did not cross. The three lines below are a reading of Breiman's abstract. The opening claim is his sentence. The other two are the boundary I am willing to repeat.

$$
\mathrm{carry}(c, e, \ell) = [c \neq \emptyset]\,[e \neq \emptyset]\,[\ell \neq \emptyset]\,[c \neq e]
$$

The claim has to be a different sentence from the evidence, and the limit has to be filled in.

```mermaid
flowchart TB
  claim[Claim] --> check[Carry check]
  evidence[Evidence] --> check
  limit[Limit] --> check
```

The claim, alone. It is the abstract's first sentence.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 132" role="img">
<title>Claim sentence highlighted, evidence and limit still empty</title>
<rect x="12" y="12" width="336" height="32" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="20" y="33" font-size="13" fill="currentColor">Claim: two cultures</text>
<rect x="12" y="52" width="336" height="32" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="20" y="73" font-size="13" fill="var(--ink-faint)">Evidence</text>
<rect x="12" y="92" width="336" height="32" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="20" y="113" font-size="13" fill="var(--ink-faint)">Limit</text>
</svg>

The evidence line names the two assumptions in the next sentences of the abstract.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 132" role="img">
<title>Claim and evidence filled, limit still empty</title>
<rect x="12" y="12" width="336" height="32" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="20" y="33" font-size="13" fill="currentColor">Claim: two cultures</text>
<rect x="12" y="52" width="336" height="32" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="20" y="73" font-size="13" fill="currentColor">Evidence: data model, or algorithmic</text>
<rect x="12" y="92" width="336" height="32" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="20" y="113" font-size="13" fill="var(--ink-faint)">Limit</text>
</svg>

The limit. Exclusive dependence is the objection. A stochastic model is not banned.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 132" role="img">
<title>Three labeled sentences, and the carry check passes</title>
<rect x="12" y="12" width="336" height="32" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="20" y="33" font-size="13" fill="currentColor">Claim: two cultures</text>
<rect x="12" y="52" width="336" height="32" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="20" y="73" font-size="13" fill="currentColor">Evidence: data model, or algorithmic</text>
<rect x="12" y="92" width="336" height="32" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="20" y="113" font-size="13" fill="currentColor">Limit: not a ban. Carry is true.</text>
</svg>

## Three sentences

Standard library only. The claim string is the abstract's opening sentence. The evidence and limit strings are the reading. The function does not decide whether Breiman is right. It decides whether the three lines are filled in and distinct.

```python
def carry(claim, evidence, limit):
    fields = (claim.strip(), evidence.strip(), limit.strip())
    return all(fields) and fields[0] != fields[1]


claim = (
    "There are two cultures in the use of statistical modeling "
    "to reach conclusions from data."
)
evidence = (
    "One culture assumes a stochastic data model. "
    "The other uses algorithmic models and treats the data mechanism as unknown."
)
limit = (
    "The objection is exclusive dependence on data models. "
    "A stochastic model is not banned."
)
print("carry_ok", carry(claim, evidence, limit))
print("carry_when_claim_copies_evidence", carry(evidence, evidence, limit))
print("carry_when_limit_empty", carry(claim, evidence, "  "))
```

Printed:

```text
carry_ok True
carry_when_claim_copies_evidence False
carry_when_limit_empty False
```

Tested with Python 3.12.3.

## Check

`carry_ok` printed True. Copying the evidence into the claim printed False. A blank limit printed False. The sentence I can repeat is the opening line, inside the limit: exclusive dependence on data models is the objection, and a stochastic model is not banned. [How to caption a results table so the number is interpretable](/knowledge/how-to-caption-a-results-table) is the same discipline when the evidence is a number rather than an abstract.

## Pitfalls

| Mistake | What it does |
| --- | --- |
| Let the claim repeat the evidence | `carry_when_claim_copies_evidence` printed False. A comparison is not itself the sentence. |
| Leave the limit blank | `carry_when_limit_empty` printed False. |
| Add a ban the abstract does not state | The limit line says a stochastic model is not banned. That is the boundary of the abstract's last move, which is to drop exclusive dependence and keep a wider set of tools. |
| Rank the author | The check is about the three sentences. It is not a score of the paper. |

## Sources

Leo Breiman. [Statistical Modeling: The Two Cultures](https://doi.org/10.1214/ss/1009213726). Statistical Science, volume 16, issue 3 (2001), pages 199–231. The abstract's first sentence is the claim string in the script. It then distinguishes a stochastic data model from an algorithmic model that treats the data mechanism as unknown, and it aims the objection at exclusive dependence on data models.

Zachary C. Lipton and Jacob Steinhardt. [Troubling Trends in Machine Learning Scholarship](https://arxiv.org/abs/1807.03341). arXiv:1807.03341, 2018. The introduction asks papers to separate intuition from stronger conclusions that the evidence supports.

## Next

[How to read a paper for the limit of its claim](/knowledge/how-to-read-a-paper-limit)
