---
title: "Layer normalization: mean zero and variance one"
metaTitle: "Layer normalization"
description: "Layer normalization: mean zero and variance one, covering layer-norm of one vector, with one diagram, the formula, and a runnable snippet beside the check."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [normalization, scale]
objectives:
  - Normalize one vector to mean 0 and variance 1 by subtracting its mean and dividing by its standard deviation.
  - Show that changing one entry moves every normalized coordinate.
furtherReading:
  - title: "Layer Normalization"
    href: https://arxiv.org/abs/1607.06450
  - title: "How to keep a deep stack trainable"
    href: /knowledge/trainable-deep-stack
---

Layer normalization rewrites one vector. The mean and the spread come from that vector's own entries, not from a column of the dataset and not from the other rows in a batch. [Ba, Kiros, and Hinton](https://arxiv.org/abs/1607.06450) divide by $$H$$, the number of units in the layer.

$$
\mu = \frac{1}{H}\sum_{i=1}^{H} a_i
\qquad
\sigma = \sqrt{\frac{1}{H}\sum_{i=1}^{H}(a_i - \mu)^2}
\qquad
z_i = \frac{a_i - \mu}{\sigma}
$$

Take $$a = (1, 3, 5, 7)$$. Then $$\mu = 4$$ and the sum of squared deviations is 20, so the variance with divisor 4 is 5 and $$\sigma = \sqrt{5}$$. The same sum divided by 3 is a different number. The normalized entries have mean 0 and variance 1.

<figure class="not-prose" style="margin:1.25rem 0;max-width:100%">
<svg viewBox="0 0 360 220" role="img" aria-label="Four raw bars at 1, 3, 5, and 7, with a mean line at 4. Below, the normalized bars at -1.3416, -0.4472, 0.4472, and 1.3416 around zero." style="width:100%;height:auto;display:block">
<text x="8" y="16" fill="currentColor" font-size="13">raw</text>
<line x1="56" y1="78" x2="340" y2="78" stroke="var(--line-strong)"></line>
<line x1="56" y1="54" x2="340" y2="54" stroke="var(--signal)" stroke-dasharray="3 3"></line>
<text x="8" y="58" fill="currentColor" font-size="11">4</text>
<rect x="70" y="72" width="28" height="6" fill="var(--accent)"></rect>
<rect x="140" y="60" width="28" height="18" fill="var(--accent)"></rect>
<rect x="210" y="48" width="28" height="30" fill="var(--accent)"></rect>
<rect x="280" y="36" width="28" height="42" fill="var(--accent)"></rect>
<text x="84" y="96" text-anchor="middle" fill="currentColor" font-size="12">1</text>
<text x="154" y="96" text-anchor="middle" fill="currentColor" font-size="12">3</text>
<text x="224" y="96" text-anchor="middle" fill="currentColor" font-size="12">5</text>
<text x="294" y="96" text-anchor="middle" fill="currentColor" font-size="12">7</text>
<text x="8" y="124" fill="currentColor" font-size="13">normalized</text>
<line x1="56" y1="168" x2="340" y2="168" stroke="var(--line-strong)"></line>
<rect x="70" y="168" width="28" height="24.1" fill="var(--danger)"></rect>
<rect x="140" y="168" width="28" height="8" fill="var(--danger)"></rect>
<rect x="210" y="160" width="28" height="8" fill="var(--accent)"></rect>
<rect x="280" y="143.9" width="28" height="24.1" fill="var(--accent)"></rect>
<text x="84" y="206" text-anchor="middle" fill="currentColor" font-size="11">-1.3416</text>
<text x="154" y="190" text-anchor="middle" fill="currentColor" font-size="11">-0.4472</text>
<text x="224" y="154" text-anchor="middle" fill="currentColor" font-size="11">0.4472</text>
<text x="294" y="138" text-anchor="middle" fill="currentColor" font-size="11">1.3416</text>
</svg>
<figcaption style="margin-top:0.4rem;color:var(--ink-muted);font-size:0.875rem">The dashed line is the raw mean, 4. The lower row is the normalized vector around 0. Numbers are the script's.</figcaption>
</figure>

Subtracting 4 first gives $$(-3, -1, 1, 3)$$. Those four numbers still have spread $$\sqrt{5}$$. Dividing by that spread is the whole remaining change. The shape is the same; the variance becomes 1.

```python
import math

def layer_norm(values):
    h = len(values)
    mu = sum(values) / h
    var = sum((v - mu) ** 2 for v in values) / h
    if var == 0.0:
        return mu, var, 0.0, [0.0] * h
    sigma = math.sqrt(var)
    return mu, var, sigma, [(v - mu) / sigma for v in values]

def fmt(values):
    return "[" + ", ".join(f"{v:.4f}" for v in values) + "]"

base = [1.0, 3.0, 5.0, 7.0]
mu, var, sigma, z = layer_norm(base)
unbiased = sum((v - mu) ** 2 for v in base) / (len(base) - 1)
z_mu = sum(z) / len(z)
z_var = sum((v - z_mu) ** 2 for v in z) / len(z)
print(f"centered {fmt([v - mu for v in base])}")
print(f"sum of squares {sum((v - mu) ** 2 for v in base):.4f}")
print(f"mu {mu:.4f} var {var:.4f} sigma {sigma:.4f}")
print(f"unbiased var {unbiased:.4f}")
print(f"z {fmt(z)}")
print(f"z mean {z_mu:.6e} z var {z_var:.6f}")

bumped = [1.0, 3.0, 5.0, 15.0]
_, _, _, z_bumped = layer_norm(bumped)
print(f"bumped z {fmt(z_bumped)}")

equal = [3.0, 3.0, 3.0, 3.0]
_, equal_var, _, z_equal = layer_norm(equal)
print(f"equal var {equal_var:.1f} z {fmt(z_equal)}")
```

Tested with Python 3.12.3.

The script prints `var 5.0000`, `unbiased var 6.6667`, `sigma 2.2361`, and `z mean 0.000000e+00 z var 1.000000`.

Change the last entry from 7 to 15 and every normalized coordinate moves. The script prints `[-0.9285, -0.5571, -0.1857, 1.6713]`. The entries I did not edit moved because the mean and the spread moved. Layer norm mixes the coordinates through those two statistics.

If every entry is equal, $$\sigma$$ is 0. The script prints variance 0 and a vector of zeros, and it does not divide.

The paper then multiplies by a learned gain and adds a learned bias. Those two parameters can put a scale back. The vector above is the scale fix, with gain 1 and bias 0. A block that uses this rewrite on a residual sum is [How to keep a deep stack trainable](/knowledge/trainable-deep-stack).

I would normalize a four-entry vector by hand, including the choice of $$H$$ versus $$H - 1$$, and only then call a library. A column mean fit on the whole table is a different operation, on a different set of numbers.
