---
title: "Probability weights that must add to one"
metaTitle: "Probability weights that add to one"
description: "Probability weights that must add to one, covering rejecting weights that do not sum to one, with a diagram, a formula, and a small example you can run."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [probability]
objectives:
  - Accept a triple of weights only when each is nonnegative and the sum is 1.
  - Reject a triple that fails either condition.
furtherReading:
  - title: Deep Learning, chapter 3, section 3.3.1
    href: https://www.deeplearningbook.org/contents/prob.html
---

A probability on a finite set is a weight on each outcome. The weights are never negative, and over the set you have called complete they add to one. That is the whole definition this page checks. Turning an arbitrary list of scores into such weights is [How softmax turns scores into probabilities](/knowledge/softmax). This page does not derive that map.

$$
0 \le p_i \le 1, \qquad \sum_i p_i = 1
$$

Goodfellow, Bengio, and Courville state the same two properties for a probability mass function in section 3.3.1: every value lies between 0 and 1, and the values are normalized. The two stacks are the first two triples in the script below, not a figure from the book.

  
1/5, 1/2, and 3/10 stack to the line at 1.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 180" class="h-auto w-full text-ink" role="img">
<line x1="48" y1="46" x2="200" y2="46" stroke="var(--accent)" stroke-width="1.5"></line>
<text x="208" y="50" font-size="13" fill="var(--accent)">sum 1</text>
<rect x="96" y="126" width="56" height="20" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="96" y="76" width="56" height="50" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="96" y="46" width="56" height="30" fill="var(--accent)"></rect>
<text x="164" y="140" font-size="13" fill="currentColor">1/5</text>
<text x="164" y="106" font-size="13" fill="currentColor">1/2</text>
<text x="164" y="66" font-size="13" fill="currentColor">3/10</text>
<text x="96" y="168" font-size="13" fill="var(--accent)">accept</text>
</svg>
  
  
1/5, 1/2, and 2/5 stack to 11/10, past the line.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 180" class="h-auto w-full text-ink" role="img">
<rect x="96" y="126" width="56" height="20" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="96" y="76" width="56" height="50" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="96" y="36" width="56" height="40" fill="var(--danger)"></rect>
<line x1="48" y1="46" x2="200" y2="46" stroke="var(--accent)" stroke-width="1.5"></line>
<text x="208" y="50" font-size="13" fill="var(--accent)">sum 1</text>
<text x="164" y="140" font-size="13" fill="currentColor">1/5</text>
<text x="164" y="106" font-size="13" fill="currentColor">1/2</text>
<text x="164" y="60" font-size="13" fill="currentColor">2/5</text>
<text x="96" y="168" font-size="13" fill="var(--danger)">reject 11/10</text>
</svg>
  

The stack is 100 pixels per unit of weight. The accent line is the sum 1. The second stack crosses it.

## Reject the triple

```python
from fractions import Fraction

def classify(weights):
    weights = [Fraction(weight) for weight in weights]
    if any(weight < 0 for weight in weights):
        return "reject", "negative weight", sum(weights)
    total = sum(weights)
    if total != 1:
        return "reject", "not normalized", total
    return "accept", "normalized", total

samples = [
    ("1/5", "1/2", "3/10"),
    ("1/5", "1/2", "2/5"),
    ("1/5", "-1/10", "9/10"),
]
for sample in samples:
    status, reason, total = classify(sample)
    print(sample, status, reason, total)
```

Printed:

```text
('1/5', '1/2', '3/10') accept normalized 1
('1/5', '1/2', '2/5') reject not normalized 11/10
('1/5', '-1/10', '9/10') reject negative weight 1
```

Tested with Python 3.12.3.

## Check

$$
\frac{1}{5} + \frac{1}{2} + \frac{3}{10} = 1
$$

Replace 3/10 with 2/5 and the same sum is 11/10. The third triple adds to 1 and is still rejected, because one weight is negative.

## Pitfalls

| Mistake | What fails |
| --- | --- |
| Force each weight into 0 to 1 and stop | The second triple is inside that range and still sums to 11/10. |
| Accept a negative weight whose companions sum to 1 | The third triple sums to 1. `classify` still prints `reject`. |
| Call a softmax output a checked frequency | Softmax makes the sum 1. It does not look at outcomes. |

## Sources

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/prob.html), chapter 3, section 3.3.1. MIT Press, 2016.

## Next

[Bayes' rule: how a new fact updates a probability](/knowledge/bayes-update)
