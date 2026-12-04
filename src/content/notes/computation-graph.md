---
title: "A neural network as a computation graph"
metaTitle: "A neural network as a computation graph"
description: "A neural network as a computation graph, covering a three-node graph of the forward pass, with a diagram, the formula, and a short example you can run yourself."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [networks, computation]
prerequisites:
  - "A neuron: weighted sum, bias, and activation"
objectives:
  - Name the input, the unit, and the loss as three nodes.
  - Evaluate that graph on one vector.
  - Say which parameters a training step is allowed to change.
furtherReading:
  - title: "A neuron: weighted sum, bias, and activation"
    href: /knowledge/neuron-weighted-sum
  - title: "Why depth needs a nonlinearity between linear maps"
    href: /knowledge/why-depth-needs-a-nonlinearity
  - title: "Deep Learning, chapter 6"
    href: https://www.deeplearningbook.org/contents/mlp.html
---

Forward evaluation walks a graph of variables from the inputs to the loss. [Goodfellow, Bengio, and Courville, section 6.5.1](https://www.deeplearningbook.org/contents/mlp.html), use one node per variable. This page has three: the input, the unit, and the loss.

```mermaid
flowchart LR
  x[input x] --> a[unit output a]
  a --> L[loss L]
```

The middle node is the unit from [A neuron: weighted sum, bias, and activation](/knowledge/neuron-weighted-sum). This page does not reopen the sigmoid slope or the row layout of W. Here the unit is a ReLU, and the loss is squared error:

$$
a = \mathrm{ReLU}(w \cdot x + b), \qquad L = (a - y)^{2}
$$

x and y are data. w and b are parameters the unit reads. A later step changes w and b and does not add a node.

## One evaluation

x = (1, −1), w = (0.5, 0.5), b = 0.5, y = 0. The weighted sum is the bias, because the two products cancel. ReLU leaves it alone. The loss is the square of 0.5.

```python
import sys

print("python", sys.version.split()[0])

def unit(x, w, b):
    z = sum(wi * xi for wi, xi in zip(w, x)) + b
    return z if z > 0.0 else 0.0

x = (1.0, -1.0)
w = (0.5, 0.5)
b = 0.5
y = 0.0
a = unit(x, w, b)
loss = (a - y) ** 2
print("input", x)
print("unit", a)
print("loss", loss)
```

Printed:

```text
python 3.12.3
input (1.0, -1.0)
unit 0.5
loss 0.25
```

Tested with Python 3.12.3.

| Node | Printed value |
| --- | --- |
| input | (1.0, −1.0) |
| unit | 0.5 |
| loss | 0.25 |

If the middle line is not 0.5, the cancellation failed and the graph you evaluated is not this one. Stacking another linear map on a, and why the ReLU stops that stack from collapsing, is [Why depth needs a nonlinearity between linear maps](/knowledge/why-depth-needs-a-nonlinearity).

## How I'd learn it

Cover the printed table. Write the three numbers from the formula, including the cancellation 0.5 · 1 + 0.5 · (−1) = 0. Then uncover the table. The graph is doing its job when those three lines are the only things you needed.
