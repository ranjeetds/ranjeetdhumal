---
title: "Train loss versus test loss: the claim about the next batch"
metaTitle: "Train loss versus test loss"
description: "Train loss versus test loss: the claim about the next batch, covering a table that separates the fit from the next batch, with one diagram and runnable code."
topic: machine-learning
maturity: budding
publishedAt: 2026-11-27
tags: [generalization, bias-variance]
objectives:
  - Separate the loss on the rows I fit from the loss on the next batch.
  - Read a training loss of zero as a fact about those rows only.
---

I fit on four rows and score two rows the fit never saw. The training loss is about the batch I fit. The test loss is the claim about this next batch. Goodfellow calls the expected error on a new input the generalization error, also the test error. Two rows are one batch, not that expectation. The split into bias, variance, and noise is [The bias-variance tradeoff in generalization](/knowledge/bias-variance-tradeoff).

$$
L
=
\frac{1}{n}
\sum
(y-\hat{y}(x))^{2}
$$

The same average, on the training rows and on the test rows. The constant predicts the training mean. The neighbor rule predicts the label of the nearest training row.

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Train rows, then two ways to score the next batch</p>
<div class="min-w-0 overflow-x-auto px-3 py-4">
<div>
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink" role="img" aria-label="Four training rows and two test rows. One training label is 5.">
<line x1="28" y1="128" x2="300" y2="128" stroke="var(--line-strong)"></line>
<circle cx="48" cy="96" r="6" fill="currentColor"></circle>
<circle cx="96" cy="96" r="6" fill="currentColor"></circle>
<circle cx="144" cy="96" r="6" fill="currentColor"></circle>
<circle cx="192" cy="36" r="6" fill="var(--accent)"></circle>
<circle cx="240" cy="96" r="6" fill="var(--signal)"></circle>
<circle cx="288" cy="96" r="6" fill="var(--signal)"></circle>
<text x="120" y="156" text-anchor="middle" fill="currentColor" font-size="13">train labels 1, 1, 1, 5</text>
<text x="264" y="156" text-anchor="middle" fill="var(--signal)" font-size="13">test 1, 1</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">The spike is the training row at x = 3, label 5. The test rows sit to its right.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink" role="img" aria-label="A constant prediction at 2 against test labels of 1.">
<line x1="28" y1="128" x2="300" y2="128" stroke="var(--line-strong)"></line>
<line x1="28" y1="72" x2="300" y2="72" stroke="var(--accent)" stroke-width="2"></line>
<circle cx="240" cy="96" r="6" fill="var(--signal)"></circle>
<circle cx="288" cy="96" r="6" fill="var(--signal)"></circle>
<text x="160" y="64" text-anchor="middle" fill="var(--accent)" font-size="13">predict 2</text>
<text x="160" y="156" text-anchor="middle" fill="currentColor" font-size="13">test loss 1.0</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">The training mean is 2.0. On the two test rows that loss prints 1.0.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink" role="img" aria-label="Test rows take the label 5 from the nearest training row.">
<line x1="28" y1="128" x2="300" y2="128" stroke="var(--line-strong)"></line>
<circle cx="192" cy="36" r="6" fill="var(--accent)"></circle>
<circle cx="240" cy="96" r="6" fill="var(--signal)"></circle>
<circle cx="288" cy="96" r="6" fill="var(--signal)"></circle>
<line x1="240" y1="96" x2="192" y2="36" stroke="var(--accent)"></line>
<line x1="288" y1="96" x2="192" y2="36" stroke="var(--accent)"></line>
<text x="160" y="156" text-anchor="middle" fill="currentColor" font-size="13">nearest label 5, test loss 16.0</text>
</svg>
<p class="mt-2 text-sm leading-snug text-ink">Both test rows take the spike. The training loss of this rule is 0.0.</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  Train[Four training rows] --> Fit[Constant or nearest row]
  Fit --> TrainLoss[Training loss]
  Next[Two held-out rows] --> TestLoss[Test loss]
  Fit --> TestLoss
```

```python
import sys

print("python", sys.version.split()[0])

train = ((0.0, 1.0), (1.0, 1.0), (2.0, 1.0), (3.0, 5.0))
test = ((4.0, 1.0), (5.0, 1.0))


def nearest(rows, x):
    return min(rows, key=lambda row: (abs(row[0] - x), row[0]))[1]


def mse(rows, predict):
    return sum((y - predict(x)) ** 2 for x, y in rows) / len(rows)


train_mean = sum(y for _, y in train) / len(train)


def predict_mean(x, train_mean=train_mean):
    return train_mean


def predict_near(x, train=train):
    return nearest(train, x)


print("train_mean", train_mean)
print("mean_train_loss", mse(train, predict_mean))
print("mean_test_loss", mse(test, predict_mean))
print("near_train_loss", mse(train, predict_near))
print("near_test_loss", mse(test, predict_near))
print("mean_gap", mse(test, predict_mean) - mse(train, predict_mean))
print("near_gap", mse(test, predict_near) - mse(train, predict_near))
print("near_test_predictions", tuple(predict_near(x) for x, _ in test))
```

Printed:

```text
python 3.12.3
train_mean 2.0
mean_train_loss 3.0
mean_test_loss 1.0
near_train_loss 0.0
near_test_loss 16.0
mean_gap -2.0
near_gap 16.0
near_test_predictions (5.0, 5.0)
```

Tested with Python 3.12.3.

## Check

| Rule | Train loss | Test loss | Test minus train |
| --- | --- | --- | --- |
| Constant 2.0 | 3.0 | 1.0 | -2.0 |
| Nearest training row | 0.0 | 16.0 | 16.0 |

The neighbor's training loss is 0.0 because each training row is its own nearest row. Its test predictions are 5.0 and 5.0.

## Pitfalls

A training loss of 0.0 is a fact about these four rows. Goodfellow calls overfitting a large gap between training error and test error. That gap prints 16.0 here, and the constant's gap prints -2.0, so the next batch is not always the worse column. Two rows are not an expectation over new inputs. Pineau's checklist asks for the split that produced the number. If the test rows were used to build a feature, this column is not a next batch. That case is [Data leakage: how to spot and prevent it](/knowledge/data-leakage).

## Sources

- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/ml.html), chapter 5. MIT Press, 2016. Training error is the error on the training set. Generalization error, also called test error, is the expected error on a new input. Overfitting is a gap between them that is too large.
- Joelle Pineau. [The Machine Learning Reproducibility Checklist, v2.0](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf). 7 April 2020. The checklist asks for the details of the train, validation, and test splits.

## Next

[L2 regularization: the second term in the training objective](/knowledge/l2-regularization)
