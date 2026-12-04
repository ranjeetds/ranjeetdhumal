---
title: 'Data leakage: how to spot and prevent it'
description: Data leakage is using information during training that would not be available at prediction time, which makes the held-out score flatter the next batch.
field: machine-learning
order: 12
publishedAt: 2026-11-21
useWhen: You are about to believe a held-out number, including your own.
avoidWhen: The number is a training loss, and you are only using it to see whether the optimizer moved.
check: Name one column that would not exist at the moment of prediction. Confirm it is absent from the features.
diagram: split
---

## What leakage is

Leakage is using information during training that would not be available at prediction time. A scaler fit on the test rows uses their feature statistics. The label is not what crossed.

Unseen data:

$$
\mathbb{E}_{(x,y)\sim P}\bigl[L(f_D(x), y)\bigr]
$$

Both sides in one fit:

$$
\phi = \mathrm{fit}_{\phi}(D_{\mathrm{train}} \cup D_{\mathrm{test}})
$$

`phi` depends on the test fold, so the held-out points are no longer independent of the fitted model.

## Four kinds

| Kind | What crosses | What I do |
| --- | --- | --- |
| Target | A path from the answer: a rewrite of the label, or a column that would not exist at decision time | Drop it |
| Preprocess | A scaler, imputer, vocabulary, or `SelectKBest` fit on train and test together | Fit it inside a `Pipeline`, on the training fold only |
| Time | A later row on the training side of a random split | `TimeSeriesSplit`, or cut on a date |
| Group | The same person, document, or duplicate on both sides | `GroupKFold`, so that every row of an entity stays on one side |

## Inside the fold

Fit on every row, then split. Or split, then fit inside the fold.

```mermaid
flowchart TB
  subgraph wrong [Wrong: fit on all, then split]
    direction LR
    W1[All rows] --> W2[Fit phi] --> W3[Split] --> W4[Score]
  end
  subgraph right [Right: split, then fit inside each fold]
    direction LR
    R1[Fold k] --> R2[Fit on train] --> R3[Score on test] --> R4[Average over K]
  end
  wrong ~~~ right
```

$$
\mathrm{CV}
=
\frac{1}{K}
\sum_{k=1}^{K}
\frac{1}{\lvert D_{\mathrm{test}}^{(k)}\rvert}
\sum_{(x,y)\in D_{\mathrm{test}}^{(k)}}
L\bigl(f_k(\phi_k(x)), y\bigr)
$$

`phi_k` and `f_k` are fit only on the training fold.

## What the script printed

200 rows. 10,000 standard-normal columns. Random labels. Seed 0.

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

Printed:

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

The selector inflated this accuracy. The scaler did not.

## Groups and time

`GroupKFold`, so that every row of one customer stays on one side.

```python
import numpy as np
from sklearn.model_selection import GroupKFold

# Four customers, three rows each.
groups = np.repeat(np.arange(4), 3)
X = np.zeros((len(groups), 1))

for train, test in GroupKFold(n_splits=4).split(X, groups=groups):
    assert set(groups[train]).isdisjoint(groups[test])
```

Twelve ordered rows. Three splits.

```mermaid
flowchart LR
  subgraph f1 [Fold 1]
    A1[train 0 to 2] --> B1[test 3 to 5]
  end
  subgraph f2 [Fold 2]
    A2[train 0 to 5] --> B2[test 6 to 8]
  end
  subgraph f3 [Fold 3]
    A3[train 0 to 8] --> B3[test 9 to 11]
  end
```

```python
import numpy as np
from sklearn.model_selection import TimeSeriesSplit

# Rows are already in time order.
X = np.zeros((12, 1))

for train, test in TimeSeriesSplit(n_splits=3).split(X):
    assert int(train.max()) < int(test.min())
```

Tested with Python 3.12.3, scikit-learn 1.9.1, and NumPy 2.5.5. The asserts passed.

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

A number from an evaluation pipeline is only as honest as the split. Run the script. Then change the id, the time order, or one column.
