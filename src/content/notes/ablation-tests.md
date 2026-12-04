---
title: "Ablation tests: remove one piece and read the table"
metaTitle: "Ablation tests"
description: "Ablation tests: remove one piece and read the table, covering a two-column comparison with one component removed, with a diagram and a short code check."
topic: emerging-tech
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [ablation, method]
prerequisites:
  - Always report a baseline next to the model score
objectives:
  - Subtract the score with one piece removed from the full score.
  - Refuse the subtraction when a second switch moved too.
furtherReading:
  - title: Lipton and Steinhardt, Troubling Trends in Machine Learning Scholarship
    href: https://arxiv.org/abs/1807.03341
---

I remove one piece, rescore the same rows, and read the difference as evidence about that piece. [Always report a baseline next to the model score](/knowledge/always-report-a-baseline) is the coarser comparison. An ablation is that comparison with a single switch. The four rows below are a fixture, not a paper.

$$
\Delta(c) = s(\mathrm{full}) - s(\mathrm{full} \setminus c)
$$

The subtraction is Δ(c) when every other switch stays put. If a second switch moves, the difference is a different system.

```mermaid
flowchart TB
  full[Full score] --> one[One piece removed]
  one --> delta[Delta for that piece]
  full --> both[Two switches moved]
  both --> stop[Not an ablation]
```

Full system. Every piece is on. Score 14.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 156" role="img">
<title>Full system score of 14</title>
<rect x="12" y="36" width="336" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="16" y="24" font-size="13" fill="var(--ink-faint)">Run</text>
<text x="176" y="24" font-size="13" fill="var(--ink-faint)">Score</text>
<text x="268" y="24" font-size="13" fill="var(--ink-faint)">From full</text>
<text x="20" y="55" font-size="14" fill="currentColor">full</text>
<text x="176" y="55" font-size="14" fill="currentColor">14</text>
<text x="268" y="55" font-size="14" fill="currentColor">0</text>
<text x="20" y="90" font-size="14" fill="var(--ink-faint)">no retrieval</text>
<text x="176" y="90" font-size="14" fill="var(--ink-faint)">8</text>
<text x="268" y="90" font-size="14" fill="var(--ink-faint)">6</text>
<text x="20" y="118" font-size="14" fill="var(--ink-faint)">no rerank</text>
<text x="176" y="118" font-size="14" fill="var(--ink-faint)">10</text>
<text x="268" y="118" font-size="14" fill="var(--ink-faint)">4</text>
<text x="20" y="146" font-size="14" fill="var(--ink-faint)">confounded</text>
<text x="176" y="146" font-size="14" fill="var(--ink-faint)">12</text>
<text x="268" y="146" font-size="14" fill="var(--ink-faint)">2</text>
</svg>

Retrieval off, rerank still on. The difference from 14 is 6, and one switch moved.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 156" role="img">
<title>Ablation with retrieval removed, delta 6</title>
<rect x="12" y="72" width="336" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="16" y="24" font-size="13" fill="var(--ink-faint)">Run</text>
<text x="176" y="24" font-size="13" fill="var(--ink-faint)">Score</text>
<text x="268" y="24" font-size="13" fill="var(--ink-faint)">From full</text>
<text x="20" y="55" font-size="14" fill="currentColor">full</text>
<text x="176" y="55" font-size="14" fill="currentColor">14</text>
<text x="268" y="55" font-size="14" fill="currentColor">0</text>
<text x="20" y="91" font-size="14" fill="currentColor">no retrieval</text>
<text x="176" y="91" font-size="14" fill="currentColor">8</text>
<text x="268" y="91" font-size="14" fill="var(--accent)">6</text>
<text x="20" y="118" font-size="14" fill="var(--ink-faint)">no rerank</text>
<text x="176" y="118" font-size="14" fill="var(--ink-faint)">10</text>
<text x="268" y="118" font-size="14" fill="var(--ink-faint)">4</text>
<text x="20" y="146" font-size="14" fill="var(--ink-faint)">confounded</text>
<text x="176" y="146" font-size="14" fill="var(--ink-faint)">12</text>
<text x="268" y="146" font-size="14" fill="var(--ink-faint)">2</text>
</svg>

