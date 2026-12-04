---
title: "Why a convolution reuses one filter"
metaTitle: "Why a convolution shares weights"
description: "Why a convolution reuses one filter, covering the shared-filter picture, not the sum itself, with a diagram, a formula, and a small example you can run."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
tags: [convolution]
objectives:
  - Describe a filter as a shared weighted sum.
  - Say what the sharing assumes about the input.
---

One kernel is one short tuple of weights. Every window of the signal uses that same tuple. The weighted sum at each window is [1D convolution: slide one kernel and write the sum](/knowledge/1d-convolution).

<figure class="diagram not-prose">
<svg viewBox="0 0 336 100" role="img" aria-label="The weights w0, w1, and w2 stamped on two windows of a six-sample signal." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="35" y="18" text-anchor="middle" fill="currentColor" font-size="13">w0</text>
<text x="89" y="18" text-anchor="middle" fill="currentColor" font-size="13">w1</text>
<text x="143" y="18" text-anchor="middle" fill="currentColor" font-size="13">w2</text>
<text x="197" y="18" text-anchor="middle" fill="currentColor" font-size="13">w0</text>
<text x="251" y="18" text-anchor="middle" fill="currentColor" font-size="13">w1</text>
<text x="305" y="18" text-anchor="middle" fill="currentColor" font-size="13">w2</text>
<rect x="12" y="32" width="46" height="32" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="66" y="32" width="46" height="32" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="120" y="32" width="46" height="32" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="174" y="32" width="46" height="32" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="228" y="32" width="46" height="32" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<rect x="282" y="32" width="46" height="32" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"></rect>
<text x="35" y="53" text-anchor="middle" fill="currentColor" font-size="13">0</text>
<text x="89" y="53" text-anchor="middle" fill="currentColor" font-size="13">1</text>
<text x="143" y="53" text-anchor="middle" fill="currentColor" font-size="13">2</text>
<text x="197" y="53" text-anchor="middle" fill="currentColor" font-size="13">3</text>
<text x="251" y="53" text-anchor="middle" fill="currentColor" font-size="13">4</text>
<text x="305" y="53" text-anchor="middle" fill="currentColor" font-size="13">5</text>
<text x="89" y="86" text-anchor="middle" fill="currentColor" font-size="12">window on 0–2</text>
<text x="251" y="86" text-anchor="middle" fill="currentColor" font-size="12">window on 3–5</text>
</svg>
<figcaption>The same three weights sit on both windows. The digits in the cells are positions.</figcaption>
</figure>

[Goodfellow, Bengio, and Courville, chapter 9](https://www.deeplearningbook.org/contents/convnets.html) call this parameter sharing: the network stores one kernel instead of a separate set of weights at every location. The storage they compare is $$k$$ kernel weights against an $$n \times m$$ dense matrix. The forward pass is still work on the order of $$k n$$. What changes is how many numbers you keep.

$$
m = n - k + 1
$$

$$
\text{shared weights} = k, \qquad \text{dense weights} = n m
$$

Here $$m$$ is the number of valid windows, the positions where a length-$$k$$ kernel sits inside a length-$$n$$ signal. A layer may still hold many kernels. Each kernel is tied across space. Two kernels are two parameters. Two positions of one kernel are one parameter.

```python
import sys

print("python", sys.version.split()[0])

kernel = (-1, 0, 1)
n = 6
k = len(kernel)
m = n - k + 1
shared = [kernel for _ in range(m)]
dense_rows = [tuple(0.0 for _ in range(n)) for _ in range(m)]
print("outputs", m)
print("one_kernel", all(row is kernel for row in shared))
print("distinct_dense_rows", len({id(row) for row in dense_rows}))
print("shared_parameters", k)
print("dense_parameters", n * m)

side = 32 - 5 + 1
filters = 100
channels = 3
outputs = side * side * filters
inputs = 32 * 32 * channels
print("image_outputs", outputs)
print("image_dense", inputs * outputs)
print("image_conv", 5 * 5 * channels * filters)
print("one_kernel_rgb", 5 * 5 * channels)
```

Printed:

```text
python 3.12.3
outputs 4
one_kernel True
distinct_dense_rows 4
shared_parameters 3
dense_parameters 24
image_outputs 78400
image_dense 240844800
image_conv 7500
one_kernel_rgb 75
```

Tested with Python 3.12.3.

`one_kernel` is true because four windows point at one tuple. The dense rows are four different tuples, and a dense map from 6 inputs to those 4 outputs stores 24 weights.

The image lines are a count for a chosen shape, valid mode, kernel inside the image. A 5×5 window on a 32×32 input has side $$32 - 5 + 1 = 28$$. One hundred filters give $$28 \times 28 \times 100 = 78400$$ output cells. A dense matrix with $$32 \times 32 \times 3$$ inputs and that many outputs stores 240844800 weights. The convolutional layer stores $$5 \times 5 \times 3 \times 100 = 7500$$. One of those filters, three channels, is 75 weights, reused at every spatial position.

| Situation | What I store |
| --- | --- |
| A local pattern should survive a shift | One kernel, tied across positions |
| The position is the content, as on a form | A separate weight for that position |
| Several patterns | Several kernels, each tied across positions |

Tie the weights when an edge in a photograph, or a short motif in a waveform, should mean the same thing after a shift. Leave them untied when a mark in the top-left box of a form is a different fact from the same mark in the bottom-right box. One kernel is then forced to score both boxes with the same function.

Chapter 9 of that book is the argument, including the boundary pixels a kernel can miss. The sums, window by window, are [1D convolution: slide one kernel and write the sum](/knowledge/1d-convolution).

Write $$n m$$ and $$k$$ for a length you pick before you run the script. If your $$m$$ is anything other than $$n - k + 1$$, you counted a different set of windows than valid mode.
