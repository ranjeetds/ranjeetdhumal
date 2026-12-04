---
title: "He initialization and the first slope of a layer"
metaTitle: "He initialization and the first slope"
description: "He initialization and the first slope of a layer, covering He versus a too-small draw on one layer, with a figure, the formula, and a snippet you can run."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [initialization, training]
objectives:
  - Draw one ReLU layer at the He scale and at standard deviation 0.01.
  - Compare the input gradient of the two draws.
furtherReading:
  - title: "Delving Deep into Rectifiers"
    href: https://arxiv.org/abs/1502.01852
  - title: "Understanding the difficulty of training deep feedforward neural networks"
    href: https://proceedings.mlr.press/v9/glorot10a/glorot10a.pdf
  - title: "A neuron: weighted sum, bias, and activation"
    href: /knowledge/neuron-weighted-sum
  - title: "Dead ReLU: a negative input and a zero local slope"
    href: /knowledge/dead-relu
---

The first slope of a layer is the scale of the weights you drew, before any update. [He, Zhang, Ren, and Sun](https://arxiv.org/abs/1502.01852) set a ReLU layer's weights to a zero-mean Gaussian with standard deviation $$\sqrt{2 / n_{\mathrm{in}}}$$, and the bias to 0. The 2 is there because a symmetric pre-activation is negative about half the time, and a negative ReLU contributes nothing forward or backward.

$$
\mathrm{std}(W) = \sqrt{\frac{2}{n_{\mathrm{in}}}}
$$

[Glorot and Bengio](https://proceedings.mlr.press/v9/glorot10a/glorot10a.pdf) had already set the variance to $$2 / (n_{\mathrm{in}} + n_{\mathrm{out}})$$ for a symmetric activation whose derivative at 0 is 1. A ReLU is a different bend. The unit itself is [A neuron: weighted sum, bias, and activation](/knowledge/neuron-weighted-sum).

He et al. also point at a fixed standard deviation of 0.01 as a scale that stalls deeper rectifier networks. On one layer the effect is a smaller slope, which you can measure.

Fan-in 8 makes the He standard deviation $$\sqrt{2/8} = 0.5$$. The comparison draw uses standard deviation 0.01 and the same seed, so each small weight is the He weight times 0.02. Thirty-two units, 256 weights. The edges are in the script. Outer bins are 0.5 wide and the four bins around zero are 0.25 wide. The bars below use those widths.

<figure class="not-prose" style="margin:1.25rem 0;max-width:100%">
<svg viewBox="0 0 360 268" role="img" aria-label="Histograms of 256 weights. Bar width matches the bin width: outer bins are 0.5 wide and the four bins around zero are 0.25 wide. He counts are 4, 34, 33, 46, 52, 43, 39, and 5. The standard deviation 0.01 draw has 117 and 139 in the two bins around zero." style="width:100%;height:auto;display:block">
<text x="16" y="16" fill="currentColor" font-size="13">He, std 0.5</text>
<rect x="28" y="86.6" width="52" height="1.4" fill="var(--accent)"></rect>
<text x="54" y="82" text-anchor="middle" fill="currentColor" font-size="11">4</text>
<rect x="80" y="75.8" width="52" height="12.2" fill="var(--accent)"></rect>
<text x="106" y="71" text-anchor="middle" fill="currentColor" font-size="11">34</text>
<rect x="132" y="76.1" width="26" height="11.9" fill="var(--accent)"></rect>
<text x="145" y="72" text-anchor="middle" fill="currentColor" font-size="11">33</text>
<rect x="158" y="71.5" width="26" height="16.5" fill="var(--accent)"></rect>
<text x="171" y="67" text-anchor="middle" fill="currentColor" font-size="11">46</text>
<rect x="184" y="69.3" width="26" height="18.7" fill="var(--accent)"></rect>
<text x="197" y="65" text-anchor="middle" fill="currentColor" font-size="11">52</text>
<rect x="210" y="72.5" width="26" height="15.5" fill="var(--accent)"></rect>
<text x="223" y="68" text-anchor="middle" fill="currentColor" font-size="11">43</text>
<rect x="236" y="74" width="52" height="14" fill="var(--accent)"></rect>
<text x="262" y="70" text-anchor="middle" fill="currentColor" font-size="11">39</text>
<rect x="288" y="86.2" width="52" height="1.8" fill="var(--accent)"></rect>
<text x="314" y="82" text-anchor="middle" fill="currentColor" font-size="11">5</text>
<line x1="28" y1="88" x2="340" y2="88" stroke="var(--line-strong)"></line>
<text x="28" y="102" fill="currentColor" font-size="11">-1.5</text>
<text x="132" y="102" text-anchor="middle" fill="currentColor" font-size="11">-0.5</text>
<text x="184" y="102" text-anchor="middle" fill="currentColor" font-size="11">0</text>
<text x="236" y="102" text-anchor="middle" fill="currentColor" font-size="11">0.5</text>
<text x="340" y="102" text-anchor="end" fill="currentColor" font-size="11">1.5</text>
<text x="16" y="132" fill="currentColor" font-size="13">std 0.01, same seed</text>
<rect x="158" y="187.9" width="26" height="42.1" fill="var(--signal)"></rect>
<text x="171" y="183" text-anchor="middle" fill="currentColor" font-size="11">117</text>
<rect x="184" y="180" width="26" height="50" fill="var(--signal)"></rect>
<text x="197" y="176" text-anchor="middle" fill="currentColor" font-size="11">139</text>
<line x1="28" y1="230" x2="340" y2="230" stroke="var(--line-strong)"></line>
<text x="28" y="246" fill="currentColor" font-size="11">-1.5</text>
<text x="132" y="246" text-anchor="middle" fill="currentColor" font-size="11">-0.5</text>
<text x="184" y="246" text-anchor="middle" fill="currentColor" font-size="11">0</text>
<text x="236" y="246" text-anchor="middle" fill="currentColor" font-size="11">0.5</text>
<text x="340" y="246" text-anchor="end" fill="currentColor" font-size="11">1.5</text>
</svg>
<figcaption style="margin-top:0.4rem;color:var(--ink-muted);font-size:0.875rem">Bar width matches the bin. Outer bins are 0.5 wide and the four around zero are 0.25 wide. Both panels share a count scale, with 139 at full height. The small draw's other six bins are 0.</figcaption>
</figure>

The probe is the sum of the ReLU outputs, so the upstream derivative on every unit is 1. The mean absolute input gradient is then the scale of the active weights. Two hundred standard-normal inputs.

```python
import math
import random

fan_in = 8
fan_out = 32
n_inputs = 200
edges = [-1.5, -1.0, -0.5, -0.25, 0.0, 0.25, 0.5, 1.0, 1.5]

def relu(z):
    return z if z > 0.0 else 0.0

def gate(z):
    return 1.0 if z > 0.0 else 0.0

def draw(std, seed):
    rng = random.Random(seed)
    return [[rng.gauss(0.0, std) for _ in range(fan_in)] for _ in range(fan_out)]

def histogram(values):
    counts = [0] * (len(edges) - 1)
    for value in values:
        for i in range(len(edges) - 1):
            last = i == len(edges) - 2
            if edges[i] <= value < edges[i + 1] or (last and value == edges[i + 1]):
                counts[i] += 1
                break
    return counts

def probe(weights, seed):
    rng = random.Random(seed)
    sq_z = sq_h = dead = abs_dx = 0.0
    units = 0
    coords = 0
    for _ in range(n_inputs):
        x = [rng.gauss(0.0, 1.0) for _ in range(fan_in)]
        dx = [0.0] * fan_in
        for row in weights:
            z = sum(w * xi for w, xi in zip(row, x))
            sq_z += z * z
            sq_h += relu(z) ** 2
            open_gate = gate(z)
            dead += 1.0 - open_gate
            units += 1
            for j, w in enumerate(row):
                dx[j] += open_gate * w
        abs_dx += sum(abs(v) for v in dx)
        coords += fan_in
    return sq_z / units, sq_h / units, dead / units, abs_dx / coords

def sample_std(weights):
    flat = [w for row in weights for w in row]
    mu = sum(flat) / len(flat)
    var = sum((w - mu) ** 2 for w in flat) / len(flat)
    return flat, math.sqrt(var)

he_std = math.sqrt(2.0 / fan_in)
print(f"he std {he_std:.4f}")
for name, std in (("he", he_std), ("small", 0.01)):
    weights = draw(std, seed=1)
    flat, std_hat = sample_std(weights)
    sq_z, sq_h, dead_frac, mean_abs = probe(weights, seed=2)
    counts = " ".join(str(c) for c in histogram(flat))
    print(
        f"{name} sample_std={std_hat:.4f} mean_sq_z={sq_z:.4f} "
        f"mean_sq_h={sq_h:.4f} dead_frac={dead_frac:.4f} "
        f"mean_abs_dx={mean_abs:.4f}"
    )
    print(f"{name} hist {counts}")

he_dx = probe(draw(he_std, 1), 2)[3]
small_dx = probe(draw(0.01, 1), 2)[3]
print(f"dx ratio {he_dx / small_dx:.4f}")
```

Tested with Python 3.12.3.

| Draw | Sample std | Mean square of z | Mean square of ReLU(z) | Fraction at slope 0 | Mean absolute input gradient |
| --- | --- | --- | --- | --- | --- |
| He, std 0.5 | 0.4867 | 1.8761 | 0.9297 | 0.4997 | 2.3008 |
| std 0.01 | 0.0097 | 0.0008 | 0.0004 | 0.4997 | 0.0460 |

The formula's mean square for the pre-activation is $$n_{\mathrm{in}} \times (2 / n_{\mathrm{in}}) = 2$$ when the input variance is 1. This run prints 1.8761. The fraction of non-positive pre-activations is 0.4997 for both draws: multiplying every weight by 0.02 does not flip a sign. The gradient ratio prints `50.0000`, which is $$0.5 / 0.01$$.

A negative unit is a separate stop. Its slope is zero at either of these scales. That case is [Dead ReLU: a negative input and a zero local slope](/knowledge/dead-relu).

Before the first update I would print the weight standard deviation and the mean square of the pre-activations on one batch. A tiny mean square is this page. The learning rate comes after the scale is in range.