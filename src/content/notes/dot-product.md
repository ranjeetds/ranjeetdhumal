---
title: "How the dot product measures agreement of two vectors"
metaTitle: "How the dot product works"
description: "How the dot product measures agreement of two vectors, covering the dot product of two length-3 vectors, with a step-through figure and a short code check."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
tags: [vectors, linear-algebra]
objectives:
  - Treat a vector as coordinates against a chosen basis.
  - Say what breaks when two lists do not share that basis.
---

I multiply coordinates that share an axis, then I add. The vectors have to be the same length, and the same position has to mean the same axis. The signed overlap onto the first vector is that sum divided by its length. In the picture the third coordinate is 0, so the arrows are the whole vectors.

$$
a\cdot b=\sum_{i=1}^{3} a_i b_i,\qquad \frac{a\cdot b}{\|a\|_2}
$$

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Signed overlap</p>
<div class="min-w-0 px-3 py-4">
<div>
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink"><line x1="40" y1="120" x2="280" y2="120" stroke="var(--line)"></line><line x1="150" y1="20" x2="150" y2="140" stroke="var(--line)"></line><line x1="150" y1="120" x2="234" y2="120" stroke="currentColor" stroke-width="2.5"></line><polygon points="228,115 238,120 228,125" fill="currentColor"></polygon><line x1="150" y1="120" x2="178" y2="64" stroke="var(--accent)" stroke-width="2.5"></line><polygon points="172,70 178,64 184,72" fill="var(--accent)"></polygon><line x1="178" y1="64" x2="178" y2="120" stroke="var(--signal)" stroke-dasharray="3 3"></line><text x="178" y="152" text-anchor="middle" fill="var(--signal)" font-size="13">overlap 1</text><text x="248" y="112" fill="currentColor" font-size="13">a</text><text x="186" y="58" fill="var(--accent)" font-size="13">b</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">(3, 0, 0) and (1, 2, 0) overlap by 1 along the first vector.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 168" class="h-auto w-full text-ink"><line x1="40" y1="120" x2="280" y2="120" stroke="var(--line)"></line><line x1="150" y1="20" x2="150" y2="140" stroke="var(--line)"></line><line x1="150" y1="120" x2="234" y2="120" stroke="currentColor" stroke-width="2.5"></line><polygon points="228,115 238,120 228,125" fill="currentColor"></polygon><line x1="150" y1="120" x2="94" y2="92" stroke="var(--accent)" stroke-width="2.5"></line><polygon points="100,86 94,92 104,96" fill="var(--accent)"></polygon><line x1="94" y1="92" x2="94" y2="120" stroke="var(--signal)" stroke-dasharray="3 3"></line><text x="94" y="152" text-anchor="middle" fill="var(--signal)" font-size="13">overlap −2</text><text x="248" y="112" fill="currentColor" font-size="13">a</text><text x="70" y="84" fill="var(--accent)" font-size="13">c</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">(3, 0, 0) and (−2, 1, 0) overlap by −2. The projection sits on the other side.</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  P[Products of matching coordinates] --> S[Sum]
  S --> O[Divide by the length of the first vector]
```

```python
import sys

print("python", sys.version.split()[0])


def dot(left, right):
    return sum(a * b for a, b in zip(left, right, strict=True))


def euclidean(vector):
    return dot(vector, vector) ** 0.5


def overlap(onto, other):
    return dot(onto, other) / euclidean(onto)


a = (3, 0, 0)
print("norm_a", euclidean(a))
print("overlap_aa", overlap(a, a))
print("dot_ab", dot(a, (1, 2, 0)))
print("overlap_ab", overlap(a, (1, 2, 0)))
print("dot_ac", dot(a, (-2, 1, 0)))
print("overlap_ac", overlap(a, (-2, 1, 0)))
print("dot_ordered", dot((1, 2, 3), (4, 5, 6)))
print("dot_swapped", dot((1, 2, 3), (4, 6, 5)))
```

Printed:

```text
python 3.12.3
norm_a 3.0
overlap_aa 3.0
dot_ab 3
overlap_ab 1.0
dot_ac -6
overlap_ac -2.0
dot_ordered 32
dot_swapped 31
```

Tested with Python 3.12.3.

## Check

(3)(1) + (0)(2) + (0)(0) = 3, and 3 / 3 = 1.0. (3)(−2) + (0)(1) + (0)(0) = −6, and −6 / 3 = −2.0. Swap the last two coordinates of (4, 5, 6) and the dot with (1, 2, 3) changes from 32 to 31.

## Pitfalls

A positive dot is not equal length. The overlap of (3, 0, 0) with itself is 3.0. Its overlap with (1, 2, 0) is 1.0. Permuting one vector changes the sum, because the positions no longer name the same axes. Goodfellow defines the dot product only for two vectors of the same dimensionality.

## Sources

- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/contents/linear_algebra.html), chapter 2, Linear Algebra. MIT Press, 2016. The dot product of two vectors of the same dimensionality is their product as a row and a column. The Euclidean norm is equation (2.30) with p = 2, and its square is the vector's dot product with itself.

## Next

[When to compare vectors with a dot product](/guides/when-to-use-a-dot-product)
