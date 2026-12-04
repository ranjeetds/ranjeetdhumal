---
title: "Calibration plots: does the stated probability match the frequency"
metaTitle: "Calibration plots for predicted probabilities"
description: "Calibration plots: does the stated probability match the frequency, covering binning predictions and comparing them to outcomes, with a diagram and code."
topic: mathematics
maturity: budding
publishedAt: 2026-11-27
tags: [calibration, probability]
objectives:
  - Define calibration as a comparison of stated chance and frequency.
  - Separate a sharp score from a calibrated one.
---

I bin stated confidences, then I compare each bin's average confidence with how often the predicted label was right. One row cannot show that. Guo, Pleiss, Sun, and Weinberger use M equal bins of width 1/M. These eight rows are a worked example, not a number from their paper. [When to check calibration before you set a threshold](/guides/when-to-check-calibration) is the decision that uses the plot.

$$
\mathrm{acc}(B_m)=\frac{1}{|B_m|}\sum_{i\in B_m}\mathbf{1}(\hat{y}_i=y_i)
$$

$$
\mathrm{conf}(B_m)=\frac{1}{|B_m|}\sum_{i\in B_m}\hat{p}_i
$$

$$
\mathrm{ECE}=\sum_{m=1}^{M}\frac{|B_m|}{n}\lvert\mathrm{acc}(B_m)-\mathrm{conf}(B_m)\rvert
$$

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface">
<p class="border-b border-line px-4 py-2 text-sm text-ink">Confidence against frequency</p>
<div class="min-w-0 px-3 py-4">
<div>
<svg viewBox="0 0 320 140" class="h-auto w-full text-ink"><line x1="28" y1="88" x2="292" y2="88" stroke="var(--line-strong)"></line><text x="28" y="112" fill="currentColor" font-size="12">0</text><text x="160" y="112" text-anchor="middle" fill="currentColor" font-size="12">0.5</text><text x="292" y="112" text-anchor="end" fill="currentColor" font-size="12">1</text><circle cx="94" cy="70" r="6" fill="var(--accent)"></circle><circle cx="94" cy="88" r="6" fill="none" stroke="var(--signal)" stroke-width="2"></circle><circle cx="94" cy="106" r="6" fill="none" stroke="var(--signal)" stroke-width="2"></circle><circle cx="226" cy="62" r="6" fill="var(--accent)"></circle><circle cx="226" cy="80" r="6" fill="none" stroke="var(--signal)" stroke-width="2"></circle><circle cx="226" cy="98" r="6" fill="var(--accent)"></circle><circle cx="292" cy="74" r="6" fill="var(--accent)"></circle><circle cx="292" cy="92" r="6" fill="var(--accent)"></circle></svg>
<p class="mt-2 text-sm leading-snug text-ink">Eight confidences. A filled dot means the predicted label was right.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 140" class="h-auto w-full text-ink"><line x1="28" y1="88" x2="292" y2="88" stroke="var(--line-strong)"></line><rect x="28" y="48" width="132" height="56" fill="var(--surface)" stroke="var(--line-strong)"></rect><rect x="160" y="48" width="132" height="56" fill="var(--raised)" stroke="var(--accent)"></rect><text x="94" y="80" text-anchor="middle" fill="currentColor" font-size="13">bin 1</text><text x="226" y="80" text-anchor="middle" fill="var(--accent)" font-size="13">bin 2</text><text x="28" y="124" fill="currentColor" font-size="12">0</text><text x="160" y="124" text-anchor="middle" fill="currentColor" font-size="12">1/2</text><text x="292" y="124" text-anchor="end" fill="currentColor" font-size="12">1</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">Bin 1 is (0, 1/2]. Bin 2 is (1/2, 1]. The cut is at one half.</p>
</div>
<div class="mt-4 border-t border-line pt-4">
<svg viewBox="0 0 320 180" class="h-auto w-full text-ink"><line x1="48" y1="148" x2="188" y2="148" stroke="var(--line-strong)"></line><line x1="48" y1="28" x2="48" y2="148" stroke="var(--line-strong)"></line><line x1="48" y1="148" x2="168" y2="28" stroke="var(--ink-faint)" stroke-dasharray="4 3"></line><circle cx="78" cy="108" r="6" fill="var(--accent)"></circle><circle cx="150" cy="52" r="6" fill="var(--signal)"></circle><text x="196" y="112" fill="var(--accent)" font-size="12">1/3 vs 1/4</text><text x="196" y="56" fill="var(--signal)" font-size="12">4/5 vs 17/20</text><text x="108" y="168" text-anchor="middle" fill="currentColor" font-size="12">confidence</text></svg>
<p class="mt-2 text-sm leading-snug text-ink">Bin 1 is above the diagonal: 1/3 versus 1/4. Bin 2 is below it: 4/5 versus 17/20.</p>
</div>
</div>
</figure>