Retrieval off and the base term doubled. Two switches moved, so 2 is not Δ(retrieval).

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 156" role="img">
<title>Confounded run, two switches, difference 2</title>
<rect x="12" y="128" width="336" height="24" rx="4" fill="var(--raised)" stroke="var(--danger)"></rect>
<text x="16" y="24" font-size="13" fill="var(--ink-faint)">Run</text>
<text x="176" y="24" font-size="13" fill="var(--ink-faint)">Score</text>
<text x="268" y="24" font-size="13" fill="var(--ink-faint)">From full</text>
<text x="20" y="55" font-size="14" fill="currentColor">full</text>
<text x="176" y="55" font-size="14" fill="currentColor">14</text>
<text x="268" y="55" font-size="14" fill="currentColor">0</text>
<text x="20" y="86" font-size="14" fill="currentColor">no retrieval</text>
<text x="176" y="86" font-size="14" fill="currentColor">8</text>
<text x="268" y="86" font-size="14" fill="currentColor">6</text>
<text x="20" y="114" font-size="14" fill="currentColor">no rerank</text>
<text x="176" y="114" font-size="14" fill="currentColor">10</text>
<text x="268" y="114" font-size="14" fill="currentColor">4</text>
<text x="20" y="145" font-size="14" fill="var(--danger)">confounded</text>
<text x="176" y="145" font-size="14" fill="var(--danger)">12</text>
<text x="268" y="145" font-size="14" fill="var(--danger)">2</text>
</svg>

## One piece

Standard library only. `confounded` turns retrieval off and doubles `base`.

```python
rows = [
    {"id": "q1", "base": 1, "retrieval": 2, "rerank": 1},
    {"id": "q2", "base": 1, "retrieval": 0, "rerank": 1},
    {"id": "q3", "base": 1, "retrieval": 3, "rerank": 0},
    {"id": "q4", "base": 1, "retrieval": 1, "rerank": 2},
]


def score(rows, retrieval=True, rerank=True, base_scale=1):
    total = 0
    for row in rows:
        value = base_scale * row["base"]
        if retrieval:
            value += row["retrieval"]
        if rerank:
            value += row["rerank"]
        total += value
    return total


full = score(rows)
no_retrieval = score(rows, retrieval=False)
no_rerank = score(rows, rerank=False)
confounded = score(rows, retrieval=False, base_scale=2)
print("full", full)
print("no_retrieval", no_retrieval)
print("delta_retrieval", full - no_retrieval)
print("no_rerank", no_rerank)
print("delta_rerank", full - no_rerank)
print("confounded", confounded)
print("delta_confounded", full - confounded)
print("confounded_equals_ablation", confounded == no_retrieval)
```

Printed:

```text
full 14
no_retrieval 8
delta_retrieval 6
no_rerank 10
delta_rerank 4
confounded 12
delta_confounded 2
confounded_equals_ablation False
```

Tested with Python 3.12.3.

## Check

Δ(retrieval) printed as 6. Δ(rerank) printed as 4. The confounded difference printed as 2, and `confounded_equals_ablation` printed False. I can talk about retrieval on these four rows. I cannot point at 2 and call it the retrieval ablation.

## Pitfalls

| Mistake | What it does |
| --- | --- |
| Retune while removing the piece | The hyperparameters of the reported run have to be the ones that produced it. A second switch makes the row a different system. |
| Remove a whole module and name one idea inside it | The delta belongs to every idea that left with the module. |
| Read a small delta as "useless in general" | Lipton and Steinhardt note that an ablation is neither necessary nor sufficient for understanding a method. This table is these four rows. |

## Sources

Zachary C. Lipton and Jacob Steinhardt. [Troubling Trends in Machine Learning Scholarship](https://arxiv.org/abs/1807.03341), section 3.2. arXiv:1807.03341, 2018. They argue that a paper should say which of several changes were necessary for the gain, and that an ablation is neither necessary nor sufficient for understanding a method.

Joelle Pineau. [The Machine Learning Reproducibility Checklist (v2.0, 7 April 2020)](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf). For reported results, the checklist asks for the hyperparameters that were considered, how the chosen configuration was selected, and the hyperparameters used to generate the results.

## Next

[Why negative results belong in the result table](/knowledge/report-negative-results)
