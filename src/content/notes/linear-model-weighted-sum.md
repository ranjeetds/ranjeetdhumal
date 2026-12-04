---
title: "A linear model is a weighted sum plus a bias"
metaTitle: "A linear model is a weighted sum"
description: "A linear model is a weighted sum plus a bias, covering the prediction as a weighted sum plus bias, with a figure, the formula, and a snippet you can run."
topic: machine-learning
maturity: budding
publishedAt: 2026-11-27
tags: [linear-models]
prerequisites:
  - "What a supervised learning problem is"
objectives:
  - "Compute a prediction as a weighted sum plus a bias."
  - "Point at the bias as a term that does not multiply a feature."
furtherReading:
  - title: "Linear decision boundaries and why logistic regression stays flat"
    href: /knowledge/linear-decision-boundary
---

A linear model multiplies each feature by its own weight, adds those products, and adds a bias. One feature is the line in [What a supervised learning problem is](/knowledge/supervised-learning-problem). Here there are two.

$$
\hat{y} = w \cdot x + b = \sum_j w_j x_j + b
$$

<figure>
<svg viewBox="0 0 360 168" class="h-auto w-full text-ink" role="img" aria-label="Products 6 and -4 sum with bias 1 to prediction 3">
  <rect x="16" y="28" width="72" height="36" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
  <rect x="16" y="100" width="72" height="36" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
  <rect x="124" y="64" width="88" height="40" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
  <rect x="248" y="64" width="96" height="40" rx="6" fill="var(--raised)" stroke="var(--accent)"></rect>
  <line x1="88" y1="46" x2="124" y2="76" stroke="var(--accent)" stroke-width="1.5"></line>
  <line x1="88" y1="118" x2="124" y2="92" stroke="var(--accent)" stroke-width="1.5"></line>
  <line x1="212" y1="84" x2="248" y2="84" stroke="var(--accent)" stroke-width="1.5"></line>
  <text x="52" y="52" text-anchor="middle" fill="currentColor" font-size="14">6</text>
  <text x="52" y="124" text-anchor="middle" fill="currentColor" font-size="14">−4</text>
  <text x="168" y="89" text-anchor="middle" fill="currentColor" font-size="14">sum 2</text>
  <text x="296" y="80" text-anchor="middle" fill="currentColor" font-size="13">+ bias 1</text>
  <text x="296" y="96" text-anchor="middle" fill="currentColor" font-size="13">predict 3</text>
</svg>
<figcaption>Weights 2 and −1 times features 3 and 4. The products are 6 and −4. Bias 1 makes the prediction 3.</figcaption>
</figure>

## Two features

Weights (2, −1), features (3, 4), bias 1.

```python
import sys

def predict(weights, features, bias):
    if len(weights) != len(features):
        raise ValueError("weights and features must have the same length")
    total = bias
    products = []
    for weight, feature in zip(weights, features):
        product = weight * feature
        products.append(product)
        total += product
    return products, total

print("python", sys.version.split()[0])
products, prediction = predict((2, -1), (3, 4), 1)
print("products", products)
print("prediction", prediction)
```

Printed:

```text
python 3.12.3
products [6, -4]
prediction 3
```

Tested with Python 3.12.3.

The level set of this sum is flat. A logistic function of the same sum stays on that flat cut. That picture is [Linear decision boundaries and why logistic regression stays flat](/knowledge/linear-decision-boundary).

## Check

I multiply 2 by 3 and −1 by 4, add the bias 1, and get 3.

## Pitfalls

| Pitfall | What I watch |
| --- | --- |
| Comparing weights in different units | Each weight is the change in the sum when its feature moves by one. The units are the feature's units. |
| Folding the bias into a feature by mistake | The bias is added once. It does not multiply x1 or x2. |
| Expecting the sum to bend | Products of features, or a later nonlinearity, are a different family. |

## Sources

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. [Deep Learning](https://www.deeplearningbook.org/), MIT Press, 2016. Chapter 5, section 5.1.4, Example: Linear Regression, in [Machine Learning Basics](https://www.deeplearningbook.org/contents/ml.html).

## Next

[Linear decision boundaries and why logistic regression stays flat](/knowledge/linear-decision-boundary)
