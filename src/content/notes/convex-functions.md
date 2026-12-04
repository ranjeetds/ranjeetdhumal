---
title: "Convex functions: when a local minimum is the minimum"
metaTitle: "When a local minimum is the minimum"
description: "Convex functions: when a local minimum is the minimum, covering a chord test on a convex and a non-convex function, with a diagram and a short code check."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [optimization, convexity]
prerequisites:
  - "What a gradient is: the local slope of a loss"
objectives:
  - Test a chord on a square and on a two-well polynomial.
  - Compare the two critical points the quartic prints as minima.
furtherReading:
  - title: Boyd and Vandenberghe, Convex Optimization, sections 3.1.1 and 4.2.3
    href: https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf
  - title: Deep Learning, chapter 8, section 8.2.2
    href: https://www.deeplearningbook.org/contents/optimization.html
---

A function is convex when every chord sits on or above the graph. A local slope of zero is then enough to know you are at a minimum. What that slope is: [What a gradient is: the local slope of a loss](/knowledge/what-is-a-gradient).

$$
f(\theta x + (1-\theta) y) \le \theta f(x) + (1-\theta) f(y)
$$

Boyd and Vandenberghe, section 3.1.1, equation (3.1). For an unconstrained convex problem with a differentiable objective, section 4.2.3 reduces optimality to a zero gradient, equation (4.22):

$$
\nabla f(x) = 0
$$

The curves are the two functions in the script below, not a figure from Boyd or Goodfellow. Top: the chord of w squared from −2 to 2 sits on the endpoints and above the graph. Bottom: the chord between the two printed minima of w to the fourth minus 4 w squared plus w passes below the graph.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 372" class="h-auto w-full text-ink" role="img">
<text x="16" y="16" font-size="13" fill="currentColor">w squared</text>
<line x1="28" y1="26.4" x2="332" y2="26.4" stroke="var(--accent)" stroke-width="1.5"></line>
<polyline fill="none" stroke="currentColor" stroke-width="1.5" points="28.0,26.4 35.6,39.0 43.2,50.9 50.8,62.1 58.4,72.8 66.0,82.7 73.6,92.1 81.2,100.8 88.8,108.8 96.4,116.2 104.0,123.0 111.6,129.1 119.2,134.5 126.8,139.4 134.4,143.5 142.0,147.1 149.6,150.0 157.2,152.2 164.8,153.8 172.4,154.8 180.0,155.1 187.6,154.8 195.2,153.8 202.8,152.2 210.4,150.0 218.0,147.1 225.6,143.5 233.2,139.4 240.8,134.5 248.4,129.1 256.0,123.0 263.6,116.2 271.2,108.8 278.8,100.8 286.4,92.1 294.0,82.7 301.6,72.8 309.2,62.1 316.8,50.9 324.4,39.0 332.0,26.4"></polyline>
<text x="150" y="46" font-size="12" fill="var(--accent)">chord</text>
<text x="16" y="188" font-size="13" fill="currentColor">two wells</text>
<line x1="68.1" y1="349.6" x2="282.4" y2="295.6" stroke="var(--accent)" stroke-width="1.5"></line>
<polyline fill="none" stroke="currentColor" stroke-width="1.5" points="28.0,283.8 31.8,297.2 35.6,308.8 39.4,318.7 43.2,327.0 47.0,333.9 50.8,339.3 54.6,343.5 58.4,346.6 62.2,348.5 66.0,349.4 69.8,349.5 73.6,348.7 77.4,347.2 81.2,345.0 85.0,342.2 88.8,338.9 92.6,335.2 96.4,331.1 100.2,326.7 104.0,322.0 107.8,317.1 111.6,312.1 115.4,307.1 119.2,302.0 123.0,296.9 126.8,291.8 130.6,286.9 134.4,282.1 138.2,277.5 142.0,273.1 145.8,268.9 149.6,265.0 153.4,261.4 157.2,258.1 161.0,255.1 164.8,252.5 168.6,250.2 172.4,248.3 176.2,246.8 180.0,245.6 183.8,244.9 187.6,244.5 191.4,244.5 195.2,244.8 199.0,245.6 202.8,246.6 206.6,248.0 210.4,249.7 214.2,251.7 218.0,254.0 221.8,256.5 225.6,259.2 229.4,262.1 233.2,265.1 237.0,268.2 240.8,271.4 244.6,274.6 248.4,277.8 252.2,280.9 256.0,283.8 259.8,286.6 263.6,289.1 267.4,291.3 271.2,293.1 275.0,294.5 278.8,295.3 282.6,295.6 286.4,295.2 290.2,294.1 294.0,292.2 297.8,289.3 301.6,285.5 305.4,280.5 309.2,274.4 313.0,267.0 316.8,258.3 320.6,248.1 324.4,236.2 328.2,222.7 332.0,207.5"></polyline>
<line x1="175.2" y1="247.1" x2="175.2" y2="322.6" stroke="var(--signal)" stroke-dasharray="3 3"></line>
<circle cx="68.1" cy="349.6" r="3.5" fill="var(--accent)"></circle>
<circle cx="282.4" cy="295.6" r="3.5" fill="var(--accent)"></circle>
<text x="184" y="240" font-size="12" fill="var(--signal)">graph above chord</text>
</svg>

