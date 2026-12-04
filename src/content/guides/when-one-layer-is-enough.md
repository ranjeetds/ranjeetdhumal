---
title: "When one linear layer is the whole model"
metaTitle: "When one linear layer is enough"
description: "When one linear layer is the whole model, covering when one linear map is the whole model, with a diagram, a formula, and a small example you can run."
field: deep-learning
order: 13
publishedAt: 2026-11-21
useWhen: You are adding a layer and need to say what its axes mean and what function it computes.
avoidWhen: A linear model on explicit features already answers the question, and the stack would only hide the weights.
check: Write the shape of the tensor entering and leaving the layer, with a name for each axis.
figure: neuron
---

One linear map is the whole model when $$Wx + b$$ already matches the target, or when a threshold on that score separates the classes. [A linear model is a weighted sum plus a bias](/knowledge/linear-model-weighted-sum) expands the sum. [A neuron: weighted sum, bias, and activation](/knowledge/neuron-weighted-sum) puts a bend after it. The figure above this prose is that unit, two inputs and a bend. This page is the decision to stop at the sum.

```mermaid
flowchart TD
  features[features x] --> oneMap["W x + b"]
  oneMap --> decision{one map fits}
  decision -->|yes| stopNode[stop]
  decision -->|no| deeper["add a nonlinearity"]
```

$$
y = Wx + b
$$

Name the axes, then multiply. For one example the script prints these shapes.

| Tensor | Shape in this run | Axes |
| --- | --- | --- |
| x | `(1, 2)` | one example, two features |
| W | `(2, 2)` | one row per score, one column per feature |
| b | `(2,)` | one bias per score |
| y | `(1, 2)` | one example, two scores |

```python
import sys

print("python", sys.version.split()[0])


def predict(weights, bias, features):
    if any(len(row) != len(features) for row in weights):
        raise ValueError("each row of W must match the features")
    if len(bias) != len(weights):
        raise ValueError("bias must match the scores")
    return tuple(
        sum(weight * feature for weight, feature in zip(row, features)) + offset
        for row, offset in zip(weights, bias)
    )


features = (2.0, 3.0)
weights = ((1.0, 0.0), (0.0, 1.0))
bias = (0.5, -1.0)
y = predict(weights, bias, features)
print("x_shape", (1, len(features)))
print("W_shape", (len(weights), len(weights[0])))
print("b_shape", (len(bias),))
print("y_shape", (1, len(y)))
print("y", y)


def fit_line(xs, ys):
    count = len(xs)
    sum_x = sum(xs)
    sum_y = sum(ys)
    sum_xx = sum(x * x for x in xs)
    sum_xy = sum(x * y for x, y in zip(xs, ys))
    det = sum_xx * count - sum_x * sum_x
    weight = (sum_xy * count - sum_x * sum_y) / det
    offset = (sum_xx * sum_y - sum_x * sum_xy) / det
    return weight, offset


xs = [0.0, 1.0, 2.0, 3.0]
ys = [2.0 * x + 1.0 for x in xs]
weight, offset = fit_line(xs, ys)
residuals = [weight * x + offset - target for x, target in zip(xs, ys)]
print("line", weight, offset)
print("residuals", residuals)


def score(point, weight, offset):
    return weight[0] * point[0] + weight[1] * point[1] + offset


points = [(0.0, 0.0), (0.0, 1.0), (1.0, 0.0), (1.0, 1.0)]
print("separated")
for point in points:
    print(point, score(point, (1.0, 0.0), -0.5))


def gap(a, b, c):
    def f(x, y):
        return a * x + b * y + c

    return (f(0, 0) + f(1, 1)) - (f(1, 0) + f(0, 1))


print("gap", gap(3.0, -2.0, 0.5), gap(-7.0, 4.0, 1.0))
print("label_sums", 0 + 0, 1 + 1)

try:
    predict(((1.0, 0.0, 0.0),), (0.0,), features)
except ValueError as exc:
    print("bad_row", exc)
```

Printed:

```text
python 3.12.3
x_shape (1, 2)
W_shape (2, 2)
b_shape (2,)
y_shape (1, 2)
y (2.5, 2.0)
line 2.0 1.0
residuals [0.0, 0.0, 0.0, 0.0]
separated
(0.0, 0.0) -0.5
(0.0, 1.0) -0.5
(1.0, 0.0) 0.5
(1.0, 1.0) 0.5
gap 0.0 0.0
label_sums 0 2
bad_row each row of W must match the features
```

Tested with Python 3.12.3.

The first score is $$1 \cdot 2 + 0 \cdot 3 + 0.5 = 2.5$$. The second is $$0 \cdot 2 + 1 \cdot 3 - 1 = 2.0$$. A row of $$W$$ with three entries, against two features, raises before any product. That is the shape check: each axis has a name, and a silent extra column is a different map.

The line $$2x + 1$$ on $$x = 0, 1, 2, 3$$ comes back as weight 2, bias 1, residuals all 0. The map is the model. A stack on top of it would hide a weight you can read off the print.

The four separated scores are a cut on the first coordinate, bias $$-1/2$$. The two points with $$x = 0$$ score $$-0.5$$. The two with $$x = 1$$ score $$0.5$$. A threshold at 0 keeps the classes apart. Still one map.

XOR is the stop of the other kind. Label $$(0, 0)$$ and $$(1, 1)$$ as 0, and $$(1, 0)$$ and $$(0, 1)$$ as 1. For any $$a$$, $$b$$, and $$c$$,

$$
f(0,0) + f(1,1) = f(1,0) + f(0,1) = a + b + 2c
$$

The script prints that gap as 0 for two different maps. The labels sum to 0 on one pair and 2 on the other. No affine function matches both pairs.

[Goodfellow, Bengio, and Courville, chapter 6](https://www.deeplearningbook.org/contents/mlp.html) start from a linear model on $$x$$, and move to a transformed input $$\phi(x)$$ when that model cannot represent the target. Two linear maps in a row, with no bend between them, are still one map. [Why depth needs a nonlinearity between linear maps](/knowledge/why-depth-needs-a-nonlinearity) is that collapse.

Write the four shapes for a batch you actually have, with a name on each axis. If the residuals of $$Wx + b$$ are zero, or a threshold on the score separates the classes, stop at this map.
