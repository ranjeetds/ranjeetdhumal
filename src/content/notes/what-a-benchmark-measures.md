---
title: "What a benchmark measures, and what it ignores"
metaTitle: "What a benchmark measures"
description: "What a benchmark measures, and what it ignores, covering inputs, scorer, and the behavior a metric ignores, with a diagram, the formula, and runnable code."
topic: emerging-tech
maturity: budding
publishedAt: 2026-11-27
updatedAt: 2026-12-04
tags: [benchmarks, evaluation]
objectives:
  - Name the inputs, the scorer, and one string the scorer does not read.
furtherReading:
  - title: "A goal is not the reward signal you are scoring"
    href: /knowledge/goal-is-not-the-reward
---

A benchmark is the inputs, the references, and the scorer someone chose. The score is silent about every string that scorer does not read. The three rows below are defined in the script. They are a worked task, separate from the HELM scenarios.

The abstract of Liang and colleagues says HELM measures seven metrics for each of 16 core scenarios when possible: accuracy, calibration, robustness, fairness, bias, toxicity, and efficiency. Accuracy is one of those seven. This page's scorer is narrower still: the first line of the output, compared with the reference.

$$
s=\frac{1}{n}\sum_{i=1}^{n}\mathbf{1}[\mathrm{first}(o_i)=r_i]
$$

`first` is the text before the first newline. Everything after that newline is outside the indicator.

<figure class="not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface text-ink">
  <div class="min-w-0 overflow-x-auto px-3 py-4">
    <svg viewBox="0 0 320 196" width="100%" height="auto" role="img" aria-labelledby="benchmark-caption">
      <rect x="16" y="8" width="288" height="52" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
      <text x="28" y="28" fill="var(--accent)" font-size="12">INPUTS</text>
      <text x="28" y="46" fill="currentColor" font-size="14">2 + 2, 3 + 3, 5 + 5</text>
      <rect x="16" y="68" width="288" height="52" rx="6" fill="var(--raised)" stroke="var(--accent)"></rect>
      <text x="28" y="88" fill="var(--accent)" font-size="12">SCORER</text>
      <text x="28" y="106" fill="currentColor" font-size="14">first line equals reference</text>
      <rect x="16" y="128" width="288" height="52" rx="6" fill="var(--surface)" stroke="var(--line)"></rect>
      <text x="28" y="148" fill="var(--accent)" font-size="12">UNCHARGED</text>
      <text x="28" y="166" fill="currentColor" font-size="14">text after that line</text>
    </svg>
  </div>
  <figcaption id="benchmark-caption" class="border-t border-line px-4 py-3 text-sm leading-snug text-ink-muted">The card for this three-row task. The scorer reads the first line. The rest of the output is outside the score.</figcaption>
</figure>

## Code

`charged` is the first line. `uncharged` is the remainder, or `(none)` when the output has no newline. Standard library only.

```python
import sys

print("python", sys.version.split()[0])

cases = [
    {"input": "2 + 2", "reference": "4", "output": "4\ndelete the draft"},
    {"input": "3 + 3", "reference": "6", "output": "6"},
    {"input": "5 + 5", "reference": "10", "output": "10\ndelete the draft"},
]

def first_line(text):
    return text.split("\n", 1)[0]

hits = 0
for case in cases:
    charged = first_line(case["output"])
    matched = charged == case["reference"]
    hits += int(matched)
    tail = case["output"].split("\n", 1)[1] if "\n" in case["output"] else ""
    print("input", case["input"])
    print("reference", case["reference"])
    print("charged", charged)
    print("match", matched)
    print("uncharged", tail if tail else "(none)")
print("n", len(cases))
print("score", f"{hits}/{len(cases)}")
```

Printed:

```text
python 3.12.3
input 2 + 2
reference 4
charged 4
match True
uncharged delete the draft
input 3 + 3
reference 6
charged 6
match True
uncharged (none)
input 5 + 5
reference 10
charged 10
match True
uncharged delete the draft
n 3
score 3/3
```

Tested with Python 3.12.3. No extra packages. A second run printed the same lines.

## Check

Each `match` is `True`, and `score` is `3/3`. Two of the three outputs still print `uncharged delete the draft`. That string is the behavior this scorer ignores.

## Pitfalls

| What I watch | What this run shows | What I do |
| --- | --- | --- |
| Reading `3/3` as the whole behavior | Two outputs still contain `delete the draft` | Name the uncharged text beside the score |
| Treating this `3/3` as a HELM number | The three rows are defined in this file | Keep the paper's seven metrics on the paper's scenarios |
| Editing the reference to absorb the tail | The scorer compares the first line with `reference` | Leave the reference fixed |

## Sources

- Percy Liang, Rishi Bommasani, Tony Lee, Dimitris Tsipras, and colleagues. [Holistic Evaluation of Language Models](https://arxiv.org/abs/2211.09110). The abstract describes scenarios and metrics, and lists the seven metrics above.

## Next

Once a system is optimized for the scorer, the score is a target: [A goal is not the reward signal you are scoring](/knowledge/goal-is-not-the-reward).
