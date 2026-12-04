---
title: "Squared error versus absolute error on the same miss"
metaTitle: "Squared versus absolute error"
description: "Squared error versus absolute error on the same miss, covering the same gap under square and absolute value, with a diagram, the formula, and runnable code."
topic: machine-learning
maturity: budding
publishedAt: 2026-11-27
tags: [loss, training]
prerequisites:
  - "What a supervised learning problem is"
objectives:
  - "Score one gap with the square and with the absolute value."
  - "Compare those two scores when the gap doubles, using the printed lines."
furtherReading:
  - title: "A linear model is a weighted sum plus a bias"
    href: /knowledge/linear-model-weighted-sum
---

Squared error and absolute error put different prices on one gap. The gap of 10 is the one on the size-50 house in [What a supervised learning problem is](/knowledge/supervised-learning-problem). This page scores that gap both ways, then scores a gap of 20 with the same two functions.

$$
L_{\mathrm{sq}} = (y - \hat{y})^2, \qquad L_{\mathrm{abs}} = |y - \hat{y}|
$$

```mermaid
flowchart LR
  G[gap] --> S[square]
  G --> A[absolute value]
```

<figure>
<svg viewBox="0 0 320 160" class="h-auto w-full text-ink" role="img" aria-label="Absolute bar of 10 beside a squared bar of 100">
  <line x1="40" y1="132" x2="280" y2="132" stroke="var(--line-strong)" stroke-width="1"></line>
  <rect x="78" y="122" width="48" height="10" rx="2" fill="var(--signal)"></rect>
  <rect x="178" y="32" width="48" height="100" rx="3" fill="var(--accent)"></rect>
  <text x="102" y="114" text-anchor="middle" fill="currentColor" font-size="13">10</text>
  <text x="202" y="24" text-anchor="middle" fill="currentColor" font-size="13">100</text>
  <text x="102" y="150" text-anchor="middle" fill="var(--ink-faint)" font-size="12">absolute</text>
  <text x="202" y="150" text-anchor="middle" fill="var(--ink-faint)" font-size="12">square</text>
</svg>
<figcaption>A gap of 10. The absolute value is 10 and the square is 100, drawn in the same units.</figcaption>
</figure>

## One gap

The script also scores a gap of 20.

```python
import sys

def squared(gap):
    return gap * gap

def absolute(gap):
    return abs(gap)

print("python", sys.version.split()[0])
for gap in (10, 20):
    print(gap, squared(gap), absolute(gap))
```

Printed:

```text
python 3.12.3
10 100 10
20 400 20
```

Tested with Python 3.12.3.

| Gap | Square | Absolute |
| --- | --- | --- |
| 10 | 100 | 10 |
| 20 | 400 | 20 |

Doubling the gap multiplies the square by 4 and the absolute value by 2. Those are the two printed lines.

## Check

I square 10 and take its absolute value. The scores are 100 and 10. For a gap of 20 the same functions print 400 and 20.

## Pitfalls

| Pitfall | What I watch |
| --- | --- |
| Treating the two scores as one loss | The square of 10 is 100. The absolute value of 10 is 10. Training on one of them spends effort on a different price. |
| A metric that was not the loss | A number you report after training is a second function, unless you trained on it. |
| A wrong target | Both scores price the target you attached. The house page is where that target is chosen. |

## Sources

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/), MIT Press, 2016. Chapter 6, section 6.2.1.2, Learning Conditional Statistics, in [Deep Feedforward Networks](https://www.deeplearningbook.org/contents/mlp.html): with a flexible enough function and enough data, the squared-error minimizer predicts the conditional mean, and the absolute-error minimizer predicts the conditional median.

## Next

[A linear model is a weighted sum plus a bias](/knowledge/linear-model-weighted-sum)
