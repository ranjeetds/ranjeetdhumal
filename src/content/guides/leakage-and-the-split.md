---
title: Leakage and the split
description: A held-out score lies when a test row helped build a feature, a selector, or a threshold. Four leaks, then a script that prints both scores.
field: machine-learning
order: 12
publishedAt: 2026-11-21
useWhen: You are about to believe a held-out number, including your own.
avoidWhen: The number is a training loss, and you are only using it to see whether the optimizer moved.
check: Name one column that would not exist at the moment of prediction. Confirm it is absent from the features.
diagram: split
---

## What leakage is

Leakage is a path from the answer into the fit: a feature, a statistic computed on every row, a duplicate, or a later timestamp. Training rows may shape the model. A test row that took part in that shaping is no longer a test, and the score measures the shortcut.

The drawing is the preprocess path. The feature was fit on both sides.

## Four kinds

| Kind | What crosses | What I do |
| --- | --- | --- |
| Target | A column I would not have at decision time, or a rewrite of the label | Drop it |
| Preprocess | A scaler, imputer, vocabulary, or `SelectKBest` fit on train and test together | Fit it inside a `Pipeline`, on the training fold only |
| Time | A later row on the training side of a random split | `TimeSeriesSplit`, or cut on a date |
| Group | The same person, document, or duplicate on both sides | `GroupKFold`, after every copy of an entity is on one side |

## What the script printed

Two hundred rows. Ten thousand standard-normal columns. Labels drawn at random, 99 positive and 101 negative. Seed 0. A fair accuracy sits near that balance.

```python
import sys
import numpy as np
import sklearn
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

print("python", sys.version.split()[0])
print("sklearn", sklearn.__version__)
print("numpy", np.__version__)

rng = np.random.RandomState(0)
n_samples, n_features, k = 200, 10_000, 25
X = rng.standard_normal((n_samples, n_features))
y = rng.randint(0, 2, size=n_samples)
cv = StratifiedKFold(n_splits=5)
print("n_positive", int(y.sum()))
print("n_negative", int(n_samples - y.sum()))


def report(name, estimator, features):
    scores = cross_val_score(estimator, features, y, cv=cv)
    print(name + "_scores", [float(score) for score in scores])
    print(name + "_mean", float(scores.mean()))


report(
    "scaler_on_all_rows",
    LogisticRegression(max_iter=2000),
    StandardScaler().fit_transform(X),
)
report(
    "select_on_all_rows",
    LogisticRegression(max_iter=2000),
    SelectKBest(score_func=f_classif, k=k).fit_transform(X, y),
)
report(
    "pipeline_inside_cv",
    Pipeline(
        [
            ("scale", StandardScaler()),
            ("select", SelectKBest(score_func=f_classif, k=k)),
            ("clf", LogisticRegression(max_iter=2000)),
        ]
    ),
    X,
)
```

Printed output, copied as it came out:

```text
python 3.12.3
sklearn 1.9.1
numpy 2.5.5
n_positive 99
n_negative 101
scaler_on_all_rows_scores [0.45, 0.575, 0.475, 0.55, 0.45]
scaler_on_all_rows_mean 0.5
select_on_all_rows_scores [0.75, 0.85, 0.9, 0.95, 0.775]
select_on_all_rows_mean 0.8450000000000001
pipeline_inside_cv_scores [0.5, 0.6, 0.475, 0.45, 0.45]
pipeline_inside_cv_mean 0.4950000000000001
```

| Fit | Mean it printed |
| --- | --- |
| `scaler_on_all_rows` | 0.5 |
| `select_on_all_rows` | 0.8450000000000001 |
| `pipeline_inside_cv` | 0.4950000000000001 |

`SelectKBest` fit on every row kept 25 noise columns that matched the labels, including the labels in the test folds. That mean is 0.8450000000000001. The same scaler and selector inside the pipeline, refit on each training fold, printed 0.4950000000000001. The scaler alone, fit on every row, printed 0.5. On this draw, accuracy caught the selector. It did not catch the scaler.

## Groups and time

Four customers, three rows each. `GroupKFold` keeps an id on one side. I ran the snippet on scikit-learn 1.9.1. The asserts passed.

```python
import numpy as np
from sklearn.model_selection import GroupKFold

# Four customers, three rows each.
groups = np.repeat(np.arange(4), 3)
X = np.zeros((len(groups), 1))

for train, test in GroupKFold(n_splits=4).split(X, groups=groups):
    assert set(groups[train]).isdisjoint(groups[test])
```

Rows already in time order. `TimeSeriesSplit` puts each test block after its training block. Same version. The asserts passed.

```python
import numpy as np
from sklearn.model_selection import TimeSeriesSplit

# Rows are already in time order.
X = np.zeros((12, 1))

for train, test in TimeSeriesSplit(n_splits=3).split(X):
    assert int(train.max()) < int(test.min())
```

## Checklist

| Check | Pass |
| --- | --- |
| The preprocess is a step in the pipeline the split fits | Scaler, imputer, selector, and model share one training fold |
| The target is not hiding in a column | No feature is a function of the label, or known only after the decision |
| One entity stays on one side | `GroupKFold`, or duplicate keys removed before the shuffle |
| Test rows are later than train rows | `TimeSeriesSplit`, or a cutoff date |
| A flattering score is rerun without the suspect column | The number drops when the shortcut is gone |

## References

- [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html#data-leakage). scikit-learn documentation, section 12.2, Data leakage.
- Shachar Kaufman, Saharon Rosset, Claudia Perlich, and Ori Stitelman. [Leakage in data mining: formulation, detection, and avoidance](https://doi.org/10.1145/2382577.2382579). ACM Transactions on Knowledge Discovery from Data, volume 6, issue 4 (2012), pages 1–21.
- Sayash Kapoor and Arvind Narayanan. [Leakage and the reproducibility crisis in machine-learning-based science](https://doi.org/10.1016/j.patter.2023.100804). Patterns, volume 4, issue 9 (2023), article 100804.

## How I'd learn it

I work as a senior data scientist in Pune. I fine-tune and deploy language models, and I build multi-agent systems and the evaluation pipelines that score them. I have trained more than 2,000 people on generative AI.

A number from one of those pipelines is only as honest as the split. How I'd learn it: run the script above, then change one thing at a time. Give several rows the same id and separate them with `GroupKFold`. Sort rows by time and separate them with `TimeSeriesSplit`. Delete a column that would not exist at decision time, and watch whether the number collapses.
