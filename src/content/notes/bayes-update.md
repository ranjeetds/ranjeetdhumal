---
title: "Bayes' rule: how a new fact updates a probability"
metaTitle: "How Bayes' rule updates a probability"
description: "Bayes' rule: how a new fact updates a probability, covering one Bayes update on a two-row table, with a diagram, a formula, and a small example you can run."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [probability, conditioning]
prerequisites:
  - Probability weights that must add to one
objectives:
  - Multiply a prior by a likelihood and divide by their sum.
  - Read the two posteriors back as weights that add to one.
furtherReading:
  - title: Deep Learning, chapter 3, section 3.11
    href: https://www.deeplearningbook.org/contents/prob.html
---

A new fact updates a probability by multiplication, then by a division that makes the two rows add to one again. The rule those weights already have to satisfy is [Probability weights that must add to one](/knowledge/probability-adds-to-one).

$$
P(x \mid y) = \frac{P(x)\, P(y \mid x)}{P(y)}
$$

Section 3.11 of Goodfellow, Bengio, and Courville writes that as equation (3.42). The two values of x are the rows H1 and H2, and y is the fact. P(y) is the sum of the unnormalized products, not a third input.

The flow and the four tables are this worked example. They are not a figure from the book. Prior times likelihood, then divide by the sum of those products.

```mermaid
flowchart TB
  Prior --> Joint
  Likelihood --> Joint
  Joint --> Posterior
```

  
Priors are 1/5 and 4/5, and they already add to 1.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 128" class="h-auto w-full text-ink" role="img">
<rect x="70" y="28" width="64" height="88" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="12" y="20" font-size="12" fill="var(--ink-faint)">Row</text>
<text x="78" y="20" font-size="12" fill="var(--accent)">Prior</text>
<text x="148" y="20" font-size="12" fill="var(--ink-faint)">Like</text>
<text x="214" y="20" font-size="12" fill="var(--ink-faint)">Joint</text>
<text x="278" y="20" font-size="12" fill="var(--ink-faint)">After</text>
<text x="12" y="62" font-size="14" fill="currentColor">H1</text>
<text x="12" y="98" font-size="14" fill="currentColor">H2</text>
<text x="82" y="62" font-size="14" fill="currentColor">1/5</text>
<text x="82" y="98" font-size="14" fill="currentColor">4/5</text>
<text x="156" y="62" font-size="14" fill="var(--ink-faint)">—</text>
<text x="156" y="98" font-size="14" fill="var(--ink-faint)">—</text>
<text x="222" y="62" font-size="14" fill="var(--ink-faint)">—</text>
<text x="222" y="98" font-size="14" fill="var(--ink-faint)">—</text>
<text x="286" y="62" font-size="14" fill="var(--ink-faint)">—</text>
<text x="286" y="98" font-size="14" fill="var(--ink-faint)">—</text>
</svg>
  
  
Likelihoods are 3/4 for H1 and 1/8 for H2.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 128" class="h-auto w-full text-ink" role="img">
<rect x="142" y="28" width="60" height="88" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="12" y="20" font-size="12" fill="var(--ink-faint)">Row</text>
<text x="78" y="20" font-size="12" fill="currentColor">Prior</text>
<text x="148" y="20" font-size="12" fill="var(--accent)">Like</text>
<text x="214" y="20" font-size="12" fill="var(--ink-faint)">Joint</text>
<text x="278" y="20" font-size="12" fill="var(--ink-faint)">After</text>
<text x="12" y="62" font-size="14" fill="currentColor">H1</text>
<text x="12" y="98" font-size="14" fill="currentColor">H2</text>
<text x="82" y="62" font-size="14" fill="currentColor">1/5</text>
<text x="82" y="98" font-size="14" fill="currentColor">4/5</text>
<text x="150" y="62" font-size="14" fill="currentColor">3/4</text>
<text x="150" y="98" font-size="14" fill="currentColor">1/8</text>
<text x="222" y="62" font-size="14" fill="var(--ink-faint)">—</text>
<text x="222" y="98" font-size="14" fill="var(--ink-faint)">—</text>
<text x="286" y="62" font-size="14" fill="var(--ink-faint)">—</text>
<text x="286" y="98" font-size="14" fill="var(--ink-faint)">—</text>
</svg>
  
  
Joints are 3/20 and 1/10. Their sum, the evidence, is 1/4.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 128" class="h-auto w-full text-ink" role="img">
<rect x="206" y="28" width="64" height="88" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="12" y="20" font-size="12" fill="var(--ink-faint)">Row</text>
<text x="78" y="20" font-size="12" fill="currentColor">Prior</text>
<text x="148" y="20" font-size="12" fill="currentColor">Like</text>
<text x="214" y="20" font-size="12" fill="var(--accent)">Joint</text>
<text x="278" y="20" font-size="12" fill="var(--ink-faint)">After</text>
<text x="12" y="62" font-size="14" fill="currentColor">H1</text>
<text x="12" y="98" font-size="14" fill="currentColor">H2</text>
<text x="82" y="62" font-size="14" fill="currentColor">1/5</text>
<text x="82" y="98" font-size="14" fill="currentColor">4/5</text>
<text x="150" y="62" font-size="14" fill="currentColor">3/4</text>
<text x="150" y="98" font-size="14" fill="currentColor">1/8</text>
<text x="214" y="62" font-size="14" fill="currentColor">3/20</text>
<text x="214" y="98" font-size="14" fill="currentColor">1/10</text>
<text x="286" y="62" font-size="14" fill="var(--ink-faint)">—</text>
<text x="286" y="98" font-size="14" fill="var(--ink-faint)">—</text>
</svg>
  
  
Divide by 1/4. The posteriors are 3/5 and 2/5.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 128" class="h-auto w-full text-ink" role="img">
<rect x="274" y="28" width="74" height="88" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="12" y="20" font-size="12" fill="var(--ink-faint)">Row</text>
<text x="78" y="20" font-size="12" fill="currentColor">Prior</text>
<text x="148" y="20" font-size="12" fill="currentColor">Like</text>
<text x="214" y="20" font-size="12" fill="currentColor">Joint</text>
<text x="282" y="20" font-size="12" fill="var(--accent)">After</text>
<text x="12" y="62" font-size="14" fill="currentColor">H1</text>
<text x="12" y="98" font-size="14" fill="currentColor">H2</text>
<text x="82" y="62" font-size="14" fill="currentColor">1/5</text>
<text x="82" y="98" font-size="14" fill="currentColor">4/5</text>
<text x="150" y="62" font-size="14" fill="currentColor">3/4</text>
<text x="150" y="98" font-size="14" fill="currentColor">1/8</text>
<text x="214" y="62" font-size="14" fill="currentColor">3/20</text>
<text x="214" y="98" font-size="14" fill="currentColor">1/10</text>
<text x="286" y="62" font-size="14" fill="currentColor">3/5</text>
<text x="286" y="98" font-size="14" fill="currentColor">2/5</text>
</svg>
  