```mermaid
flowchart TB
  P[Stated confidences] --> B[Equal-width bins]
  B --> C[Mean confidence]
  B --> A[Frequency correct]
  C --> E[Weighted absolute gap]
  A --> E
```

```python
import math
import sys
from fractions import Fraction

print("python", sys.version.split()[0])

rows = (
    (Fraction(1, 4), 1),
    (Fraction(1, 4), 0),
    (Fraction(1, 4), 0),
    (Fraction(3, 4), 1),
    (Fraction(3, 4), 0),
    (Fraction(3, 4), 1),
    (Fraction(1), 1),
    (Fraction(1), 1),
)
bins = 2
groups = [[] for _ in range(bins)]


def bin_index(confidence):
    # Right-closed bins of width 1/bins. A confidence of 0 would otherwise be -1.
    index = math.ceil(confidence * bins) - 1
    return min(max(index, 0), bins - 1)


for confidence, correct in rows:
    groups[bin_index(confidence)].append((confidence, correct))

ece = Fraction(0)
n = len(rows)
for index, group in enumerate(groups):
    count = len(group)
    accuracy = Fraction(sum(correct for _, correct in group), count)
    confidence = sum((p for p, _ in group), Fraction(0)) / count
    gap = abs(accuracy - confidence)
    ece += Fraction(count, n) * gap
    print("bin", index + 1)
    print("interval", f"({Fraction(index, bins)}, {Fraction(index + 1, bins)}]")
    print("count", count)
    print("accuracy", accuracy)
    print("confidence", confidence)
    print("gap", gap)
print("ece", ece)
print("zero_confidence_bin", bin_index(0) + 1)
```

Printed:

```text
python 3.12.3
bin 1
interval (0, 1/2]
count 3
accuracy 1/3
confidence 1/4
gap 1/12
bin 2
interval (1/2, 1]
count 5
accuracy 4/5
confidence 17/20
gap 1/20
ece 1/16
zero_confidence_bin 1
```

Tested with Python 3.12.3. The `fractions` module is in the standard library.

## Check

| Bin | Interval | Count | Accuracy | Confidence | Gap |
| --- | --- | --- | --- | --- | --- |
| 1 | (0, 1/2] | 3 | 1/3 | 1/4 | 1/12 |
| 2 | (1/2, 1] | 5 | 4/5 | 17/20 | 1/20 |

The ECE the script printed is 1/16. A perfect bin would have printed a gap of 0.

## Pitfalls

An empty bin has no frequency. This split has no empty bin, so both gaps are from rows that exist. Bin 2's confidence is 17/20 and its accuracy is 4/5. The script printed both, and they are not equal. A confidence of exactly 0 is outside the first interval, which is open at 0. The script still places it in bin 1, so the index cannot be negative. This example has no such row. Guo's diagram plots accuracy against confidence. A point off the diagonal is that gap.

## Sources

- Chuan Guo, Geoff Pleiss, Yu Sun, and Kilian Q. Weinberger. [On Calibration of Modern Neural Networks](https://arxiv.org/abs/1706.04599). Proceedings of the 34th International Conference on Machine Learning, PMLR 70, 2017. Reliability diagrams bin confidence into intervals of width 1/M. Equation (3) is the expected calibration error.

## Next

[When to check calibration before you set a threshold](/guides/when-to-check-calibration)
