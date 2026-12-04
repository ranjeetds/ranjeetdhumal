---
title: "Minibatch gradient noise: one row versus the full batch"
metaTitle: "Minibatch gradient noise"
description: "Minibatch gradient noise: one row versus the full batch, covering the gradient of one row versus all four rows, with a diagram, the formula, and runnable code."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [batches, stochastic-gradient]
objectives:
  - Compute the gradient of one row and the mean of four row gradients.
  - Read the gap between those two as minibatch noise.
furtherReading:
  - title: "Large-Scale Machine Learning with Stochastic Gradient Descent"
    href: https://leon.bottou.org/publications/pdf/compstat-2010.pdf
  - title: "How to compute a sample mean and what it says"
    href: /knowledge/sample-mean
---

These four rows do not share a slope. The full-batch step follows their average. A batch of one follows whichever row you drew.

$$
g_i = (w x_i - y_i)\, x_i
\qquad
g = \frac{1}{4}\sum_{i=1}^{4} g_i
$$

That row gradient is the derivative of the half squared error. [Bottou](https://leon.bottou.org/publications/pdf/compstat-2010.pdf) writes the full step as the average of every per-example gradient, and stochastic gradient descent as the same step with one drawn example in place of the average. Here the whole set is four rows, and $$w = 1$$.

| Row | x | y | Prediction | Row gradient | Gap from the mean |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2 | 1 | -1 | -2.5 |
| 2 | 2 | 1 | 2 | 2 | 0.5 |
| 3 | 3 | 4 | 3 | -3 | -4.5 |
| 4 | 4 | 2 | 4 | 8 | 6.5 |

The mean of the four gradients is 1.5. The gaps are the noise: the same weights, a different row, a different step.

<figure class="not-prose" style="margin:1.25rem 0;max-width:100%">
<svg viewBox="0 0 360 192" role="img" aria-label="Four row gradients and their mean. The row gradients are -1, 2, -3, and 8. The mean is 1.5." style="width:100%;height:auto;display:block">
<text x="8" y="32" fill="currentColor" font-size="13">row 1</text>
<line x1="148" y1="28" x2="130" y2="28" stroke="var(--danger)" stroke-width="2"></line>
<polygon points="130,28 138,23 138,33" fill="var(--danger)"></polygon>
<text x="160" y="32" fill="currentColor" font-size="12">-1</text>
<text x="8" y="64" fill="currentColor" font-size="13">row 2</text>
<line x1="148" y1="60" x2="184" y2="60" stroke="var(--accent)" stroke-width="2"></line>
<polygon points="184,60 176,55 176,65" fill="var(--accent)"></polygon>
<text x="196" y="64" fill="currentColor" font-size="12">2</text>
<text x="8" y="96" fill="currentColor" font-size="13">row 3</text>
<line x1="148" y1="92" x2="94" y2="92" stroke="var(--danger)" stroke-width="2"></line>
<polygon points="94,92 102,87 102,97" fill="var(--danger)"></polygon>
<text x="160" y="96" fill="currentColor" font-size="12">-3</text>
<text x="8" y="128" fill="currentColor" font-size="13">row 4</text>
<line x1="148" y1="124" x2="292" y2="124" stroke="var(--accent)" stroke-width="2"></line>
<polygon points="292,124 284,119 284,129" fill="var(--accent)"></polygon>
<text x="304" y="128" fill="currentColor" font-size="12">8</text>
<text x="8" y="160" fill="currentColor" font-size="13">mean</text>
<line x1="148" y1="156" x2="175" y2="156" stroke="var(--signal)" stroke-width="2"></line>
<polygon points="175,156 167,151 167,161" fill="var(--signal)"></polygon>
<text x="187" y="160" fill="currentColor" font-size="12">1.5</text>
<line x1="148" y1="12" x2="148" y2="180" stroke="var(--line-strong)" stroke-dasharray="3 3"></line>
</svg>
<figcaption style="margin-top:0.4rem;color:var(--ink-muted);font-size:0.875rem">Arrow length is the gradient at w = 1. The dashed line is zero. The mean is the full batch.</figcaption>
</figure>

```python
rows = ((1.0, 2.0), (2.0, 1.0), (3.0, 4.0), (4.0, 2.0))
w = 1.0

def row_gradient(w, x, y):
    return (w * x - y) * x

gradients = [row_gradient(w, x, y) for x, y in rows]
full = sum(gradients) / len(gradients)
for index, ((x, y), g) in enumerate(zip(rows, gradients), start=1):
    print(f"row {index} x={x:.0f} y={y:.0f} grad={g:.4f} gap={g - full:.4f}")
print(f"full {full:.4f}")
print(f"mean of row gradients {sum(gradients) / len(gradients):.4f}")
```

Tested with Python 3.12.3.

The script prints `full 1.5000` and the same number as the mean of the row gradients. Row 4's gradient is 8 against that mean of 1.5. A learning rate chosen for the mean is a long step on that row.

[How to compute a sample mean and what it says](/knowledge/sample-mean) is this average with the rows left unnamed. Averaging more of these rows makes a quieter estimate of these four gradients. It still estimates these four rows. I would print one row gradient beside the four-row mean before I pick the learning rate, and I would change row 4's target and watch only that arrow move.
