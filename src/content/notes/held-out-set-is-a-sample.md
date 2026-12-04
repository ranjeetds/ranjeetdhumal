---
title: "A held-out set is still a sample, not the population"
metaTitle: "A held-out set is still a sample"
description: "A held-out set is still a sample, not the population, covering a held-out mean that still has a sample size, with a diagram, the formula, and runnable code."
topic: emerging-tech
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [evaluation, sampling]
prerequisites:
  - How to compute a sample mean and what it says
objectives:
  - Put a Wilson interval next to a held-out accuracy, with n written on it.
  - See the width shrink when the same outcomes are repeated and only n grows.
furtherReading:
  - title: NIST/SEMATECH e-Handbook, section 7.2.4.1
    href: https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm
---

I keep the sample size next to a held-out accuracy. The mean of the rows is [How to compute a sample mean and what it says](/knowledge/sample-mean). Twenty correct-or-wrong rows are still a sample, so the interval below still depends on n.

For a 95% interval, z is the 0.975 quantile of the standard normal. NIST section 7.2.4.1 writes the Wilson limits with that quantile and with its negative. The combined form is

$$
\frac{\hat{p} + \frac{z^{2}}{2n} \pm z\sqrt{\frac{\hat{p}(1-\hat{p})}{n} + \frac{z^{2}}{4n^{2}}}}{1 + \frac{z^{2}}{n}}
$$

The rows go in. The mean comes out. The width still knows n.

```mermaid
flowchart LR
  rows[Held-out rows] --> mean[Sample mean]
  mean --> band[Wilson interval]
```

Fifteen of the twenty rows are correct. A filled square is a 1.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 96" role="img">
<title>Twenty held-out rows, fifteen correct</title>
<text x="16" y="24" font-size="14" fill="currentColor">15 correct, n = 20</text>
<rect x="24" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="40" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="56" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="72" y="46" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="88" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="104" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="120" y="46" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="136" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="152" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="168" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="184" y="46" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="200" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="216" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="232" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="248" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="264" y="46" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="280" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="296" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="312" y="46" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="328" y="46" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<text x="16" y="84" font-size="13" fill="var(--ink-faint)">Filled square: correct. Open square: wrong.</text>
</svg>

The mean of that strip is 0.75.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 110" role="img">
<title>The same rows with the mean marked</title>
<text x="16" y="22" font-size="14" fill="currentColor">mean 0.75</text>
<rect x="24" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="40" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="56" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="72" y="40" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="88" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="104" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="120" y="40" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="136" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="152" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="168" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="184" y="40" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="200" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="216" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="232" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="248" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="264" y="40" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="280" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="296" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<rect x="312" y="40" width="12" height="12" rx="2" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="328" y="40" width="12" height="12" rx="2" fill="var(--accent)"></rect>
<line x1="40" y1="78" x2="320" y2="78" stroke="var(--line-strong)"></line>
<circle cx="250" cy="78" r="5" fill="var(--accent)"></circle>
<text x="196" y="100" font-size="13" fill="currentColor">0.75</text>
</svg>

The whisker is the Wilson interval. n sits on it.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 120" role="img">
<title>Wilson interval for the held-out accuracy, with n labeled</title>
<text x="16" y="22" font-size="14" fill="currentColor">Wilson interval, n = 20</text>
<line x1="40" y1="62" x2="320" y2="62" stroke="var(--line-strong)"></line>
<line x1="188.8" y1="48" x2="188.8" y2="76" stroke="var(--accent)" stroke-width="2"></line>
<line x1="288.7" y1="48" x2="288.7" y2="76" stroke="var(--accent)" stroke-width="2"></line>
<line x1="188.8" y1="62" x2="288.7" y2="62" stroke="var(--accent)" stroke-width="4"></line>
<circle cx="250" cy="62" r="5" fill="var(--ink)"></circle>
<text x="32" y="96" font-size="13" fill="var(--ink-faint)">0</text>
<text x="312" y="96" font-size="13" fill="var(--ink-faint)">1</text>
<text x="214" y="44" font-size="13" fill="currentColor">n = 20</text>
</svg>

## The interval

Standard library only. The second call concatenates the same 20 outcomes fifty times, so the mean stays put and only n changes. That is not a new draw from a population.

```python
import statistics

held_out = [1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1]


def wilson(correct, z):
    n = len(correct)
    phat = statistics.mean(correct)
    z2 = z * z
    denom = 1 + z2 / n
    center = (phat + z2 / (2 * n)) / denom
    half = (z / denom) * (phat * (1 - phat) / n + z2 / (4 * n * n)) ** 0.5
    return n, phat, center - half, center + half


z = statistics.NormalDist().inv_cdf(0.975)
n, phat, low, high = wilson(held_out, z)
print("z", z)
print("held_out", "".join(str(bit) for bit in held_out))
print("n", n)
print("correct", sum(held_out))
print("p_hat", phat)
print("wilson_low", low)
print("wilson_high", high)
print("width", high - low)

repeated = held_out * 50
n2, phat2, low2, high2 = wilson(repeated, z)
print("repeated_n", n2)
print("repeated_p_hat", phat2)
print("repeated_low", low2)
print("repeated_high", high2)
print("repeated_width", high2 - low2)
print("narrower", (high2 - low2) < (high - low))
```

Printed:

```text
z 1.9599639845400536
held_out 11101101110111101101
n 20
correct 15
p_hat 0.75
wilson_low 0.531299122381256
wilson_high 0.8881382985923343
width 0.3568391762110783
repeated_n 1000
repeated_p_hat 0.75
repeated_low 0.7222397197409139
repeated_high 0.7758469010163086
repeated_width 0.053607181275394655
narrower True
```

Tested with Python 3.12.3.

## Check

The script printed `p_hat` 0.75 on n = 20, with Wilson bounds 0.531299122381256 and 0.8881382985923343. Repeating those outcomes until n = 1000 left the mean at 0.75 and cut the width from 0.3568391762110783 to 0.053607181275394655. [Train loss versus test loss: the claim about the next batch](/knowledge/train-versus-test-loss) names which batch the mean is about. The width says how tightly this batch pinned it.

## Pitfalls

| Mistake | What it does |
| --- | --- |
| Quote 0.75 and leave n off | The same mean at n = 20 and n = 1000 is not the same claim. The script's two widths are the difference. |
| Use the Wald form near 0 or 1 | NIST shows that Wald's lower limit can be negative. The Wilson lower limit on this run stayed positive. |
| Treat the repeated list as new rows | `held_out * 50` copies the same outcomes. A new sample is a different draw. |
| Tune on these rows, then quote the interval | The interval assumes the rows did not choose the model. That break is [Data leakage: how to spot and prevent it](/knowledge/data-leakage). |

## Sources

NIST/SEMATECH e-Handbook of Statistical Methods, [section 7.2.4.1, Confidence intervals](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm). The page gives the Wilson limits, attributes the method to Wilson (1927), and cites Brown, Cai, and DasGupta (2001) and Agresti and Coull (1998). It also prints the Wald interval and notes that its lower limit can be negative.

Lawrence D. Brown, T. Tony Cai, and Anirban DasGupta. [Interval Estimation for a Binomial Proportion](https://doi.org/10.1214/ss/1009213286). Statistical Science, volume 16, issue 2 (2001), pages 101–133.

NIST/SEMATECH, [section 1.3.5.1, Measures of Location](https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm), defines the mean as the sum of the data points divided by how many there are. The local account of that definition is the sample-mean note linked above.

## Next

[Reproducible ML experiments: seed, split, and command](/knowledge/reproducible-ml-experiments)
