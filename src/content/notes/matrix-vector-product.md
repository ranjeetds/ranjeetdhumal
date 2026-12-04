---
title: "How a matrix-vector product maps inputs to outputs"
metaTitle: "How a matrix-vector product works"
description: "How a matrix-vector product maps inputs to outputs, covering multiplying a small matrix by a vector, with a figure, the formula, and a snippet you can run."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
tags: [matrices, linear-maps]
objectives:
  - Read a matrix as a map, not as a grid of unrelated numbers.
  - Predict one output from the columns.
---

A matrix sends a vector to a vector. I read the columns as the directions being added. For this 2 by 2, the output is the first column times the first coordinate, plus the second column times the second.

$$
Wx=\sum_j x_j W_{:,j}
$$

$$
W=\begin{pmatrix}2&1\\0&1\end{pmatrix},\qquad x=\begin{pmatrix}1\\1\end{pmatrix}
$$

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Columns, then their sum</p>
<div class="min-w-0 px-3 py-4">
<div>
<svg viewBox="0 0 320 200" class="h-auto w-full text-ink"><g stroke="var(--line)" stroke-width="1"><line x1="40" y1="36" x2="40" y2="168"></line><line x1="40" y1="168" x2="200" y2="168"></line><line x1="80" y1="36" x2="80" y2="168"></line><line x1="120" y1="36" x2="120" y2="168"></line><line x1="160" y1="36" x2="160" y2="168"></line><line x1="40" y1="128" x2="200" y2="128"></line><line x1="40" y1="88" x2="200" y2="88"></line><line x1="40" y1="48" x2="200" y2="48"></line></g><line x1="40" y1="168" x2="80" y2="128" stroke="var(--accent)" stroke-width="2.5"></line><polygon points="74,134 80,128 86,134" fill="var(--accent)"></polygon><text x="92" y="124" fill="var(--accent)" font-size="14">x</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">The input is the arrow x = (1, 1).</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 200" class="h-auto w-full text-ink"><g stroke="var(--line)" stroke-width="1"><line x1="40" y1="36" x2="40" y2="168"></line><line x1="40" y1="168" x2="200" y2="168"></line><line x1="80" y1="36" x2="80" y2="168"></line><line x1="120" y1="36" x2="120" y2="168"></line><line x1="160" y1="36" x2="160" y2="168"></line><line x1="40" y1="128" x2="200" y2="128"></line><line x1="40" y1="88" x2="200" y2="88"></line><line x1="40" y1="48" x2="200" y2="48"></line></g><line x1="40" y1="168" x2="120" y2="168" stroke="currentColor" stroke-width="2.5"></line><polygon points="114,163 122,168 114,173" fill="currentColor"></polygon><line x1="40" y1="168" x2="80" y2="128" stroke="var(--signal)" stroke-width="2.5"></line><polygon points="74,134 80,128 86,134" fill="var(--signal)"></polygon><text x="128" y="184" fill="currentColor" font-size="13">column 1</text><text x="88" y="120" fill="var(--signal)" font-size="13">column 2</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">Column 1 is (2, 0). Column 2 is (1, 1).</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 200" class="h-auto w-full text-ink"><g stroke="var(--line)" stroke-width="1"><line x1="40" y1="36" x2="40" y2="168"></line><line x1="40" y1="168" x2="200" y2="168"></line><line x1="80" y1="36" x2="80" y2="168"></line><line x1="120" y1="36" x2="120" y2="168"></line><line x1="160" y1="36" x2="160" y2="168"></line><line x1="40" y1="128" x2="200" y2="128"></line><line x1="40" y1="88" x2="200" y2="88"></line><line x1="40" y1="48" x2="200" y2="48"></line></g><line x1="40" y1="168" x2="120" y2="168" stroke="var(--ink-faint)" stroke-width="2"></line><line x1="120" y1="168" x2="160" y2="128" stroke="var(--ink-faint)" stroke-width="2"></line><line x1="40" y1="168" x2="160" y2="128" stroke="var(--accent)" stroke-width="2.5"></line><polygon points="152,132 160,128 158,138" fill="var(--accent)"></polygon><text x="168" y="124" fill="var(--accent)" font-size="14">y</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">One copy of each column sums to y = (3, 1).</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  C1["Column 1 times x1"] --> Y[Output vector]
  C2["Column 2 times x2"] --> Y
```

```python
import sys

print("python", sys.version.split()[0])

W = ((2, 1), (0, 1))
x = (1, 1)


def matvec(matrix, vector):
    return tuple(
        sum(matrix[i][j] * vector[j] for j in range(len(vector)))
        for i in range(len(matrix))
    )


columns = tuple(
    matvec(W, tuple(1 if j == k else 0 for j in range(len(x))))
    for k in range(len(x))
)
y = matvec(W, x)
combination = tuple(
    sum(x[k] * columns[k][i] for k in range(len(x))) for i in range(len(y))
)
print("columns", columns)
print("y", y)
print("combination", combination)
print("equal", y == combination)
```

Printed:

```text
python 3.12.3
columns ((2, 0), (1, 1))
y (3, 1)
combination (3, 1)
equal True
```

Tested with Python 3.12.3.

## Check

The first column is where (1, 0) goes: (2, 0). The second is where (0, 1) goes: (1, 1). Because x is (1, 1), the output is one of each, (3, 1). The script's `equal` line is `True`.

## Pitfalls

The product is not an element-wise product. Goodfellow separates that Hadamard product from the sum along the shared index. Swapping a row with a column is a different map. The origin goes to the origin. A bias is an extra addition, not a column of W.

## Sources

- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/linear_algebra.html), chapter 2, Linear Algebra. MIT Press, 2016. Equation (2.27) writes the product as each coordinate times the matching column.

## Next

[When a weight matrix is the map you meant](/guides/weight-matrix-as-a-map)
