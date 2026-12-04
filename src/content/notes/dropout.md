---
title: "Dropout: a random mask and the inverted scale"
metaTitle: "Dropout masks and inverted scale"
description: "Train with dropout by zeroing a random subset of units and scaling the survivors so the expected sum holds, which discourages features that need one partner."
topic: deep-learning
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [dropout, regularization]
objectives:
  - Apply one Bernoulli mask and scale the kept units by 1/p.
  - Compare the sample mean of the masked vector with and without that scale.
furtherReading:
  - title: "Dropout: A Simple Way to Prevent Neural Networks from Overfitting"
    href: https://jmlr.org/papers/v15/srivastava14a.html
  - title: "L2 regularization: the second term in the training objective"
    href: /knowledge/l2-regularization
---

Dropout hides a random subset of units for one step. [Srivastava, Hinton, Krizhevsky, Sutskever, and Salakhutdinov](https://jmlr.org/papers/v15/srivastava14a.html) keep each unit with probability $$p$$ and, at test time, multiply the outgoing weights by $$p$$. They also describe the same expectation the other way around: multiply the kept activations by $$1/p$$ during training, and leave the weights alone at test time. That second form is the mask I use. Their Bernoulli variable then takes the value $$1/p$$ with probability $$p$$ and 0 otherwise, so its expectation is 1.

$$
m_i \in \{0, 1\}
\qquad
P(m_i = 1) = p
\qquad
y_i = \frac{m_i}{p}\, x_i
$$

One draw, seed 0, $$p = 1/2$$, on $$(0.5, 1, 1.5, 2)$$. The mask is $$(0, 0, 1, 1)$$. The kept units are scaled to 3 and 4.

<figure class="not-prose" style="margin:1.25rem 0;max-width:100%">
<svg viewBox="0 0 360 168" role="img" aria-label="Four units. Inputs 0.5 and 1 are dropped. Inputs 1.5 and 2 are kept and scaled to 3 and 4." style="width:100%;height:auto;display:block">
<text x="8" y="28" fill="currentColor" font-size="13">input</text>
<rect x="78" y="10" width="60" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="148" y="10" width="60" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="218" y="10" width="60" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="288" y="10" width="60" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="108" y="29" text-anchor="middle" fill="currentColor" font-size="13">0.5</text>
<text x="178" y="29" text-anchor="middle" fill="currentColor" font-size="13">1</text>
<text x="248" y="29" text-anchor="middle" fill="currentColor" font-size="13">1.5</text>
<text x="318" y="29" text-anchor="middle" fill="currentColor" font-size="13">2</text>
<text x="8" y="78" fill="currentColor" font-size="13">mask</text>
<rect x="78" y="60" width="60" height="28" rx="4" fill="var(--surface)" stroke="var(--danger)"></rect>
<rect x="148" y="60" width="60" height="28" rx="4" fill="var(--surface)" stroke="var(--danger)"></rect>
<rect x="218" y="60" width="60" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<rect x="288" y="60" width="60" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="108" y="79" text-anchor="middle" fill="currentColor" font-size="13">drop</text>
<text x="178" y="79" text-anchor="middle" fill="currentColor" font-size="13">drop</text>
<text x="248" y="79" text-anchor="middle" fill="currentColor" font-size="13">keep</text>
<text x="318" y="79" text-anchor="middle" fill="currentColor" font-size="13">keep</text>
<text x="8" y="128" fill="currentColor" font-size="13">scaled</text>
<rect x="78" y="110" width="60" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="148" y="110" width="60" height="28" rx="4" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<rect x="218" y="110" width="60" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<rect x="288" y="110" width="60" height="28" rx="4" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="108" y="129" text-anchor="middle" fill="currentColor" font-size="13">0</text>
<text x="178" y="129" text-anchor="middle" fill="currentColor" font-size="13">0</text>
<text x="248" y="129" text-anchor="middle" fill="currentColor" font-size="13">3</text>
<text x="318" y="129" text-anchor="middle" fill="currentColor" font-size="13">4</text>
</svg>
<figcaption style="margin-top:0.4rem;color:var(--ink-muted);font-size:0.875rem">Seed 0, keep probability 1/2. Kept units are multiplied by 2.</figcaption>
</figure>

```python
import random

activations = [0.5, 1.0, 1.5, 2.0]
p_keep = 0.5

def fmt(values):
    return "[" + ", ".join(f"{v:.4f}" for v in values) + "]"

rng = random.Random(0)
mask = [1.0 if rng.random() < p_keep else 0.0 for _ in activations]
scaled = [m * a / p_keep for m, a in zip(mask, activations)]
print(f"mask {fmt(mask)}")
print(f"scaled {fmt(scaled)}")

n_masks = 4000
rng = random.Random(0)
sum_scaled = [0.0] * len(activations)
sum_plain = [0.0] * len(activations)
for _ in range(n_masks):
    mask = [1.0 if rng.random() < p_keep else 0.0 for _ in activations]
    for i, value in enumerate(activations):
        sum_scaled[i] += mask[i] * value / p_keep
        sum_plain[i] += mask[i] * value
print(f"mean scaled {fmt([v / n_masks for v in sum_scaled])}")
print(f"mean plain {fmt([v / n_masks for v in sum_plain])}")
```

Tested with Python 3.12.3.

The script prints mask `[0.0000, 0.0000, 1.0000, 1.0000]` and scaled `[0.0000, 0.0000, 3.0000, 4.0000]`. Over 4,000 masks from the same seed, the scaled sample means are `[0.4983, 1.0005, 1.4797, 1.9970]`, next to the inputs. Without the $$1/p$$ factor the sample means are `[0.2491, 0.5002, 0.7399, 0.9985]`, next to half the inputs. The paper's expectation is exact. These two lines are a sample of 4,000.

At prediction I turn the mask off and I do not divide by $$p$$ again. The training scale already holds the expectation. Doing both, $$1/p$$ while training and $$p$$ at test time, shrinks the layer twice.

A downstream weight that saw 1.5 on a previous step sees 3 on this one, and 0 on a step that drops the unit. The partner is not a feature the next layer can count on. The paper's claim is that this breaks co-adaptations that fit the training set. [L2 regularization: the second term in the training objective](/knowledge/l2-regularization) penalizes large weights. Dropout penalizes depending on a particular unit being present.

I would freeze the seed, print one mask, and check the scaled sample mean against the input before I wire this into a training loop. A column that is present on every row is still present on every row the mask keeps. The mask does not remove it.
