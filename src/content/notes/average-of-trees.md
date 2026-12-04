---
title: "Why averaging several trees calms a jumpy rule"
metaTitle: "Averaging several decision trees"
description: "Why averaging several trees calms a jumpy rule, covering the average of three shallow trees, with a diagram, a formula, and a small example you can run."
topic: machine-learning
maturity: budding
publishedAt: 2026-11-27
tags: [ensembles]
objectives:
  - Average three stumps on one query.
  - See a shared shift survive the average.
---

Three stumps each vote with a box mean. I average the votes. A jump that only the middle stump makes gets smaller. A shift that all three share stays in the average. Boosting, which fits a next tree to what these missed, is [Decision trees and boosting: the split and the next tree](/knowledge/decision-trees-and-boosting). One threshold on its own is [How a decision tree cuts a feature into boxes](/knowledge/decision-tree-splits).

$$
\bar{h}(x)
=
\frac{1}{3}\sum_{m=1}^{3} h_m(x)
$$

The rows are (0, 1), (1, 1), (2, 7), and (3, 7). The stumps cut at 0.5, 1.5, and 2.5. Breiman forms a regression forest by averaging its trees. These three stumps are that average with the forest replaced by this fixed list.

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Three votes, the average, then a shared shift</p>
<div class="min-w-0 overflow-x-auto px-3 py-4">
<div>
<svg viewBox="0 0 320 170" class="h-auto w-full text-ink" role="img" aria-label="At query 1.2 the votes are 5, 1, and 3. The average is 3.">
<line x1="24" y1="132" x2="300" y2="132" stroke="var(--line-strong)"></line>
<rect x="40" y="32" width="36" height="100" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="112" y="112" width="36" height="20" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="184" y="72" width="36" height="60" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="256" y="72" width="36" height="60" fill="var(--accent)"></rect>
<text x="58" y="26" text-anchor="middle" fill="currentColor" font-size="13">5</text>
<text x="130" y="106" text-anchor="middle" fill="currentColor" font-size="13">1</text>
<text x="202" y="66" text-anchor="middle" fill="currentColor" font-size="13">3</text>
<text x="274" y="66" text-anchor="middle" fill="var(--accent)" font-size="13">3</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">Query 1.2. Votes 5.0, 1.0, and 3.0. The average prints 3.0.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 170" class="h-auto w-full text-ink" role="img" aria-label="At query 1.8 the votes are 5, 7, and 3. The average is 5.">
<line x1="24" y1="132" x2="300" y2="132" stroke="var(--line-strong)"></line>
<rect x="40" y="32" width="36" height="100" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="112" y="8" width="36" height="124" fill="var(--accent)"></rect>
<rect x="184" y="72" width="36" height="60" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="256" y="32" width="36" height="100" fill="var(--signal)"></rect>
<text x="58" y="26" text-anchor="middle" fill="currentColor" font-size="13">5</text>
<text x="130" y="24" text-anchor="middle" fill="var(--accent-ink)" font-size="13">7</text>
<text x="202" y="66" text-anchor="middle" fill="currentColor" font-size="13">3</text>
<text x="274" y="26" text-anchor="middle" fill="var(--signal)" font-size="13">5</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">Query 1.8. The middle stump jumps to 7.0. The average prints 5.0, a rise of 2.0 rather than 6.0.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 170" class="h-auto w-full text-ink" role="img" aria-label="After every label rises by 3, the votes are 8, 4, and 6. The average is 6.">
<line x1="24" y1="132" x2="300" y2="132" stroke="var(--line-strong)"></line>
<rect x="40" y="4" width="36" height="128" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="112" y="68" width="36" height="64" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="184" y="36" width="36" height="96" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="256" y="36" width="36" height="96" fill="var(--accent)"></rect>
<text x="58" y="20" text-anchor="middle" fill="currentColor" font-size="13">8</text>
<text x="130" y="62" text-anchor="middle" fill="currentColor" font-size="13">4</text>
<text x="202" y="30" text-anchor="middle" fill="currentColor" font-size="13">6</text>
<text x="274" y="30" text-anchor="middle" fill="var(--accent)" font-size="13">6</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">Add 3 to every label. At query 1.2 the average rises from 3.0 to 6.0.</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  A[Stump at 0.5] --> M[Average]
  B[Stump at 1.5] --> M
  C[Stump at 2.5] --> M
```

```python
import sys

print("python", sys.version.split()[0])

rows = ((0.0, 1.0), (1.0, 1.0), (2.0, 7.0), (3.0, 7.0))
thresholds = (0.5, 1.5, 2.5)


def votes(data, query):
    result = []
    for threshold in thresholds:
        left = [y for x, y in data if x <= threshold]
        right = [y for x, y in data if x > threshold]
        side = left if query <= threshold else right
        result.append(sum(side) / len(side))
    return tuple(result)


for query in (1.2, 1.8):
    ballot = votes(rows, query)
    print("query", query)
    print("votes", ballot)
    print("average", sum(ballot) / len(ballot))

print("jump_one_stump", votes(rows, 1.8)[1] - votes(rows, 1.2)[1])
print("jump_average", sum(votes(rows, 1.8)) / 3 - sum(votes(rows, 1.2)) / 3)

shifted = tuple((x, y + 3.0) for x, y in rows)
before = votes(rows, 1.2)
after = votes(shifted, 1.2)
print("shift_before", before)
print("shift_after", after)
print("shift_average_before", sum(before) / 3)
print("shift_average_after", sum(after) / 3)
print("average_rise", sum(after) / 3 - sum(before) / 3)
```

Printed:

```text
python 3.12.3
query 1.2
votes (5.0, 1.0, 3.0)
average 3.0
query 1.8
votes (5.0, 7.0, 3.0)
average 5.0
jump_one_stump 6.0
jump_average 2.0
shift_before (5.0, 1.0, 3.0)
shift_after (8.0, 4.0, 6.0)
shift_average_before 3.0
shift_average_after 6.0
average_rise 3.0
```

Tested with Python 3.12.3.

## Check

| Query | Votes | Average |
| --- | --- | --- |
| 1.2 | 5.0, 1.0, 3.0 | 3.0 |
| 1.8 | 5.0, 7.0, 3.0 | 5.0 |

The middle stump jumps by 6.0. The average jumps by 2.0. After every label rises by 3, the average at query 1.2 rises by 3.0.

## Pitfalls

The average did not invent a cut none of the stumps had. It also did not remove the shared shift: `average_rise` prints 3.0. Three fixed stumps are not a forest grown on bootstrap samples, and adding them is not boosting. Breiman's regression section is the average. The correlation bound in that paper is not this script.

## Sources

- Leo Breiman. [Random Forests](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf). Technical report, Statistics Department, University of California, Berkeley, January 2001. Section 11 forms the regression predictor by averaging the trees. As the number of trees grows, the squared error converges to the error of that average.

## Next

[Decision trees and boosting: the split and the next tree](/knowledge/decision-trees-and-boosting)
