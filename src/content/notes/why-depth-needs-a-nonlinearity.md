---
title: "Why depth needs a nonlinearity between linear maps"
metaTitle: "Why depth needs a nonlinearity"
description: "Depth can build new structure only with a nonlinearity between linear maps, because stacked weighted sums without that bend collapse into a single linear map."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [depth, composition]
prerequisites:
  - "A neuron: weighted sum, bias, and activation"
objectives:
  - Multiply two matrices and match the two-step product.
  - Show a ReLU between them changes the output.
furtherReading:
  - title: "A neuron: weighted sum, bias, and activation"
    href: /knowledge/neuron-weighted-sum
  - title: "How neural networks learn: forward pass, then one step"
    href: /knowledge/how-neural-networks-learn
  - title: "Deep Learning, chapter 6"
    href: https://www.deeplearningbook.org/contents/mlp.html
---

[Goodfellow, Bengio, and Courville](https://www.deeplearningbook.org/contents/mlp.html) state that a network whose every layer is a linear transformation is linear as a whole. Two maps are enough to see why. The bend that blocks the collapse is the activation on [A neuron: weighted sum, bias, and activation](/knowledge/neuron-weighted-sum). This page only checks that the product differs once the bend is there.

$$
W_2(W_1 x) = (W_2 W_1)\, x
$$

<figure class="not-prose my-8 overflow-hidden rounded-md border border-line bg-surface">
  <svg viewBox="0 0 340 300" class="w-full text-ink" role="img" aria-label="Two linear maps collapse into one matrix. A ReLU between them blocks the collapse.">
    <text x="16" y="22" fill="currentColor" font-size="13">1. W1 then W2. Output is 2, 3.</text>
    <rect x="8" y="36" width="44" height="32" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
    <text x="30" y="57" text-anchor="middle" fill="currentColor" font-size="13">x</text>
    <rect x="78" y="36" width="52" height="32" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
    <text x="104" y="57" text-anchor="middle" fill="currentColor" font-size="13">W1</text>
    <rect x="156" y="36" width="52" height="32" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
    <text x="182" y="57" text-anchor="middle" fill="currentColor" font-size="13">W2</text>
    <rect x="240" y="36" width="84" height="32" rx="6" fill="var(--raised)" stroke="var(--line-strong)"></rect>
    <text x="282" y="57" text-anchor="middle" fill="currentColor" font-size="13">2, 3</text>
    <line x1="52" y1="52" x2="78" y2="52" stroke="var(--ink-muted)" stroke-width="1.5"></line>
    <line x1="130" y1="52" x2="156" y2="52" stroke="var(--ink-muted)" stroke-width="1.5"></line>
    <line x1="208" y1="52" x2="240" y2="52" stroke="var(--ink-muted)" stroke-width="1.5"></line>
    <text x="16" y="104" fill="currentColor" font-size="13">2. One matrix. The script prints the same 2, 3.</text>
    <rect x="8" y="118" width="44" height="32" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
    <text x="30" y="139" text-anchor="middle" fill="currentColor" font-size="13">x</text>
    <rect x="78" y="110" width="168" height="48" rx="6" fill="var(--surface)" stroke="var(--accent)"></rect>
    <text x="162" y="130" text-anchor="middle" fill="currentColor" font-size="13">W2 W1</text>
    <text x="162" y="148" text-anchor="middle" fill="currentColor" font-size="12">[[1, -1], [-2, -5]]</text>
    <rect x="268" y="118" width="64" height="32" rx="6" fill="var(--raised)" stroke="var(--line-strong)"></rect>
    <text x="300" y="139" text-anchor="middle" fill="currentColor" font-size="13">2, 3</text>
    <line x1="52" y1="134" x2="78" y2="134" stroke="var(--ink-muted)" stroke-width="1.5"></line>
    <line x1="246" y1="134" x2="268" y2="134" stroke="var(--ink-muted)" stroke-width="1.5"></line>
    <text x="16" y="196" fill="currentColor" font-size="13">3. ReLU between them. Output is 3, 1.</text>
    <rect x="8" y="214" width="40" height="32" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
    <text x="28" y="235" text-anchor="middle" fill="currentColor" font-size="13">x</text>
    <rect x="64" y="214" width="48" height="32" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
    <text x="88" y="235" text-anchor="middle" fill="currentColor" font-size="13">W1</text>
    <polyline points="128,246 144,246 156,214 172,214" fill="none" stroke="var(--accent)" stroke-width="2"></polyline>
    <text x="150" y="268" text-anchor="middle" fill="var(--accent)" font-size="12">ReLU</text>
    <rect x="184" y="214" width="48" height="32" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
    <text x="208" y="235" text-anchor="middle" fill="currentColor" font-size="13">W2</text>
    <rect x="252" y="214" width="76" height="32" rx="6" fill="var(--raised)" stroke="var(--accent)"></rect>
    <text x="290" y="235" text-anchor="middle" fill="currentColor" font-size="13">3, 1</text>
    <line x1="48" y1="230" x2="64" y2="230" stroke="var(--ink-muted)" stroke-width="1.5"></line>
    <line x1="112" y1="230" x2="128" y2="230" stroke="var(--ink-muted)" stroke-width="1.5"></line>
    <line x1="172" y1="230" x2="184" y2="230" stroke="var(--ink-muted)" stroke-width="1.5"></line>
    <line x1="232" y1="230" x2="252" y2="230" stroke="var(--ink-muted)" stroke-width="1.5"></line>
  </svg>
  <figcaption class="border-t border-line px-4 py-3 text-sm text-ink-muted">Two linear maps, the same map written as one matrix, then the bend that stops the product. Numbers are the script’s.</figcaption>
</figure>

## The 2 by 2 check

$$
W_1 = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}, \quad
W_2 = \begin{bmatrix} 1 & 3 \\ -2 & 1 \end{bmatrix}, \quad
x = \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

