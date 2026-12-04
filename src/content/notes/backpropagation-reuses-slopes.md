---
title: "Backpropagation reuses a slope instead of recomputing it"
metaTitle: "Backpropagation reuses a shared slope"
description: "Backpropagation reuses a slope instead of recomputing it, covering naming the reused factor without redoing the numbers, with one diagram and runnable code."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [backpropagation, gradients]
prerequisites:
  - "What a gradient is: the local slope of a loss"
objectives:
  - Name the single upstream factor shared by every weight in one unit.
  - Multiply that factor by each input, and by 1 for the bias.
furtherReading:
  - title: "Backpropagation on a small graph you can compute by hand"
    href: /knowledge/backpropagation-worked-example
  - title: "Deep Learning, chapter 6"
    href: https://www.deeplearningbook.org/contents/mlp.html
  - title: "Learning representations by back-propagating errors"
    href: https://doi.org/10.1038/323533a0
---

[Goodfellow, Bengio, and Courville, section 6.5](https://www.deeplearningbook.org/contents/mlp.html), describe back-propagation as filling a table of intermediate gradients, one slot per node, so a shared subexpression is not recomputed. They identify that table-filling with dynamic programming. The slot on this page is one number, g.

For a linear unit z = w · x + b and a squared loss,

$$
g = \frac{\partial L}{\partial z} = 2(z - y), \qquad \frac{\partial L}{\partial w_i} = g\, x_i, \qquad \frac{\partial L}{\partial b} = g
$$

g is computed once. Each weight is then a multiply. The bias is the same g, because its input is 1.

```mermaid
flowchart TB
  g[slope g computed once] --> w1[g times x1]
  g --> w2[g times x2]
  g --> w3[g times x3]
  g --> bias[g times 1]
```

These numbers are not the four-node ReLU graph. That graph, with its own arithmetic, is [Backpropagation on a small graph you can compute by hand](/knowledge/backpropagation-worked-example). [Rumelhart, Hinton, and Williams](https://doi.org/10.1038/323533a0) is the 1986 paper that put this backward pass into wide use. The factoring above is the later book’s account of why the pass stores a node.

## One call, three multiplies

x = (2, −1, 0.5), w = (0.25, 1, −2), b = 0, y = 0.

```python
import sys

print("python", sys.version.split()[0])

calls = 0

def upstream(z, y):
    global calls
    calls += 1
    return 2.0 * (z - y)

x = (2.0, -1.0, 0.5)
w = (0.25, 1.0, -2.0)
b = 0.0
y = 0.0
z = sum(wi * xi for wi, xi in zip(w, x)) + b
loss = (z - y) ** 2
g = upstream(z, y)
grad_w = tuple(g * xi for xi in x)
grad_b = g * 1.0
print("z", z, "loss", loss, "g", g)
print("grad_w", grad_w, "grad_b", grad_b)
print("upstream_calls", calls)
```

Printed:

```text
python 3.12.3
z -1.5 loss 2.25 g -3.0
grad_w (-6.0, 3.0, -1.5) grad_b -3.0
upstream_calls 1
```

Tested with Python 3.12.3.

| Leaf | Multiplied by | Printed gradient |
| --- | --- | --- |
| w1 | 2 | −6 |
| w2 | −1 | 3 |
| w3 | 0.5 | −1.5 |
| b | 1 | −3 |

`upstream_calls 1` is the whole claim. Recomputing 2(z − y) inside the loop would print the same products and a count of 4. The products are not the saving. The count is.

## How I'd learn it

Add a fourth input to `x` and to `w`, and one more factor in the tuple. `upstream_calls` should still print 1. If it prints 4, the new weight called `upstream` itself, and the point of the page is gone. The numeric ReLU graph stays on the other page. Do not copy it in to make this one look complete.
