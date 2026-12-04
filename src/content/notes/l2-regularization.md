---
title: "L2 regularization: the second term in the training objective"
metaTitle: "L2 regularization as a second term"
description: "L2 regularization: the second term in the training objective, covering why a weight penalty is a second term in the objective, with a diagram and code."
topic: machine-learning
maturity: budding
publishedAt: 2026-11-27
tags: [regularization, capacity]
objectives:
  - Read lambda times w squared as a second term beside the data loss.
  - See which integer weight the sum prefers.
---

The data loss asks the weight to fit the rows. A second term, lambda times w squared, prefers a weight near zero. I search integer weights. The step that subtracts the gradient of this sum is [Gradient descent with a weight penalty in the update](/knowledge/gradient-step-with-penalty). Goodfellow adds an L2 penalty to the objective and calls it weight decay. His term is one half of the squared L2 norm. The lambda here absorbs that constant.

$$
J(w)
=
\frac{1}{n}\sum_{i=1}^{n}(y_i-w x_i)^{2}
+
\lambda w^{2}
$$

Three rows, each with x = 1 and y = 4. The search covers every integer from -2 through 6.

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Data loss, then data loss plus the penalty</p>
<div class="min-w-0 overflow-x-auto px-3 py-4">
<div>
<svg viewBox="0 0 320 150" class="h-auto w-full text-ink" role="img" aria-label="With lambda 0 the winning weight is 4 and the objective is 0.">
<line x1="28" y1="88" x2="292" y2="88" stroke="var(--line-strong)"></line>
<circle cx="196" cy="88" r="7" fill="var(--accent)"></circle>
<text x="196" y="72" text-anchor="middle" fill="var(--accent)" font-size="13">w = 4</text>
<text x="40" y="112" fill="currentColor" font-size="13">-2</text>
<text x="268" y="112" fill="currentColor" font-size="13">6</text>
<text x="160" y="140" text-anchor="middle" fill="currentColor" font-size="13">data loss 0.0, penalty 0.0</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">Lambda 0. The data loss is already 0.0 at w = 4.0, so that weight wins.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink" role="img" aria-label="With lambda 1 the winning weight is 2. Data loss 4 plus penalty 4.">
<line x1="28" y1="96" x2="292" y2="96" stroke="var(--line-strong)"></line>
<circle cx="140" cy="96" r="7" fill="var(--accent)"></circle>
<circle cx="196" cy="96" r="5" fill="none" stroke="var(--ink-faint)"></circle>
<text x="140" y="80" text-anchor="middle" fill="var(--accent)" font-size="13">w = 2</text>
<text x="196" y="80" text-anchor="middle" fill="var(--ink-faint)" font-size="13">4</text>
<rect x="36" y="118" width="110" height="22" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="156" y="118" width="128" height="22" fill="var(--accent)"></rect>
<text x="91" y="134" text-anchor="middle" fill="currentColor" font-size="12">data 4.0</text>
<text x="220" y="134" text-anchor="middle" fill="var(--accent-ink)" font-size="12">penalty 4.0</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">Lambda 1. The sum is 8.0 at w = 2.0, and that is the minimum on the grid.</p>
</div>
</div>
</figure>

```mermaid
flowchart LR
  Data[Data loss] --> Sum[Objective]
  Pen[Lambda times w squared] --> Sum
```

```python
import sys

print("python", sys.version.split()[0])

xs = (1.0, 1.0, 1.0)
ys = (4.0, 4.0, 4.0)
count = len(xs)


def objective(weight, lam):
    data = sum((y - weight * x) ** 2 for x, y in zip(xs, ys)) / count
    penalty = lam * weight * weight
    return data, penalty, data + penalty


def best(lam):
    winner = None
    for step in range(-2, 7):
        weight = float(step)
        data, penalty, total = objective(weight, lam)
        row = (total, weight, data, penalty)
        if winner is None or row < winner:
            winner = row
    return winner


for lam in (0.0, 1.0):
    total, weight, data, penalty = best(lam)
    print("lambda", lam)
    print("w", weight)
    print("data_loss", data)
    print("penalty", penalty)
    print("objective", total)
```

Printed:

```text
python 3.12.3
lambda 0.0
w 4.0
data_loss 0.0
penalty 0.0
objective 0.0
lambda 1.0
w 2.0
data_loss 4.0
penalty 4.0
objective 8.0
```

Tested with Python 3.12.3.

## Check

| Lambda | Weight | Data loss | Penalty | Objective |
| --- | --- | --- | --- | --- |
| 0.0 | 4.0 | 0.0 | 0.0 | 0.0 |
| 1.0 | 2.0 | 4.0 | 4.0 | 8.0 |

The penalty is why the winner moved. The data loss rises from 0.0 to 4.0, and the objective at the new winner is 8.0.

## Pitfalls

The second term does not know that 4 was the label. It spends a data loss of 4.0 to cut the weight from 4.0 to 2.0. Early stopping is a different constraint, and this search never uses it. Choosing lambda because the test rows liked it spends the split. That failure is [Data leakage: how to spot and prevent it](/knowledge/data-leakage).

## Sources

- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/regularization.html), chapter 7. MIT Press, 2016. The L2 parameter norm penalty, also called weight decay, adds one half of the squared L2 norm to the objective and drives the weights toward the origin.

## Next

[Gradient descent with a weight penalty in the update](/knowledge/gradient-step-with-penalty)
