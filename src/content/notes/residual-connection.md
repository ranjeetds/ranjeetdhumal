---
title: "Residual connections: y equals x plus f(x)"
metaTitle: "Residual connections"
description: "Residual connections: y equals x plus f(x), covering the residual equation, with a diagram, the formula, and runnable code in practice before the pitfalls."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
tags: [residual, architecture]
objectives:
  - Write a residual step as input plus a change.
  - Say what the skip path preserves for the gradient.
---

A residual block writes a change and adds it to the input it was given.

$$
\mathbf{y} = \mathcal{F}(\mathbf{x}, \{W_i\}) + \mathbf{x}
$$

That is equation (1) of [He, Zhang, Ren, and Sun, Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385). $$\mathcal{F}$$ is the stacked layers. The second term is the input, carried around those layers on a shortcut. If $$\mathcal{F}$$ returns zeros, $$\mathbf{y}$$ equals $$\mathbf{x}$$. The identity is available by leaving the change at zero.

<figure class="diagram not-prose">
<svg viewBox="0 0 340 108" role="img" aria-label="x splits into a skip path and a block F. The paths meet at a plus sign, which writes y." font-family="ui-sans-serif, system-ui, sans-serif">
<rect x="8" y="40" width="48" height="36" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="32" y="63" text-anchor="middle" fill="currentColor" font-size="16">x</text>
<path d="M56 58 H96 V24 H124" fill="none" stroke="currentColor" stroke-width="1.5"></path>
<path d="M96 58 H214" fill="none" stroke="currentColor" stroke-width="1.5"></path>
<rect x="124" y="6" width="64" height="36" rx="6" fill="var(--surface)" stroke="var(--accent)"></rect>
<text x="156" y="29" text-anchor="middle" fill="currentColor" font-size="16">F</text>
<path d="M188 24 H214 V58" fill="none" stroke="currentColor" stroke-width="1.5"></path>
<text x="150" y="78" text-anchor="middle" fill="currentColor" font-size="12">skip carries x</text>
<circle cx="230" cy="58" r="14" fill="var(--surface)" stroke="var(--line-strong)"></circle>
<text x="230" y="63" text-anchor="middle" fill="currentColor" font-size="16">+</text>
<path d="M244 58 H268" fill="none" stroke="currentColor" stroke-width="1.5"></path>
<rect x="268" y="40" width="48" height="36" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="292" y="63" text-anchor="middle" fill="currentColor" font-size="16">y</text>
</svg>
<figcaption>Equation (1). F computes the change. The lower path adds x back.</figcaption>
</figure>

On a vector the add is coordinate-wise. Differentiate equation (1) and the shortcut contributes 1:

$$
\frac{\partial y}{\partial x} = 1 + \frac{\partial F}{\partial x}
$$

The script checks both claims. The first stack is linear, so the slope is the value. Each plain step multiplies by $$1/5$$. Each residual step multiplies by $$1 + 1/5$$. Three plain steps leave $$1/125$$. Three residual steps leave $$216/125$$. The second stack uses a flat change, $$\sigma(0.05 x)$$, and a central difference at $$x = 4$$.

```python
import math
import sys
from fractions import Fraction

print("python", sys.version.split()[0])

x = [2, -4, 1]
change = [1, 0, -1]
print("y", [a + b for a, b in zip(x, change)])
print("identity", [a + b for a, b in zip(x, [0, 0, 0])])


def stack(value, layers, residual):
    step = Fraction(1, 5)
    for _ in range(layers):
        delta = step * value
        value = (value + delta) if residual else delta
    return value


start = Fraction(1)
plain = stack(start, 3, False)
residual = stack(start, 3, True)
print("plain", plain, float(plain))
print("residual", residual, float(residual))


def flat(value):
    return 1 / (1 + math.exp(-0.05 * value))


def central(fn, value):
    h = 1e-6
    return (fn(value + h) - fn(value - h)) / (2 * h)


point = 4.0
print("sigmoid_plain", format(flat(point), ".6f"), format(central(flat, point), ".6f"))
print(
    "sigmoid_residual",
    format(point + flat(point), ".6f"),
    format(central(lambda value: value + flat(value), point), ".6f"),
)


def add(left, right):
    if len(left) != len(right):
        raise ValueError("lengths " + str(len(left)) + " and " + str(len(right)))
    return [a + b for a, b in zip(left, right)]


try:
    add([1, 2], [1, 2, 3])
except ValueError as exc:
    print("mismatch", exc)
```

Printed:

```text
python 3.12.3
y [3, -4, 0]
identity [2, -4, 1]
plain 1/125 0.008
residual 216/125 1.728
sigmoid_plain 0.549834 0.012376
sigmoid_residual 4.549834 1.012376
mismatch lengths 2 and 3
```

Tested with Python 3.12.3.

`y` is `[2, -4, 1]` plus `[1, 0, -1]`. `identity` is that input plus zeros, so the output is the input. The printed sigmoid slopes are 0.012376 through the flat change and 1.012376 through the change plus the skip. At six decimals the second is the first plus 1, which is the derivative of equation (1) at this point. The forward values match the same way: 4.549834 is 4 plus 0.549834.

Equation (2) in the paper is the add when the widths differ:

$$
\mathbf{y} = \mathcal{F}(\mathbf{x}, \{W_i\}) + W_s \mathbf{x}
$$

$$W_s$$ is a learned projection for a change of width. A length mismatch in the script raises `lengths 2 and 3`.

The abstract reports residual nets up to 152 layers, and an ensemble at 3.57% error on the ImageNet test set. They also report that training error rose as plain networks got deeper. The shortcut is the structure they trained instead. A block can still add a change that ruins the representation. The plus sign makes "add nothing" a setting the optimizer can reach.

[The residual stream is what a transformer block edits](/knowledge/residual-stream) is this add, used as the stream a block writes onto. [One transformer block: attention, residual, and norm](/knowledge/transformer-block) places the add after attention and again after the position-wise layer.

Set the change to zeros on paper. The output has to equal the input, which is the `identity` line. Then compute $$(1/5)^3$$ and $$(6/5)^3$$ and match 0.008 and 1.728.
