---
title: "The chain rule: multiplying slopes through two functions"
metaTitle: "The chain rule for two functions"
description: "The chain rule: multiplying slopes through two functions, covering the product of two scalar derivatives, with a step-through figure and a short code check."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [chain-rule, derivatives]
prerequisites:
  - "What a gradient is: the local slope of a loss"
objectives:
  - Multiply two scalar derivatives.
  - Match that product to the derivative of the expanded polynomial.
furtherReading:
  - title: Deep Learning, chapter 6, section 6.5.2
    href: https://www.deeplearningbook.org/contents/mlp.html
---

A derivative is a local slope. [What a gradient is: the local slope of a loss](/knowledge/what-is-a-gradient) is that fact for one function. Through two functions the slopes multiply.

$$
\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}
$$

The two functions in the product are

$$
u = 3x + 1, \qquad y = u^2
$$

Goodfellow, Bengio, and Courville set the same composition up in section 6.5.2: an outer function of an inner function. The three pictures are the script at x = 2, not a figure from the book. Walking that product backward through a graph, without redoing this arithmetic, is [Backpropagation reuses a slope instead of recomputing it](/knowledge/backpropagation-reuses-slopes).

  
At x = 2 the inner slope du/dx is 3, and u is 7.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 120" class="h-auto w-full text-ink" role="img">
<rect x="16" y="40" width="88" height="44" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="148" y="40" width="88" height="44" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="280" y="40" width="64" height="44" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="60" y="66" text-anchor="middle" font-size="14" fill="currentColor">x = 2</text>
<text x="192" y="66" text-anchor="middle" font-size="14" fill="currentColor">u = 7</text>
<text x="312" y="66" text-anchor="middle" font-size="14" fill="var(--ink-faint)">y</text>
<line x1="104" y1="62" x2="148" y2="62" stroke="var(--accent)" stroke-width="1.5"></line>
<text x="126" y="32" text-anchor="middle" font-size="12" fill="var(--accent)">du/dx = 3</text>
<line x1="236" y1="62" x2="280" y2="62" stroke="var(--line-strong)"></line>
<text x="258" y="32" text-anchor="middle" font-size="12" fill="var(--ink-faint)">dy/du</text>
</svg>
  
  
At u = 7 the outer slope dy/du is 14.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 120" class="h-auto w-full text-ink" role="img">
<rect x="16" y="40" width="88" height="44" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="148" y="40" width="88" height="44" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="280" y="40" width="64" height="44" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="60" y="66" text-anchor="middle" font-size="14" fill="currentColor">x = 2</text>
<text x="192" y="66" text-anchor="middle" font-size="14" fill="currentColor">u = 7</text>
<text x="312" y="66" text-anchor="middle" font-size="14" fill="currentColor">y</text>
<line x1="104" y1="62" x2="148" y2="62" stroke="var(--line-strong)"></line>
<text x="126" y="32" text-anchor="middle" font-size="12" fill="var(--ink-faint)">du/dx = 3</text>
<line x1="236" y1="62" x2="280" y2="62" stroke="var(--accent)" stroke-width="1.5"></line>
<text x="258" y="32" text-anchor="middle" font-size="12" fill="var(--accent)">dy/du = 14</text>
</svg>
  
  
The product 14 times 3 is 42, and the expanded derivative is 42.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 120" class="h-auto w-full text-ink" role="img">
<rect x="16" y="36" width="88" height="40" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="136" y="36" width="88" height="40" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="256" y="36" width="88" height="40" rx="6" fill="var(--raised)" stroke="var(--accent)" stroke-width="1.5"></rect>
<text x="60" y="62" text-anchor="middle" font-size="14" fill="currentColor">3</text>
<text x="180" y="62" text-anchor="middle" font-size="14" fill="currentColor">14</text>
<text x="300" y="62" text-anchor="middle" font-size="14" fill="currentColor">42</text>
<text x="112" y="66" text-anchor="middle" font-size="16" fill="var(--accent)">×</text>
<text x="230" y="66" text-anchor="middle" font-size="16" fill="var(--accent)">=</text>
<text x="180" y="100" text-anchor="middle" font-size="12" fill="var(--ink-faint)">expanded derivative at x = 2 is 42</text>
</svg>
  

## The product

Standard library only. The expanded form, and its derivative, are

$$
y = (3x+1)^2 = 9x^2 + 6x + 1, \qquad \frac{dy}{dx} = 18x + 6
$$

```python
def slopes(x):
    u = 3 * x + 1
    dy_du = 2 * u
    du_dx = 3
    expanded = 18 * x + 6
    return u, dy_du, du_dx, dy_du * du_dx, expanded

x = 2
u, dy_du, du_dx, product, expanded = slopes(x)
print("x", x)
print("u", u)
print("dy_du", dy_du)
print("du_dx", du_dx)
print("product", product)
print("expanded", expanded)
```

Printed:

```text
x 2
u 7
dy_du 14
du_dx 3
product 42
expanded 42
```

Tested with Python 3.12.3.

## Check

14 times 3 is 42, and `expanded` prints 42. The two routes agree at the printed value of x, which is 2.

## Pitfalls

| Mistake | What the product does |
| --- | --- |
| Add the slopes | 14 + 3 is 17. The rule multiplies. The script prints 42. |
| Drop a zero factor | A factor of 0 makes the whole product 0. Nothing upstream of that factor gets a slope. |
| Treat a matching product as a small loss | 42 is a slope at one point. The loss is a different number. A numeric check of an implementation is [A finite difference checks a gradient](/knowledge/finite-difference-gradient-check). |

## Sources

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/mlp.html), chapter 6, section 6.5.2. MIT Press, 2016.

## Next

[Backpropagation reuses a slope instead of recomputing it](/knowledge/backpropagation-reuses-slopes)
