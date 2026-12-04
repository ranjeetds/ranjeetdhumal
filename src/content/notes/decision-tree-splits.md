---
title: "How a decision tree cuts a feature into boxes"
metaTitle: "How a decision tree splits a feature"
description: "How a decision tree cuts a feature into boxes, covering one threshold on four points, with a diagram, the formula, and a short example you can run yourself."
topic: machine-learning
maturity: budding
publishedAt: 2026-11-27
tags: [trees]
objectives:
  - Read one threshold as two boxes.
  - Predict a new row with the mean of its box.
---

One threshold puts each of four points in a box. The prediction is the mean of the training labels in that box. I score two thresholds by the squared error left in the boxes. The impurity function a search minimizes, and the boosting step, are [Decision trees and boosting: the split and the next tree](/knowledge/decision-trees-and-boosting).

$$
\bar{y}_{\mathrm{left}}
=
\mathrm{mean}\{y:x\le t\}
\qquad
\bar{y}_{\mathrm{right}}
=
\mathrm{mean}\{y:x> t\}
$$

$$
\hat{y}(x)
=
\begin{cases}
\bar{y}_{\mathrm{left}} & x\le t \\
\bar{y}_{\mathrm{right}} & x> t
\end{cases}
$$

The points are (1, 0), (2, 0), (3, 6), and (4, 6).

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Four points, one cut, then a new row</p>
<div class="min-w-0 overflow-x-auto px-3 py-4">
<div>
<svg viewBox="0 0 320 160" class="h-auto w-full text-ink" role="img" aria-label="Points at x = 1, 2, 3, and 4 with labels 0, 0, 6, and 6.">
<line x1="24" y1="120" x2="296" y2="120" stroke="var(--line-strong)"></line>
<circle cx="48" cy="120" r="6" fill="currentColor"></circle>
<circle cx="112" cy="120" r="6" fill="currentColor"></circle>
<circle cx="176" cy="40" r="6" fill="currentColor"></circle>
<circle cx="240" cy="40" r="6" fill="currentColor"></circle>
<text x="48" y="144" text-anchor="middle" fill="currentColor" font-size="13">1, 0</text>
<text x="112" y="144" text-anchor="middle" fill="currentColor" font-size="13">2, 0</text>
<text x="176" y="28" text-anchor="middle" fill="currentColor" font-size="13">3, 6</text>
<text x="240" y="28" text-anchor="middle" fill="currentColor" font-size="13">4, 6</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">Two points sit on 0 and two sit on 6.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 160" class="h-auto w-full text-ink" role="img" aria-label="A threshold at 2.5. Left mean 0, right mean 6, squared error 0.">
<line x1="24" y1="120" x2="296" y2="120" stroke="var(--line-strong)"></line>
<line x1="144" y1="16" x2="144" y2="132" stroke="var(--accent)" stroke-width="2"></line>
<circle cx="48" cy="120" r="6" fill="currentColor"></circle>
<circle cx="112" cy="120" r="6" fill="currentColor"></circle>
<circle cx="176" cy="40" r="6" fill="currentColor"></circle>
<circle cx="240" cy="40" r="6" fill="currentColor"></circle>
<text x="78" y="72" text-anchor="middle" fill="var(--accent)" font-size="13">mean 0</text>
<text x="220" y="72" text-anchor="middle" fill="var(--accent)" font-size="13">mean 6</text>
<text x="144" y="152" text-anchor="middle" fill="var(--accent)" font-size="13">t = 2.5, sse 0.0</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">The cut at 2.5 leaves squared error 0.0. The cut at 3.5 leaves 24.0.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 160" class="h-auto w-full text-ink" role="img" aria-label="A query at 3.2 falls in the right box and predicts 6.">
<line x1="24" y1="120" x2="296" y2="120" stroke="var(--line-strong)"></line>
<line x1="144" y1="16" x2="144" y2="132" stroke="var(--accent)" stroke-width="2"></line>
<circle cx="176" cy="40" r="6" fill="currentColor"></circle>
<circle cx="240" cy="40" r="6" fill="currentColor"></circle>
<circle cx="189" cy="88" r="6" fill="var(--signal)"></circle>
<text x="220" y="112" text-anchor="middle" fill="var(--signal)" font-size="13">x = 3.2 predicts 6.0</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">3.2 is to the right of 2.5, so the prediction is the right mean, 6.0.</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  Q{x above 2.5}
  Q -->|Yes| R[Right mean 6]
  Q -->|No| L[Left mean 0]
```

```python
import sys

print("python", sys.version.split()[0])

rows = ((1.0, 0.0), (2.0, 0.0), (3.0, 6.0), (4.0, 6.0))


def cut(threshold):
    left = [y for x, y in rows if x <= threshold]
    right = [y for x, y in rows if x > threshold]
    left_mean = sum(left) / len(left)
    right_mean = sum(right) / len(right)
    sse = sum((y - left_mean) ** 2 for y in left) + sum((y - right_mean) ** 2 for y in right)
    return left_mean, right_mean, sse


for threshold in (2.5, 3.5):
    left_mean, right_mean, sse = cut(threshold)
    print("threshold", threshold)
    print("left_mean", left_mean)
    print("right_mean", right_mean)
    print("sse", sse)

query = 3.2
left_mean, right_mean, _sse = cut(2.5)
prediction = left_mean if query <= 2.5 else right_mean
print("query", query)
print("prediction", prediction)
```

Printed:

```text
python 3.12.3
threshold 2.5
left_mean 0.0
right_mean 6.0
sse 0.0
threshold 3.5
left_mean 2.0
right_mean 6.0
sse 24.0
query 3.2
prediction 6.0
```

Tested with Python 3.12.3.

## Check

| Threshold | Left mean | Right mean | Squared error |
| --- | --- | --- | --- |
| 2.5 | 0.0 | 6.0 | 0.0 |
| 3.5 | 2.0 | 6.0 | 24.0 |

The query at 3.2 uses the cut at 2.5 and prints 6.0.

## Pitfalls

Squared error on these four points is not the impurity function in general. scikit-learn minimizes an impurity on each candidate split, and that function is the other page. A box mean is constant inside the box. It is not a slope. A different four points can prefer the cut at 3.5.

## Sources

- scikit-learn user guide, [section 1.10, Decision Trees](https://scikit-learn.org/stable/modules/tree.html), as published for scikit-learn 1.9.1. A tree is a piecewise constant approximation. A candidate split is one feature and one threshold, and the two sides are the rows on either side of that threshold.

## Next

[Why averaging several trees calms a jumpy rule](/knowledge/average-of-trees)