## The chord test

NumPy finds the roots of the derivative. The gap for the square is this identity, which is nonnegative for t between 0 and 1:

$$
t(1-t)(x-y)^2
$$

```python
import numpy as np

def square(w):
    return w * w

def gap_identity(x, y, t):
    mid = t * x + (1 - t) * y
    gap = t * square(x) + (1 - t) * square(y) - square(mid)
    identity = t * (1 - t) * (x - y) ** 2
    return gap, identity

for t in (0.0, 0.25, 0.5, 0.75, 1.0):
    gap, identity = gap_identity(-2.0, 2.0, t)
    print("square", "t", t, "gap", gap, "identity", identity)

def two_well(w):
    return w**4 - 4 * w**2 + w

def derivative(w):
    return 4 * w**3 - 8 * w + 1

def second(w):
    return 12 * w * w - 8

roots = np.roots([4.0, 0.0, -8.0, 1.0])
critical = sorted(float(root.real) for root in roots if abs(root.imag) < 1e-8)
mins = []
for w in critical:
    kind = "min" if second(w) > 0 else "max"
    print(
        "critical",
        f"{w:.6f}",
        "f",
        f"{two_well(w):.6f}",
        "f_prime",
        f"{derivative(w):.6e}",
        kind,
    )
    if kind == "min":
        mins.append(w)

left, right = mins
for t in (0.25, 0.5, 0.75):
    x = t * left + (1 - t) * right
    chord = t * two_well(left) + (1 - t) * two_well(right)
    value = two_well(x)
    print(
        "two_well",
        "t",
        t,
        "x",
        f"{x:.6f}",
        "f",
        f"{value:.6f}",
        "chord",
        f"{chord:.6f}",
        "chord_minus_f",
        f"{chord - value:.6f}",
    )
```

Printed:

```text
square t 0.0 gap 0.0 identity 0.0
square t 0.25 gap 3.0 identity 3.0
square t 0.5 gap 4.0 identity 4.0
square t 0.75 gap 3.0 identity 3.0
square t 1.0 gap 0.0 identity 0.0
critical -1.472998 f -5.444192 f_prime 1.776357e-15 min
critical 0.126000 f 0.062748 f_prime 0.000000e+00 max
critical 1.346997 f -2.618556 f_prime -1.776357e-15 min
two_well t 0.25 x 0.641999 f -0.836773 chord -3.324965 chord_minus_f -2.488192
two_well t 0.5 x -0.063000 f -0.078860 chord -4.031374 chord_minus_f -3.952514
two_well t 0.75 x -0.767999 f -2.779398 chord -4.737783 chord_minus_f -1.958386
```

Tested with Python 3.12.3 and NumPy 1.26.4.

## Check

On the square, the gap prints equal to the identity, and every printed gap is at least 0. On the quartic, `chord_minus_f` prints negative, so the graph is above the chord. The two points printed as `min` have values −5.444192 and −2.618556. The higher one is a local minimum and not the lowest value the script found.

## Pitfalls

| Mistake | What this run shows |
| --- | --- |
| Treat every flat point as the minimum | The script prints a `max` at 0.126000 with value 0.062748, between two minima. |
| Trust one chord | The square also matches the identity at the five values of t that were printed. One chord is a check, not the definition. |
| Carry the guarantee onto a neural loss | Goodfellow, Bengio, and Courville, section 8.2.2: any local minimum of a convex problem is global, and a neural net is named there as nonconvex. |

## Sources

Stephen Boyd and Lieven Vandenberghe. [Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf), section 3.1.1, equation (3.1), and section 4.2.3, equation (4.22).

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/optimization.html), chapter 8, section 8.2.2. MIT Press, 2016.

## Next

[Training loss curves and what the learning rate does](/knowledge/training-loss-curves)
