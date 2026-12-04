---
title: "Always report a baseline next to the model score"
metaTitle: "Always report a baseline"
description: "Always report a baseline next to the model score, covering the rule to print the dummy score next to the model, with a diagram, the formula, and runnable code."
topic: emerging-tech
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [baselines, evaluation]
objectives:
  - Print the most-frequent score beside the model score on the same labels.
furtherReading:
  - title: "A do-nothing baseline for agent evaluations"
    href: /knowledge/do-nothing-agent-baseline
---

A model score becomes a difference once the most-frequent score is on the same labels. The baseline predicts the most common label in `y` for every row. That is the `most_frequent` strategy: the prediction is the class that appears most often in the labels passed to the fit.

$$
s(f)=\frac{1}{n}\sum_{i=1}^{n}\mathbf{1}[f_i=y_i]
$$

$$
\Delta=s(f)-s(b)
$$

`b` is that constant label. On a tie for the most common label, this script keeps the smaller label. These ten labels are 0 seven times and 1 three times, so the baseline label is 0.

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface text-ink">
  <div class="min-w-0 overflow-x-auto px-3 py-4">
    <svg viewBox="0 0 320 200" width="100%" height="auto" role="img" aria-labelledby="baseline-caption">
      <rect x="54" y="52" width="72" height="98" rx="4" fill="var(--line-strong)"></rect>
      <rect x="186" y="38" width="72" height="112" rx="4" fill="var(--accent)"></rect>
      <text x="90" y="44" text-anchor="middle" fill="currentColor" font-size="14">7/10</text>
      <text x="222" y="30" text-anchor="middle" fill="currentColor" font-size="14">4/5</text>
      <text x="90" y="174" text-anchor="middle" fill="currentColor" font-size="13">baseline</text>
      <text x="222" y="174" text-anchor="middle" fill="currentColor" font-size="13">model</text>
      <text x="160" y="196" text-anchor="middle" fill="currentColor" font-size="13">delta 1/10</text>
    </svg>
  </div>
  <figcaption id="baseline-caption" class="border-t border-line px-4 py-3 text-sm leading-snug text-ink-muted">Most-frequent score 7/10 beside the model score 4/5. The printed delta is 1/10.</figcaption>
</figure>

## Code

`score` is the fraction of labels the prediction matches. Standard library only.

```python
import sys
from fractions import Fraction

print("python", sys.version.split()[0])

def show(value):
    value = Fraction(value)
    if value.denominator == 1:
        return str(value.numerator)
    return f"{value.numerator}/{value.denominator}"

def score(actual, predicted):
    correct = sum(a == p for a, p in zip(actual, predicted))
    return Fraction(correct, len(actual))

def most_frequent(actual):
    counts = {}
    for label in actual:
        counts[label] = counts.get(label, 0) + 1
    frequent = max(counts.values())
    chosen = sorted(label for label, count in counts.items() if count == frequent)[0]
    print("counts", " ".join(f"{label}:{counts[label]}" for label in sorted(counts)))
    print("baseline_label", chosen)
    return [chosen for _ in actual]

actual = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1]
model = [0, 0, 0, 0, 0, 0, 1, 1, 1, 0]
worse = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
baseline = most_frequent(actual)
base = score(actual, baseline)
model_score = score(actual, model)
worse_score = score(actual, worse)
print("n", len(actual))
print("baseline", show(base))
print("model", show(model_score))
print("delta_model", show(model_score - base))
print("worse", show(worse_score))
print("delta_worse", show(worse_score - base))
```

Printed:

```text
python 3.12.3
counts 0:7 1:3
baseline_label 0
n 10
baseline 7/10
model 4/5
delta_model 1/10
worse 2/5
delta_worse -3/10
```

Tested with Python 3.12.3. No extra packages. A second run printed the same lines.

## Check

`4/5` minus `7/10` is `1/10`, which is `delta_model`. `2/5` minus `7/10` is `-3/10`, which is `delta_worse`. The second system scores under the baseline on these same ten labels.

## Pitfalls

| What I watch | What this run shows | What I do |
| --- | --- | --- |
| Reporting `4/5` alone | The most-frequent rule scores `7/10` on these labels | Print both, and the delta |
| Reading a positive delta as good enough to use | `delta_model` is `1/10` on ten labels | The delta is the comparison. A use threshold is a separate decision |
| A tie in the counts | These counts are `0:7` and `1:3` | The script would keep the smaller label. Here the winner is unique |

## Sources

- [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html). scikit-learn 1.9.1. `most_frequent` always returns the most frequent class label in `y`.

## Next

The same comparison for an agent that never calls a tool is [A do-nothing baseline for agent evaluations](/knowledge/do-nothing-agent-baseline).