The hidden vector is (−1, 1). ReLU replaces −1 with 0 and leaves 1. That is the only place the two paths split.

```python
import sys

print("python", sys.version.split()[0])

def matvec(rows, x):
    return [sum(w * xi for w, xi in zip(row, x)) for row in rows]

def matmul(left, right):
    cols = list(zip(*right))
    return [[sum(a * b for a, b in zip(row, col)) for col in cols] for row in left]

def relu(v):
    return v if v > 0.0 else 0.0

W1 = [[1.0, 2.0], [0.0, -1.0]]
W2 = [[1.0, 3.0], [-2.0, 1.0]]
x = [1.0, -1.0]
hidden = matvec(W1, x)
linear = matvec(W2, hidden)
product = matmul(W2, W1)
collapsed = matvec(product, x)
bent = matvec(W2, [relu(v) for v in hidden])
print("hidden", hidden)
print("product", product)
print("linear", linear)
print("collapsed", collapsed)
print("same", linear == collapsed)
print("bent", bent)
print("bent_same", bent == collapsed)
```

Printed:

```text
python 3.12.3
hidden [-1.0, 1.0]
product [[1.0, -1.0], [-2.0, -5.0]]
linear [2.0, 3.0]
collapsed [2.0, 3.0]
same True
bent [3.0, 1.0]
bent_same False
```

Tested with Python 3.12.3.

`same True` is the collapse. `bent_same False` is the bend doing the only work on this page: [3, 1] against [2, 3]. A deeper linear stack is the same identity with more factors. Taking one step on a loss, once the family no longer collapses, is [How neural networks learn: forward pass, then one step](/knowledge/how-neural-networks-learn).

## How I'd learn it

Predict `bent` before you run the script. Hidden (−1, 1) becomes (0, 1). W2 times that vector is the second column of W2, which is (3, 1). If the printed `bent` line is anything else, the ReLU was applied to the wrong vector.
