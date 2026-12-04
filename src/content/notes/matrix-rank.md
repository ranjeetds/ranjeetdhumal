---
title: "Matrix rank: how many directions survive a linear map"
metaTitle: "What matrix rank counts"
description: "Matrix rank: how many directions survive a linear map, covering the rank of a singular 2 by 2 matrix, with one teaching diagram and a snippet you can run."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [rank, linear-algebra]
prerequisites:
  - How a matrix-vector product maps inputs to outputs
objectives:
  - Read rank as the count of directions still distinct after the map.
  - Connect a zero determinant, in the plane, to a collapsed direction.
furtherReading:
  - title: Deep Learning, chapter 2, sections 2.4 and 2.11
    href: https://www.deeplearningbook.org/contents/linear_algebra.html
  - title: Margalit and Rabinoff, Interactive Linear Algebra, The Rank Theorem
    href: https://textbooks.math.gatech.edu/ila/rank-thm.html
  - title: numpy.linalg.matrix_rank
    href: https://numpy.org/doc/stable/reference/generated/numpy.linalg.matrix_rank.html
---

A matrix sends a vector to a vector. [How a matrix-vector product maps inputs to outputs](/knowledge/matrix-vector-product) is that map. Rank is how many independent directions are still distinct after it.

$$
\operatorname{rank}(A) = \dim(\operatorname{im}(A))
$$

Margalit and Rabinoff define rank(A) as the dimension of the column space. That column space is the image of the map. In the plane, a square map has rank 2 when the columns point different ways, rank 1 when they lie on one line, and rank 0 when both are the origin. Goodfellow, Bengio, and Courville describe the columns as directions you can travel (section 2.4) and a determinant of 0 as space contracted completely along at least one dimension (section 2.11). They do not define the word rank. The count itself is `numpy.linalg.matrix_rank`.

The picture uses the columns the script prints, (1, 2) and (2, 4), and the kernel (2, −1). It is not a figure from either book. The singular matrix sends both basis directions onto one line. The vector (2, −1) lands on the origin. Rank 1.

<svg style="display:block;width:100%;height:auto;max-width:100%" viewBox="0 0 360 210" class="h-auto w-full text-ink" role="img">
<text x="16" y="22" font-size="13" fill="currentColor">input</text>
<text x="188" y="22" font-size="13" fill="var(--accent)">output, rank 1</text>
<line x1="40" y1="120" x2="150" y2="120" stroke="var(--line-strong)"></line>
<line x1="88" y1="168" x2="88" y2="48" stroke="var(--line-strong)"></line>
<line x1="88" y1="120" x2="148" y2="120" stroke="currentColor" stroke-width="1.5"></line>
<line x1="88" y1="120" x2="88" y2="60" stroke="currentColor" stroke-width="1.5"></line>
<line x1="88" y1="120" x2="148" y2="150" stroke="var(--ink-faint)" stroke-dasharray="4 3"></line>
<text x="110" y="114" font-size="12" fill="currentColor">(1, 0)</text>
<text x="92" y="56" font-size="12" fill="currentColor">(0, 1)</text>
<text x="108" y="168" font-size="12" fill="var(--ink-faint)">(2, −1)</text>
<line x1="248" y1="164" x2="310" y2="56" stroke="var(--accent)" stroke-width="1.5"></line>
<circle cx="270" cy="128" r="3.5" fill="var(--ink-faint)"></circle>
<circle cx="286" cy="100" r="4" fill="var(--accent)"></circle>
<circle cx="302" cy="72" r="4" fill="currentColor"></circle>
<text x="248" y="150" font-size="12" fill="var(--ink-faint)">(0, 0)</text>
<text x="292" y="108" font-size="12" fill="var(--accent)">(1, 2)</text>
<text x="292" y="64" font-size="12" fill="currentColor">(2, 4)</text>
</svg>

## A singular 2 by 2

NumPy. The singular matrix is the one drawn above.

```python
import numpy as np

matrices = {
    "singular": np.array([[1.0, 2.0], [2.0, 4.0]]),
    "full": np.array([[1.0, 0.0], [0.0, 1.0]]),
    "zero": np.array([[0.0, 0.0], [0.0, 0.0]]),
}
for name, matrix in matrices.items():
    rank = int(np.linalg.matrix_rank(matrix))
    det = float(np.linalg.det(matrix))
    print(name, "rank", rank, "det", det)

collapsed = matrices["singular"]
kernel = np.array([2.0, -1.0])
print("singular @ [2, -1]", [float(value) for value in collapsed @ kernel])
print("column 0", [float(value) for value in collapsed[:, 0]])
print("column 1", [float(value) for value in collapsed[:, 1]])
```

Printed:

```text
singular rank 1 det 0.0
full rank 2 det 1.0
zero rank 0 det 0.0
singular @ [2, -1] [0.0, 0.0]
column 0 [1.0, 2.0]
column 1 [2.0, 4.0]
```

Tested with Python 3.12.3 and NumPy 1.26.4.

## Check

Column 1 is twice column 0, so both images lie on the line through (1, 2). The determinant prints 0.0 and the rank prints 1. The vector (2, −1) prints as the origin, which is the direction the map deleted.

## Pitfalls

| Mistake | What the numbers say |
| --- | --- |
| Read a zero determinant as rank 0 | The singular matrix prints det 0.0 and rank 1. Rank 0 is the zero matrix. |
| Treat full rank as a good model | The identity prints rank 2 and det 1.0. That only says the map is invertible. |
| Hope a later linear map restores the lost direction | Two inputs that differ by (2, −1) already share an output. |

## Sources

Dan Margalit and Joseph Rabinoff. [Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/rank-thm.html), The Rank Theorem: rank(A) is the dimension of the column space.

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/linear_algebra.html), chapter 2, sections 2.4 and 2.11. MIT Press, 2016.

[`numpy.linalg.matrix_rank`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.matrix_rank.html) is the count the script printed.

## Next

[A representation is a choice of what to write down](/knowledge/representation-is-a-choice)
