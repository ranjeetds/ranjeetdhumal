---
title: "What a gradient is: the local slope of a loss"
metaTitle: "What a gradient is"
description: "What a gradient is: the local slope of a loss, covering the local slope of a scalar loss, with a diagram, the formula, and a short example you can run yourself."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
tags: [gradients, derivatives]
objectives:
  - Read a gradient as a local linear approximation.
  - Say why a large step can leave the region the gradient described.
---

For one input, the derivative is the slope at that point. It scales a small step. I use the square of (w − 3), whose slope is twice (w − 3). [When to use a derivative instead of a lookup table](/guides/when-to-use-a-derivative) is the choice of tool. The numeric check is the next note.

$$
f(w)=(w-3)^2,\qquad f'(w)=2(w-3)
$$

$$
f(w+\varepsilon)\approx f(w)+\varepsilon f'(w)
$$

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Slope, then a step</p>
<div class="min-w-0 px-3 py-4">
<div>
<svg viewBox="0 0 320 188" class="h-auto w-full text-ink"><line x1="28" y1="152" x2="300" y2="152" stroke="var(--line-strong)"></line><polyline fill="none" stroke="currentColor" stroke-width="2" points="28.0,32.0 50.3,68.7 72.7,98.7 95.0,122.0 117.3,138.7 139.7,148.7 162.0,152.0 184.3,148.7 206.7,138.7 229.0,122.0 251.3,98.7 273.7,68.7 296.0,32.0"></polyline><circle cx="162" cy="152" r="4" fill="var(--accent)"></circle><text x="162" y="172" text-anchor="middle" fill="var(--accent)" font-size="12">w = 3</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">The loss is 0 at w = 3. That is the bottom of this curve.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 188" class="h-auto w-full text-ink"><line x1="28" y1="152" x2="300" y2="152" stroke="var(--line-strong)"></line><polyline fill="none" stroke="currentColor" stroke-width="2" points="28.0,32.0 50.3,68.7 72.7,98.7 95.0,122.0 117.3,138.7 139.7,148.7 162.0,152.0 184.3,148.7 206.7,138.7 229.0,122.0 251.3,98.7 273.7,68.7 296.0,32.0"></polyline><line x1="28" y1="45.3" x2="117.3" y2="152" stroke="var(--accent)" stroke-width="2"></line><circle cx="72.7" cy="98.7" r="4" fill="var(--accent)"></circle><text x="78" y="88" fill="var(--accent)" font-size="12">slope −4</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">At w = 1 the slope is −4. The tangent meets the curve only there.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 220" class="h-auto w-full text-ink"><line x1="28" y1="152" x2="300" y2="152" stroke="var(--line-strong)"></line><polyline fill="none" stroke="currentColor" stroke-width="2" points="28.0,32.0 50.3,68.7 72.7,98.7 95.0,122.0 117.3,138.7 139.7,148.7 162.0,152.0 184.3,148.7 206.7,138.7 229.0,122.0 251.3,98.7 273.7,68.7 296.0,32.0"></polyline><line x1="72.7" y1="98.7" x2="162" y2="205.3" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"></line><circle cx="162" cy="152" r="4" fill="currentColor"></circle><text x="170" y="148" fill="currentColor" font-size="12">curve 0</text><text x="170" y="208" fill="var(--accent)" font-size="12">line −4</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">A step of 2 from w = 1 lands at 0 on the curve. The line says −4.</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  W[Value of w] --> D[Derivative at that point]
  D --> A[Add epsilon times the slope]
  A --> C[Compare with the curve]
```

```python
import sys

print("python", sys.version.split()[0])


def f(w):
    return (w - 3) ** 2


def slope(w):
    return 2 * (w - 3)


w = 1.0
print("w", w)
print("f", f(w))
print("slope", slope(w))
for epsilon in (0.5, 2.0):
    actual = f(w + epsilon)
    approx = f(w) + epsilon * slope(w)
    print("epsilon", epsilon)
    print("actual", actual)
    print("approx", approx)
    print("gap", actual - approx)
print("slope_at_3", slope(3.0))
```

Printed:

```text
python 3.12.3
w 1.0
f 4.0
slope -4.0
epsilon 0.5
actual 2.25
approx 2.0
gap 0.25
epsilon 2.0
actual 0.0
approx -4.0
gap 4.0
slope_at_3 0.0
```

Tested with Python 3.12.3.

## Check

| Step from w = 1 | Curve | Straight line | Gap |
| --- | --- | --- | --- |
| epsilon 0.5 | 2.25 | 2.0 | 0.25 |
| epsilon 2 | 0.0 | −4.0 | 4.0 |

At w = 3 the slope is 0.0. Goodfellow calls that a critical point: a minimum, a maximum, or a saddle. The slope does not say which.

## Pitfalls

The line is a local fact. A step of 0.5 stays close. A step of 2 leaves the region the slope described, and the line goes negative while this loss cannot. A zero slope is not, by itself, a certificate that you have the minimum.

## Sources

- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/numerical.html), chapter 4, Numerical Computation. MIT Press, 2016. The derivative is the slope at the point, and a small step scales by that slope.

## Next

[A finite difference checks a gradient](/knowledge/finite-difference-gradient-check)
