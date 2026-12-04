---
title: "Dead ReLU: a negative input and a zero local slope"
metaTitle: "Dead ReLU and a zero slope"
description: "Dead ReLU: a negative input and a zero local slope, covering a negative input whose local slope is zero, with a step-through figure and a short code check."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [gradients, optimization]
objectives:
  - Compute the ReLU slope on a negative input, at zero, and on a positive input.
  - Show a gradient step that stays put while that slope is zero.
furtherReading:
  - title: "Deep Learning, chapter 6"
    href: https://www.deeplearningbook.org/contents/mlp.html
  - title: "What a gradient is: the local slope of a loss"
    href: /knowledge/what-is-a-gradient
  - title: "The chain rule: multiplying slopes through two functions"
    href: /knowledge/chain-rule
---

A gradient step is the learning rate times a local slope. On a ReLU, a negative pre-activation has slope zero, so the weights that feed that unit stay where they are. [What a gradient is: the local slope of a loss](/knowledge/what-is-a-gradient) is the slope in general. This page is the bend that contributes a zero.

$$
h = \max(0, z)
\qquad
\frac{\partial h}{\partial z} =
\begin{cases}
1 & z > 0 \\
0 & z \le 0
\end{cases}
$$

I take the slope at zero to be zero. A unit sitting on the kink does not step either.

<figure class="not-prose" style="margin:1.25rem 0;max-width:100%">
<svg viewBox="0 0 360 180" role="img" aria-label="ReLU is flat for negative z and rises with slope 1 for positive z. The dead example sits at z equals -3.5. The live example sits at z equals 1.1." style="width:100%;height:auto;display:block">
<line x1="48" y1="28" x2="48" y2="148" stroke="var(--line-strong)"></line>
<line x1="48" y1="148" x2="332" y2="148" stroke="var(--line-strong)"></line>
<line x1="48" y1="140" x2="230" y2="140" stroke="var(--accent)" stroke-width="2"></line>
<line x1="230" y1="140" x2="320" y2="50" stroke="var(--accent)" stroke-width="2"></line>
<circle cx="72.5" cy="140" r="5" fill="var(--danger)"></circle>
<circle cx="279.5" cy="90.5" r="5" fill="var(--signal)"></circle>
<text x="78" y="128" fill="currentColor" font-size="12">z = -3.5, slope 0</text>
<text x="196" y="68" fill="currentColor" font-size="12">z = 1.1, slope 1</text>
<text x="324" y="162" fill="currentColor" font-size="12">z</text>
<text x="16" y="24" fill="currentColor" font-size="12">h</text>
</svg>
<figcaption style="margin-top:0.4rem;color:var(--ink-muted);font-size:0.875rem">The flat segment is the dead side. Both marked inputs are the ones the script steps.</figcaption>
</figure>

One unit, one row. The loss is half the squared miss. The update multiplies by the ReLU slope, so a negative $$z$$ removes it. The chain that carries this factor is [The chain rule: multiplying slopes through two functions](/knowledge/chain-rule).

$$
z = wx + b
\qquad
L = \tfrac{1}{2}(h - y)^2
\qquad
\frac{\partial L}{\partial w} = (h - y)\,\frac{\partial h}{\partial z}\,x
$$

The row below is $$x = 2$$, $$y = 1$$, learning rate 0.1.

```python
def relu(z):
    return z if z > 0.0 else 0.0

def relu_slope(z):
    # At zero the subgradient is 0, so the kink does not step.
    return 1.0 if z > 0.0 else 0.0

def step(w, b, x, target, lr):
    z = w * x + b
    h = relu(z)
    slope = relu_slope(z)
    miss = h - target
    return z, h, slope, w - lr * miss * slope * x, b - lr * miss * slope

x, target, lr = 2.0, 1.0, 0.1
starts = (("dead", -1.5, -0.5), ("alive", 0.8, -0.5), ("kink", 0.25, -0.5))
for name, w, b in starts:
    z, h, slope, w2, b2 = step(w, b, x, target, lr)
    print(
        f"{name} z={z:.4f} h={h:.4f} slope={slope:.0f} "
        f"w {w:.4f} -> {w2:.4f} b {b:.4f} -> {b2:.4f}"
    )

w, b = -1.5, -0.5
for _ in range(8):
    _, _, _, w, b = step(w, b, x, target, lr)
print(f"after 8 dead steps w={w:.4f} b={b:.4f}")
```

Tested with Python 3.12.3.

| Start | z | Slope | Weights after one step |
| --- | --- | --- | --- |
| dead, w = -1.5, b = -0.5 | -3.5 | 0 | unchanged |
| alive, w = 0.8, b = -0.5 | 1.1 | 1 | w = 0.78, b = -0.51 |
| kink, z = 0 | 0 | 0 | unchanged |

Eight further steps from the dead start print `w=-1.5000 b=-0.5000`. A larger learning rate multiplies the same zero.

When a unit looks stuck, I print `z` and the slope before I touch the learning rate. A negative `z` is this page. If `z` is positive, the ReLU slope is 1, so a small step is a small $$(h - y) x$$. That is a different knob. Goodfellow, Bengio, and Courville treat the rectified linear unit in [chapter 6](https://www.deeplearningbook.org/contents/mlp.html).
