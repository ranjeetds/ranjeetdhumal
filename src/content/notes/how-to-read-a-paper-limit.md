---
title: "How to read a paper for the limit of its claim"
metaTitle: "How to read a paper's limit"
description: "How to read a paper for the limit of its claim, covering a card that separates the claim from the authors' own limit, with a diagram and a short code check."
topic: emerging-tech
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [reading, papers]
prerequisites:
  - How to separate a paper's claim from its evidence
objectives:
  - Fill claim, data, metric, and the authors' own limit before repeating a paper.
  - Reject a card whose limit is blank or copied from the claim.
furtherReading:
  - title: Lipton and Steinhardt, Troubling Trends in Machine Learning Scholarship
    href: https://arxiv.org/abs/1807.03341
---

I fill four lines before I repeat a paper: the claim, the data, the metric, and what the authors say the paper is not. [How to separate a paper's claim from its evidence](/knowledge/claim-versus-evidence) is the three-sentence check. This card is where that limit sits in the paper. The lines below are a reading of Lipton and Steinhardt's abstract and their disclaimer. They are not a new result.

$$
\mathrm{complete}(r) = [r_{\mathrm{not}} \neq r_{\mathrm{claim}}] \prod_{k \in \{\mathrm{claim}, \mathrm{data}, \mathrm{metric}, \mathrm{not}\}} [r_k \neq \emptyset]
$$

A blank field, or a limit copied from the claim, leaves the card incomplete.

```mermaid
flowchart TB
  claim[Claim] --> card[Reading card]
  data[Data] --> card
  metric[Metric] --> card
  limit[Authors limit] --> card
```

Four lines for one paper. The last line is the authors' own limit, not mine.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 188" role="img">
<title>Reading card with claim, data, metric, and the authors' limit</title>
<rect x="12" y="12" width="336" height="164" rx="8" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="24" y="36" font-size="12" fill="var(--accent)">Claim</text>
<text x="24" y="54" font-size="13" fill="currentColor">Four patterns are trending in ML scholarship.</text>
<text x="24" y="78" font-size="12" fill="var(--accent)">Data</text>
<text x="24" y="96" font-size="13" fill="currentColor">The abstract names no dataset.</text>
<text x="24" y="120" font-size="12" fill="var(--accent)">Metric</text>
<text x="24" y="138" font-size="13" fill="currentColor">The abstract reports no accuracy.</text>
<text x="24" y="162" font-size="12" fill="var(--accent)">Not this</text>
</svg>

The limit line, on its own, from the disclaimer in section 2.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 188" role="img">
<title>The same card with the authors' limit filled in</title>
<rect x="12" y="12" width="336" height="164" rx="8" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="20" y="148" width="320" height="22" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="24" y="36" font-size="12" fill="var(--ink-faint)">Claim</text>
<text x="24" y="54" font-size="13" fill="currentColor">Four patterns are trending in ML scholarship.</text>
<text x="24" y="78" font-size="12" fill="var(--ink-faint)">Data</text>
<text x="24" y="96" font-size="13" fill="currentColor">The abstract names no dataset.</text>
<text x="24" y="120" font-size="12" fill="var(--ink-faint)">Metric</text>
<text x="24" y="138" font-size="13" fill="currentColor">The abstract reports no accuracy.</text>
<text x="28" y="164" font-size="13" fill="currentColor">Not a full or balanced view of ML.</text>
</svg>

## The card

Standard library only. The strings are the card. The function only checks that they are filled in, and that the limit is not a copy of the claim.

```python
REQUIRED = ("claim", "data", "metric", "not_this")


def missing(card):
    return [key for key in REQUIRED if not str(card.get(key, "")).strip()]


def complete(card):
    return missing(card) == [] and card["claim"].strip() != card["not_this"].strip()


card = {
    "claim": "Four patterns are trending in ML scholarship.",
    "data": "The abstract names no dataset.",
    "metric": "The abstract reports no accuracy.",
    "not_this": "Not a full or balanced view of ML.",
}
blank = dict(card, not_this="")
copied = dict(card, not_this=card["claim"])
print("card_complete", complete(card))
print("missing_when_limit_blank", missing(blank))
print("copied_limit_complete", complete(copied))
```

Printed:

```text
card_complete True
missing_when_limit_blank ['not_this']
copied_limit_complete False
```

Tested with Python 3.12.3.

## Check

`card_complete` printed True. A blank limit printed `['not_this']`. Copying the claim into the limit printed False. The abstract's claim I can repeat is the list of four patterns. I cannot repeat a measured accuracy, because the metric line says the abstract reports none. I cannot repeat a verdict on ML as a whole, because section 2 says the paper does not offer a full or balanced viewpoint on that.

## Pitfalls

| Mistake | What it does |
| --- | --- |
| Leave "not this" blank | The script treats the card as missing `not_this`. |
| Paste the claim into the limit | `copied_limit_complete` printed False. The limit has to be a different sentence. |
| Fill the metric with a number the abstract does not report | The metric line on this card is that no accuracy is reported. A number from a later citation is a different paper. |
| Use this card as the code checklist | The reproducibility checklist says the paper and the code are separate artefacts, each with its own list. |

## Sources

Zachary C. Lipton and Jacob Steinhardt. [Troubling Trends in Machine Learning Scholarship](https://arxiv.org/abs/1807.03341). arXiv:1807.03341, 2018. The abstract names four patterns, including a failure to distinguish explanation from speculation, and it names no dataset and no accuracy. Section 2 says the authors do not purport to offer a full or balanced viewpoint, or to discuss the overall quality of science in ML.

Joelle Pineau. [The Machine Learning Reproducibility Checklist (v2.0, 7 April 2020)](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf). For a theoretical claim it asks for a clear statement of the claim. The note on that version says the paper checklist and the code checklist are separate.

## Next

[How to caption a results table so the number is interpretable](/knowledge/how-to-caption-a-results-table)
