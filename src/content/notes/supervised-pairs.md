---
title: "Supervised learning starts with input and target pairs"
metaTitle: "Supervised learning input-target pairs"
description: "Supervised learning starts with input and target pairs, covering a four-row table of inputs and targets, with a step-through figure and a short code check."
topic: machine-learning
maturity: budding
publishedAt: 2026-11-27
tags: [supervised-learning, data]
prerequisites:
  - "What a supervised learning problem is"
objectives:
  - "Write four supervised examples as input and target pairs."
  - "Reject a row that has no target."
furtherReading:
  - title: "Squared error versus absolute error on the same miss"
    href: /knowledge/squared-versus-absolute-error
---

Supervised learning starts with pairs. Each pair is an input and the target you wanted for it. The loss on one pair is defined in [What a supervised learning problem is](/knowledge/supervised-learning-problem). This page is the list.

$$
\mathcal{D} = \{(x_i, y_i)\}_{i=1}^{n}
$$

```mermaid
flowchart LR
  R[row] --> Q{x and y?}
  Q -->|yes| P[pair]
  Q -->|no| X[reject]
```

<figure>
<svg viewBox="0 0 280 176" class="h-auto w-full text-ink" role="img" aria-label="Four pairs, with input 2 on two rows">
  <text x="70" y="28" text-anchor="middle" fill="var(--ink-faint)" font-size="13">x</text>
  <text x="180" y="28" text-anchor="middle" fill="var(--ink-faint)" font-size="13">y</text>
  <rect x="24" y="40" width="232" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
  <rect x="24" y="72" width="232" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
  <rect x="24" y="104" width="232" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
  <rect x="24" y="136" width="232" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
  <text x="70" y="59" text-anchor="middle" fill="currentColor" font-size="14">1</text>
  <text x="180" y="59" text-anchor="middle" fill="currentColor" font-size="14">2</text>
  <text x="70" y="91" text-anchor="middle" fill="currentColor" font-size="14">2</text>
  <text x="180" y="91" text-anchor="middle" fill="currentColor" font-size="14">3</text>
  <text x="70" y="123" text-anchor="middle" fill="currentColor" font-size="14">2</text>
  <text x="180" y="123" text-anchor="middle" fill="currentColor" font-size="14">5</text>
  <text x="70" y="155" text-anchor="middle" fill="currentColor" font-size="14">4</text>
  <text x="180" y="155" text-anchor="middle" fill="currentColor" font-size="14">7</text>
</svg>
<figcaption>Four pairs. Input 2 is paired with both 3 and 5.</figcaption>
</figure>

## Four pairs

```python
import sys
from collections import defaultdict

def as_pairs(table):
    pairs = []
    for index, row in enumerate(table):
        if "x" not in row or "y" not in row:
            raise ValueError("row " + str(index) + " is missing x or y")
        pairs.append((row["x"], row["y"]))
    return pairs

print("python", sys.version.split()[0])
rows = [
    {"x": 1, "y": 2},
    {"x": 2, "y": 3},
    {"x": 2, "y": 5},
    {"x": 4, "y": 7},
]
pairs = as_pairs(rows)
print("pairs", pairs)
print("count", len(pairs))
by_input = defaultdict(list)
for feature, target in pairs:
    by_input[feature].append(target)
for feature, targets in by_input.items():
    if len(targets) > 1:
        print("repeated_input", feature, targets)
try:
    as_pairs([{"x": 1}])
except ValueError as error:
    print("rejected", error)
```

Printed:

```text
python 3.12.3
pairs [(1, 2), (2, 3), (2, 5), (4, 7)]
count 4
repeated_input 2 [3, 5]
rejected row 0 is missing x or y
```

Tested with Python 3.12.3.

## Check

I count the pairs and find the input that shows up twice. The count is 4. Input 2 is paired with 3 and with 5.

## Pitfalls

| Pitfall | What I watch |
| --- | --- |
| A row with no target | The script rejects `{"x": 1}`. That row is outside the set. |
| One input, two targets | Input 2 has targets 3 and 5. Any later fit has to answer both. |
| Building the target from the input by a rule you could have written | The pairs can still be scored. The score then reports that rule. |

## Sources

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/), MIT Press, 2016. Chapter 5, [Machine Learning Basics](https://www.deeplearningbook.org/contents/ml.html).

## Next

[Squared error versus absolute error on the same miss](/knowledge/squared-versus-absolute-error)
