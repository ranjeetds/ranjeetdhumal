---
title: "Constrained optimization: the penalty is part of the problem"
metaTitle: "Constrained optimization and penalties"
description: "Constrained optimization: the penalty is part of the problem, covering a penalty term added to the loss on one variable, with one diagram and runnable code."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
tags: [optimization, constraints]
objectives:
    - Write a constraint as part of the problem, beside the objective.
    - Distinguish a penalty from a constraint that actually binds.
---

I add the penalty before I step. On one variable the loss is the square of (w − 3), and the penalty is λ times w squared. The problem I actually solve is the sum. [L2 regularization: the second term in the training objective](/knowledge/l2-regularization) is that second term in a training objective. Here λ is 1, and the minimum moves.

$$
L(w)+\lambda g(w)=(w-3)^2+\lambda w^2
$$

$$
\frac{d}{dw}\bigl[(w-3)^2+\lambda w^2\bigr]=2(w-3)+2\lambda w
$$

Set the derivative to zero and the minimizer is 3 / (1 + λ).

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Where one step goes</p>
<div class="min-w-0 px-3 py-4">
<div>
<svg viewBox="0 0 320 208" class="h-auto w-full text-ink"><polyline fill="none" stroke="currentColor" stroke-width="2" points="32.0,108.0 57.6,117.4 83.2,125.5 108.8,132.4 134.4,138.0 160.0,142.4 185.6,145.5 211.2,147.4 236.8,148.0 262.4,147.4 288.0,145.5"></polyline><line x1="32" y1="168" x2="288" y2="168" stroke="var(--line-strong)"></line><line x1="134.4" y1="168" x2="160" y2="168" stroke="var(--accent)" stroke-width="3"></line><polygon points="160,163 169,168 160,173" fill="var(--accent)"></polygon><text x="236.8" y="164" text-anchor="middle" fill="currentColor" font-size="12">3</text><text x="160" y="192" text-anchor="middle" fill="var(--accent)" font-size="12">2.25</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">Without the penalty, a step of 0.125 from 2 moves to 2.25.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 208" class="h-auto w-full text-ink"><polyline fill="none" stroke="currentColor" stroke-width="2" points="32.0,108.0 57.6,117.4 83.2,125.5 108.8,132.4 134.4,138.0 160.0,142.4 185.6,145.5 211.2,147.4 236.8,148.0 262.4,147.4 288.0,145.5"></polyline><polyline fill="none" stroke="var(--accent)" stroke-width="2" points="32.0,98.0 57.6,101.8 83.2,103.0 108.8,101.8 134.4,98.0 160.0,91.8 185.6,83.0 211.2,71.8 236.8,58.0 262.4,41.8 288.0,23.0"></polyline><line x1="83.2" y1="103" x2="83.2" y2="168" stroke="var(--accent)" stroke-dasharray="3 3"></line><line x1="236.8" y1="148" x2="236.8" y2="168" stroke="currentColor" stroke-dasharray="3 3"></line><line x1="32" y1="168" x2="288" y2="168" stroke="var(--line-strong)"></line><text x="83.2" y="192" text-anchor="middle" fill="var(--accent)" font-size="12">1.5</text><text x="236.8" y="192" text-anchor="middle" fill="currentColor" font-size="12">3</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">At λ = 1 the penalized minimum is 1.5. The loss alone is still flattest at 3.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 208" class="h-auto w-full text-ink"><polyline fill="none" stroke="var(--ink-faint)" stroke-width="2" points="32.0,108.0 57.6,117.4 83.2,125.5 108.8,132.4 134.4,138.0 160.0,142.4 185.6,145.5 211.2,147.4 236.8,148.0 262.4,147.4 288.0,145.5"></polyline><polyline fill="none" stroke="var(--accent)" stroke-width="2" points="32.0,98.0 57.6,101.8 83.2,103.0 108.8,101.8 134.4,98.0 160.0,91.8 185.6,83.0 211.2,71.8 236.8,58.0 262.4,41.8 288.0,23.0"></polyline><line x1="32" y1="168" x2="288" y2="168" stroke="var(--line-strong)"></line><line x1="134.4" y1="168" x2="108.8" y2="168" stroke="var(--accent)" stroke-width="3"></line><polygon points="108.8,163 99.8,168 108.8,173" fill="var(--accent)"></polygon><text x="108.8" y="192" text-anchor="middle" fill="var(--accent)" font-size="12">1.75</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">The same step from 2 now moves to 1.75, because the penalized gradient is +2.0 (the penalty slope at 2 is +4.0).</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  L[Loss] --> S[Add lambda times w squared]
  P[Penalty] --> S
  S --> G[Gradient of the sum]
  G --> U[One step]
```

```python
import sys

print("python", sys.version.split()[0])

lam = 1
eta = 0.125
start = 2.0


def loss(w):
    return (w - 3) ** 2


def objective(w, lam):
    return loss(w) + lam * w ** 2


def grad(w, lam):
    return 2 * (w - 3) + 2 * lam * w


w_star = 3 / (1 + lam)
print("lambda", lam)
print("eta", eta)
print("w_star", w_star)
print("grad_at_star", grad(w_star, lam))
print("loss_slope_at_star", 2 * (w_star - 3))
print("penalty_slope_at_star", 2 * lam * w_star)
print("objective_at_star", objective(w_star, lam))
print("objective_at_3", objective(3.0, lam))
print("unpenalized_grad", grad(start, 0))
print("penalty_slope_at_2", 2 * lam * start)
print("penalized_grad", grad(start, lam))
print("unpenalized_step", start - eta * grad(start, 0))
print("penalized_step", start - eta * grad(start, lam))
```

Printed:

```text
python 3.12.3
lambda 1
eta 0.125
w_star 1.5
grad_at_star 0.0
loss_slope_at_star -3.0
penalty_slope_at_star 3.0
objective_at_star 4.5
objective_at_3 9.0
unpenalized_grad -2.0
penalty_slope_at_2 4.0
penalized_grad 2.0
unpenalized_step 2.25
penalized_step 1.75
```

Tested with Python 3.12.3.

## Check

| Point | What the script printed |
| --- | --- |
| Minimizer at λ = 1 | 1.5, and the sum's gradient is 0.0 |
| Slopes at 1.5 | loss −3.0, penalty +3.0 |
| Objective at 1.5, and at 3 | 4.5, and 9.0 |
| One step from 2, step size 0.125 | 2.25 without the penalty, 1.75 with it |

## Pitfalls

A finite penalty is not a wall. The minimizer is 1.5, not 0, and a larger weight can still pay the cost. At w = 0 the penalty slope is 0, so the first step looks unconstrained. At 2 the penalty slope is 4.0 and the penalized gradient is 2.0, which is why the step moves to 1.75.

Boyd and Vandenberghe write the same tradeoff as

$$
\|Ax-b\|^2+\delta\|x\|^2
$$

This note is that problem with one coordinate, A = 1, b = 3, and δ = λ.

## Sources

- Stephen Boyd and Lieven Vandenberghe. [Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf). Cambridge University Press, 2004. Section 6.3.2, equation (6.9).

## Next

[Gradient descent with a weight penalty in the update](/knowledge/gradient-step-with-penalty)
