---
title: "Reproducible ML experiments: seed, split, and command"
metaTitle: "Reproducible ML experiments"
description: "Reproducible ML experiments: seed, split, and command, covering the seed, split, and command needed to rerun one number, with one diagram and runnable code."
topic: emerging-tech
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [reproducibility, method]
prerequisites:
  - A random seed makes a draw repeatable
objectives:
  - Rerun one held-out mean from a seed, a split size, and a command.
  - Report the sample variance of that mean across seeds.
furtherReading:
  - title: The Machine Learning Reproducibility Checklist, v2.0
    href: https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf
---

I can rerun a number when the seed, the split, and the command are the whole procedure. [A random seed makes a draw repeatable](/knowledge/random-seed) is the seed. The split here is the first `test_n` rows after a shuffle. The command is the call that ties them together. Twelve fixed rows are the fixture.

Across K seeds, the sample variance of the held-out means is

$$
s^{2} = \frac{1}{K-1}\sum_{k=1}^{K}(\hat{p}_k - \bar{p})^{2}
$$

`statistics.variance` is that sum. The docs call it the sample variance with Bessel's correction, N−1 degrees of freedom.

```mermaid
flowchart LR
  seed[Seed] --> command[One command]
  split[Split] --> command
  command --> number[Printed number]
```

Seed 0, and a test split of four rows.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 96" role="img">
<title>Seed and split size for one rerun</title>
<rect x="16" y="28" width="150" height="48" rx="6" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="28" y="48" font-size="12" fill="var(--accent)">Seed</text>
<text x="28" y="66" font-size="16" fill="currentColor">0</text>
<rect x="186" y="28" width="158" height="48" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="198" y="48" font-size="12" fill="var(--ink-faint)">Split</text>
<text x="198" y="66" font-size="16" fill="var(--ink-faint)">test_n = 4</text>
</svg>

The command, and the test rows it printed for seed 0.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 108" role="img">
<title>The command and the four test rows from seed 0</title>
<rect x="16" y="16" width="328" height="36" rx="6" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="28" y="39" font-size="13" fill="currentColor">held_out_mean(seed=0, rows, test_n=4)</text>
<rect x="16" y="64" width="36" height="28" rx="4" fill="var(--accent)"></rect>
<rect x="58" y="64" width="36" height="28" rx="4" fill="var(--accent)"></rect>
<rect x="100" y="64" width="36" height="28" rx="4" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<rect x="142" y="64" width="36" height="28" rx="4" fill="var(--raised)" stroke="var(--line-strong)"></rect>
<text x="190" y="83" font-size="14" fill="currentColor">1, 1, 0, 0</text>
</svg>

The same command a second time. The mean matches. Eight seeds are the spread, not a second definition of the seed.

<svg style="display:block;width:100%;height:auto;max-width:100%;color:inherit" viewBox="0 0 360 108" role="img">
<title>A second call with seed 0 matches, and eight seeds have a variance</title>
<rect x="16" y="16" width="156" height="76" rx="6" fill="var(--raised)" stroke="var(--accent)"></rect>
<text x="28" y="40" font-size="12" fill="var(--accent)">Second call</text>
<text x="28" y="62" font-size="16" fill="currentColor">0.5</text>
<text x="28" y="80" font-size="12" fill="currentColor">seed_0_match True</text>
<rect x="188" y="16" width="156" height="76" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
<text x="200" y="40" font-size="12" fill="var(--ink-faint)">Seeds 0 to 7</text>
<text x="200" y="62" font-size="14" fill="currentColor">variance</text>
<text x="200" y="80" font-size="12" fill="currentColor">0.025669642857142856</text>
</svg>

## Seed, split, command

Standard library only. `random.Random(seed)` is one generator. The shuffle order is the one CPython 3.12.3 produced. A different Python can shuffle differently. The match between two calls is the check that does not depend on that.

```python
import random
import statistics

rows = [0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0]


def held_out_mean(seed, rows, test_n):
    order = list(rows)
    random.Random(seed).shuffle(order)
    test = order[:test_n]
    return statistics.mean(test), test


command = "held_out_mean(seed=0, rows, test_n=4)"
first, test_first = held_out_mean(0, rows, 4)
second, test_second = held_out_mean(0, rows, 4)
other, test_other = held_out_mean(1, rows, 4)
print("command", command)
print("seed_0_a", first, test_first)
print("seed_0_b", second, test_second)
print("seed_0_match", first == second and test_first == test_second)
print("seed_1", other, test_other)
scores = [held_out_mean(seed, rows, 4)[0] for seed in range(8)]
center = statistics.mean(scores)
manual = sum((score - center) ** 2 for score in scores) / (len(scores) - 1)
print("scores", scores)
print("k", len(scores))
print("mean_across_seeds", center)
print("variance_across_seeds", statistics.variance(scores))
print("manual_n_minus_1", manual)
print("variance_matches", statistics.variance(scores) == manual)
```

Printed:

```text
command held_out_mean(seed=0, rows, test_n=4)
seed_0_a 0.5 [1, 1, 0, 0]
seed_0_b 0.5 [1, 1, 0, 0]
seed_0_match True
seed_1 0.25 [1, 0, 0, 0]
scores [0.5, 0.25, 0.5, 0.75, 0.5, 0.75, 0.5, 0.5]
k 8
mean_across_seeds 0.53125
variance_across_seeds 0.025669642857142856
manual_n_minus_1 0.025669642857142856
variance_matches True
```

Tested with Python 3.12.3.

## Check

Seed 0 printed 0.5 and the test rows `[1, 1, 0, 0]` on both calls, so `seed_0_match` printed True. Seed 1 printed 0.25. Across seeds 0 through 7 the mean printed 0.53125 and the variance printed 0.025669642857142856, matching the N−1 sum. One repeated number is still a sample of runs. [A held-out set is still a sample, not the population](/knowledge/held-out-set-is-a-sample) is the matching limit on the rows.

## Pitfalls

| Mistake | What it does |
| --- | --- |
| Publish the seed and not the split | `test_n` and the row list are part of the command. The seed alone does not name which four rows were scored. |
| Expect this shuffle on another Python | The printed rows are from CPython 3.12.3. The match of two calls with seed 0 is the part that the procedure fixes. |
| Treat a reproduced 0.5 as a true claim | The procedure lets the next person obtain the comparison. It does not pick the sentence the comparison can carry. |
| Report one seed when K is 8 | The checklist asks for the number of evaluation runs and for variation. The variance line is that variation for this fixture. |

## Sources

Joelle Pineau. [The Machine Learning Reproducibility Checklist (v2.0, 7 April 2020)](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf). It asks for the train, validation, and test split, for a precise command that reproduces the result table, for the exact number of evaluation runs, and for central tendency with variation.

Joelle Pineau, Philippe Vincent-Lamarre, Koustuv Sinha, Vincent Larivière, Alina Beygelzimer, Florence d'Alché-Buc, Emily Fox, and Hugo Larochelle. [Improving Reproducibility in Machine Learning Research](https://arxiv.org/abs/2003.12206). arXiv:2003.12206, 2020. The abstract defines reproducibility as obtaining similar results, using the same code and the same data when they are available.

Python Software Foundation. [random — Generate pseudo-random numbers](https://docs.python.org/3/library/random.html) and [statistics — Mathematical statistics functions](https://docs.python.org/3/library/statistics.html). `statistics.variance` is documented as the sample variance with Bessel's correction.

## Next

[A held-out set is still a sample, not the population](/knowledge/held-out-set-is-a-sample)