## The two rows

Standard library only. `Fraction` keeps the arithmetic exact.

```python
from fractions import Fraction

rows = [
    ("H1", Fraction(1, 5), Fraction(3, 4)),
    ("H2", Fraction(4, 5), Fraction(1, 8)),
]
evidence = Fraction(0)
for name, prior, likelihood in rows:
    joint = prior * likelihood
    evidence += joint
    print(name, "prior", prior, "likelihood", likelihood, "joint", joint)
print("evidence", evidence)
for name, prior, likelihood in rows:
    joint = prior * likelihood
    print(name, "posterior", joint / evidence)
```

Printed:

```text
H1 prior 1/5 likelihood 3/4 joint 3/20
H2 prior 4/5 likelihood 1/8 joint 1/10
evidence 1/4
H1 posterior 3/5
H2 posterior 2/5
```

Tested with Python 3.12.3.

## Check

$$
\frac{3}{20} + \frac{1}{10} = \frac{1}{4}, \qquad \frac{3/20}{1/4} = \frac{3}{5}
$$

H1 was the smaller prior and is the larger posterior. The two posteriors add to 1.

## Pitfalls

| Mistake | What the table does |
| --- | --- |
| Treat the likelihood as the posterior | 3/4 is not 3/5. The prior is still in the product. |
| Skip the division | 3/20 and 1/10 add to 1/4, not to 1. |
| Swap the conditional | P(y given x) restricts to the row. P(x given y) is the row after the update. |

## Sources

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/prob.html), chapter 3, section 3.11, equation (3.42). MIT Press, 2016.

## Next

[Calibration plots: does the stated probability match the frequency](/knowledge/calibration-plots)
