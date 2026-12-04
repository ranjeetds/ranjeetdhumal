---
title: "Data leakage: how to spot and prevent it"
metaTitle: "Data leakage: how to spot and prevent it"
description: "Data leakage: how to spot and prevent it, covering a feature that saw the future versus a train-only feature, with a diagram, the formula, and runnable code."
topic: machine-learning
maturity: budding
publishedAt: 2026-11-27
tags: [evaluation, leakage]
objectives:
  - Show a full-column mean moving the training features when the test value changes.
  - Keep the center on the training rows only.
---

I center a column two ways. The full-column mean uses the test value, so changing that value moves the training features. The train-only mean does not. This page is that pair of features. Groups, time order, and the fit-time checklist are [A leakage checklist to run before you fit](/guides/leakage-checklist).

$$
c_{\mathrm{full}}
=
\frac{1}{n+m}\sum_{i=1}^{n+m} x_i
$$

$$
c_{\mathrm{train}}
=
\frac{1}{n}\sum_{i=1}^{n} x_i
$$

The feature is the value minus the center. The training values are 1, 3, and 5. The test value is 7, then 19.

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">One mean that sees the test value, then one that does not</p>
<div class="min-w-0 overflow-x-auto px-3 py-4">
<div>
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink" role="img" aria-label="Test value 7. Full-column mean 4. Train features -3, -1, and 1.">
<rect x="16" y="28" width="64" height="36" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="88" y="28" width="64" height="36" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="160" y="28" width="64" height="36" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="232" y="28" width="72" height="36" fill="var(--surface)" stroke="var(--signal)"></rect>
<text x="48" y="50" text-anchor="middle" fill="currentColor" font-size="13">1 → -3</text>
<text x="120" y="50" text-anchor="middle" fill="currentColor" font-size="13">3 → -1</text>
<text x="192" y="50" text-anchor="middle" fill="currentColor" font-size="13">5 → 1</text>
<text x="268" y="50" text-anchor="middle" fill="var(--signal)" font-size="13">7 → 3</text>
<text x="160" y="100" text-anchor="middle" fill="var(--accent)" font-size="14">full mean 4.0</text>
<text x="160" y="132" text-anchor="middle" fill="currentColor" font-size="13">train features -3, -1, 1</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">The test value is in the mean. The training features are -3.0, -1.0, and 1.0.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink" role="img" aria-label="Test value 19. Full-column mean 7. Train features move to -6, -4, and -2.">
<rect x="16" y="28" width="64" height="36" fill="var(--accent)"></rect>
<rect x="88" y="28" width="64" height="36" fill="var(--accent)"></rect>
<rect x="160" y="28" width="64" height="36" fill="var(--accent)"></rect>
<rect x="232" y="28" width="72" height="36" fill="var(--surface)" stroke="var(--signal)"></rect>
<text x="48" y="50" text-anchor="middle" fill="var(--accent-ink)" font-size="13">1 → -6</text>
<text x="120" y="50" text-anchor="middle" fill="var(--accent-ink)" font-size="13">3 → -4</text>
<text x="192" y="50" text-anchor="middle" fill="var(--accent-ink)" font-size="13">5 → -2</text>
<text x="268" y="50" text-anchor="middle" fill="var(--signal)" font-size="13">19 → 12</text>
<text x="160" y="100" text-anchor="middle" fill="var(--accent)" font-size="14">full mean 7.0</text>
<text x="160" y="132" text-anchor="middle" fill="currentColor" font-size="13">train features moved</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">Change the test value to 19 and the same three training features become -6.0, -4.0, and -2.0.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink" role="img" aria-label="Train-only mean 3. Train features stay -2, 0, and 2 for both test values.">
<rect x="16" y="28" width="64" height="36" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="88" y="28" width="64" height="36" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="160" y="28" width="64" height="36" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="232" y="28" width="72" height="36" fill="var(--surface)" stroke="var(--signal)"></rect>
<text x="48" y="50" text-anchor="middle" fill="currentColor" font-size="13">1 → -2</text>
<text x="120" y="50" text-anchor="middle" fill="currentColor" font-size="13">3 → 0</text>
<text x="192" y="50" text-anchor="middle" fill="currentColor" font-size="13">5 → 2</text>
<text x="268" y="50" text-anchor="middle" fill="var(--signal)" font-size="13">test</text>
<text x="160" y="100" text-anchor="middle" fill="var(--accent)" font-size="14">train mean 3.0</text>
<text x="160" y="132" text-anchor="middle" fill="currentColor" font-size="13">train features stay -2, 0, 2</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">The train-only center stays 3.0. The test feature is 4.0 when the test value is 7, and 16.0 when it is 19.</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  subgraph fullColumn [Full-column mean]
    A[Test value changes] --> B[Mean changes]
    B --> C[Train features move]
  end
  subgraph trainOnly [Train-only mean]
    D[Test value changes] --> E[Mean stays]
    E --> F[Train features stay]
  end
```

```python
import sys

print("python", sys.version.split()[0])

train = (1.0, 3.0, 5.0)


def center(train_values, test_value, mode):
    rows = train_values + (test_value,)
    if mode == "full":
        mean = sum(rows) / len(rows)
    else:
        mean = sum(train_values) / len(train_values)
    features = tuple(value - mean for value in rows)
    return mean, features[:3], features[3]


for test_value in (7.0, 19.0):
    for mode in ("full", "train"):
        mean, train_features, test_feature = center(train, test_value, mode)
        print("test_value", test_value)
        print("mode", mode)
        print("mean", mean)
        print("train_features", train_features)
        print("test_feature", test_feature)
```

Printed:

```text
python 3.12.3
test_value 7.0
mode full
mean 4.0
train_features (-3.0, -1.0, 1.0)
test_feature 3.0
test_value 7.0
mode train
mean 3.0
train_features (-2.0, 0.0, 2.0)
test_feature 4.0
test_value 19.0
mode full
mean 7.0
train_features (-6.0, -4.0, -2.0)
test_feature 12.0
test_value 19.0
mode train
mean 3.0
train_features (-2.0, 0.0, 2.0)
test_feature 16.0
```

Tested with Python 3.12.3.

## Check

| Test value | Center | Mean | Train features | Test feature |
| --- | --- | --- | --- | --- |
| 7.0 | full column | 4.0 | -3.0, -1.0, 1.0 | 3.0 |
| 19.0 | full column | 7.0 | -6.0, -4.0, -2.0 | 12.0 |
| 7.0 | train only | 3.0 | -2.0, 0.0, 2.0 | 4.0 |
| 19.0 | train only | 3.0 | -2.0, 0.0, 2.0 | 16.0 |

The training features change only in the full-column rows.

## Pitfalls

The test feature still changes with the test value after a clean center, because the feature is that value minus a constant. The leak is the training side moving. A train-only mean is not the whole split. Duplicate rows and time order are on the checklist, and this script does not touch them. scikit-learn's warning is the same rule: a normalization average has to be learnt from the training rows.

## Sources

- scikit-learn user guide, [section 12.2, Data leakage](https://scikit-learn.org/stable/common_pitfalls.html#data-leakage), as published for scikit-learn 1.9.1. Leakage is using information at training time that would not be available at prediction time. If a step divides by an average, that average has to be the training average.

## Next

[A leakage checklist to run before you fit](/guides/leakage-checklist)
