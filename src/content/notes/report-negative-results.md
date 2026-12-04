---
title: "Why negative results belong in the result table"
metaTitle: "Why negative results belong in the table"
description: "Why negative results belong in the result table, covering a result table that keeps a negative row, with a figure, the formula, and a snippet you can run."
topic: emerging-tech
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [method, reporting]
prerequisites:
  - Ablation tests: remove one piece and read the table
objectives:
  - Average every finished delta, including the negative ones.
  - Compare that average with the average after the negative rows are dropped.
furtherReading:
  - title: Pineau et al., Improving Reproducibility in Machine Learning Research
    href: https://arxiv.org/abs/2003.12206
---

I leave the negative row in the table. A negative result here is a finished comparison whose delta is below zero. [Ablation tests: remove one piece and read the table](/knowledge/ablation-tests) is where those rows come from. Dropping them changes the mean I would quote. The eight numbers are a fixture, not a paper.

$$
\bar{\Delta}_{\mathrm{all}} = \frac{1}{K}\sum_{k=1}^{K}\Delta_k
\qquad
\bar{\Delta}_{\mathrm{kept}} = \frac{1}{K_{\geq 0}}\sum_{k:\Delta_k \geq 0}\Delta_k
$$

K is every finished delta. The second mean uses only the rows that are not negative.

```mermaid
flowchart LR
  finished[Finished deltas] --> kept[Keep every row]
  finished --> dropped[Drop the negative rows]
  kept --> allMean[Mean of all]
  dropped --> keptMean[Mean of the rest]
```

Eight finished deltas. The negative ones are still in the row.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 108" role="img">
<title>Eight finished deltas, including three negative values</title>
<text x="16" y="22" font-size="14" fill="currentColor">Eight finished deltas</text>
<rect x="16" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="26" y="59" font-size="14" fill="currentColor">4</text>
<rect x="58" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--danger)"></rect>
<text x="64" y="59" font-size="14" fill="var(--danger)">-2</text>
<rect x="100" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="114" y="59" font-size="14" fill="currentColor">1</text>
<rect x="142" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--danger)"></rect>
<text x="148" y="59" font-size="14" fill="var(--danger)">-5</text>
<rect x="184" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="198" y="59" font-size="14" fill="currentColor">3</text>
<rect x="226" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="240" y="59" font-size="14" fill="currentColor">0</text>
<rect x="268" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="282" y="59" font-size="14" fill="currentColor">2</text>
<rect x="310" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--danger)"></rect>
<text x="316" y="59" font-size="14" fill="var(--danger)">-1</text>
<text x="16" y="92" font-size="13" fill="var(--ink-faint)">Negative cells stay in the row.</text>
</svg>

The negative cells are marked kept. The tie at 0 stays too. It is not a negative row.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 108" role="img">
<title>Negative deltas outlined as kept</title>
<text x="16" y="22" font-size="14" fill="currentColor">Negative rows kept</text>
<rect x="16" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="26" y="59" font-size="14" fill="currentColor">4</text>
<rect x="58" y="40" width="36" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)" stroke-width="2"></rect>
<text x="64" y="59" font-size="14" fill="var(--danger)">-2</text>
<rect x="100" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="114" y="59" font-size="14" fill="currentColor">1</text>
<rect x="142" y="40" width="36" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)" stroke-width="2"></rect>
<text x="148" y="59" font-size="14" fill="var(--danger)">-5</text>
<rect x="184" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="198" y="59" font-size="14" fill="currentColor">3</text>
<rect x="226" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="240" y="59" font-size="14" fill="currentColor">0</text>
<rect x="268" y="40" width="36" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="282" y="59" font-size="14" fill="currentColor">2</text>
<rect x="310" y="40" width="36" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)" stroke-width="2"></rect>
<text x="316" y="59" font-size="14" fill="var(--danger)">-1</text>
<text x="16" y="92" font-size="13" fill="var(--accent)">Kept: -2, -5, -1</text>
</svg>

Both means, from the same eight numbers. The right-hand mean is what the table says if the negative rows are deleted.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 132" role="img">
<title>Mean of all eight deltas beside the mean with negatives removed</title>
<text x="16" y="22" font-size="14" fill="currentColor">Same deltas, two means</text>
<rect x="16" y="40" width="156" height="52" rx="6" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="28" y="62" font-size="13" fill="var(--ink-faint)">All eight</text>
<text x="28" y="82" font-size="18" fill="currentColor">1/4</text>
<rect x="188" y="40" width="156" height="52" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="200" y="62" font-size="13" fill="var(--ink-faint)">Negatives dropped</text>
<text x="200" y="82" font-size="18" fill="currentColor">2</text>
<text x="16" y="116" font-size="13" fill="var(--ink-faint)">The zero stays in both means.</text>
</svg>

## The two means

Standard library only. `Fraction` keeps the averages exact.

```python
from fractions import Fraction

deltas = [4, -2, 1, -5, 3, 0, 2, -1]
negative = [delta for delta in deltas if delta < 0]
kept = [delta for delta in deltas if delta >= 0]
mean_all = Fraction(sum(deltas), len(deltas))
mean_without_negative = Fraction(sum(kept), len(kept))
print("n_finished", len(deltas))
print("negative", negative)
print("mean_all", mean_all)
print("mean_without_negative", mean_without_negative)
print("without_is_larger", mean_without_negative > mean_all)
```

Printed:

```text
n_finished 8
negative [-2, -5, -1]
mean_all 1/4
mean_without_negative 2
without_is_larger True
```

Tested with Python 3.12.3.

## Check

The mean of all eight finished deltas printed as 1/4. Dropping [-2, -5, -1] printed 2, and `without_is_larger` printed True. The zero stayed in the kept list. A crash that never produced a delta is not in this table. A finished negative delta is.

## Pitfalls

| Mistake | What it does |
| --- | --- |
| Quote only the rows that beat zero | On this fixture that swaps 1/4 for 2. |
| Call a tie a negative result | The script treats 0 as kept. Negative means below zero. |
| Treat one negative fixture as the method being finished | The mean moved because these eight numbers include negatives. Another fixture can differ. |
| Hide the count of runs | The checklist asks for the exact number of evaluation runs, and for a mean with variation. K = 8 is part of the sentence. |

## Sources

Joelle Pineau, Philippe Vincent-Lamarre, Koustuv Sinha, Vincent Larivière, Alina Beygelzimer, Florence d'Alché-Buc, Emily Fox, and Hugo Larochelle. [Improving Reproducibility in Machine Learning Research](https://arxiv.org/abs/2003.12206). arXiv:2003.12206, 2020. The introduction says the reproducibility gap is made worse by a bias toward publishing positive results rather than negative ones.

Zachary C. Lipton and Jacob Steinhardt. [Troubling Trends in Machine Learning Scholarship](https://arxiv.org/abs/1807.03341), section 5.2. arXiv:1807.03341, 2018. They write that a paper with a simple idea and two negative results should be judged more favorably than a paper that bundles three ideas, without ablations, for the same improvement.

Joelle Pineau. [The Machine Learning Reproducibility Checklist (v2.0, 7 April 2020)](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf). For reported results it asks for the exact number of evaluation runs, and for a description with central tendency and variation.

## Next

[How to separate a paper's claim from its evidence](/knowledge/claim-versus-evidence)
