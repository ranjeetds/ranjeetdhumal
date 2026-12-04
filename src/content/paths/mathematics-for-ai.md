---
title: Mathematics for AI
description: The mathematics that papers and code assume, in the order a model actually uses it. Every object is given a picture before a proof.
tags: [mathematics]
draft: false
level: foundational
topics: [mathematics, machine-learning]
overview: >
  The order follows the objects a training run actually touches. A dataset is a
  sample, so the mean and the shape it hides come first. A layer is a linear map,
  so linear algebra comes next. Training
  follows a slope, so derivatives come after the maps, and they use them.
  A model that emits probabilities is making a claim the probability module
  gives you the language to check. Optimization comes last because it
  is what you are doing with all of the above, under constraints you may not
  have noticed you set. Each module is a picture precise enough that a symbol
  in a paper refers to an object you have already seen.
outcome: Follow the notation in a paper or a codebase, and connect each symbol to a picture rather than treat it as decoration.
order: 4
modules:
  - title: "How to compute a sample mean and what it says"
    outcome: >
      You can tell a sample from the population it was drawn from, and you can
      say what the mean reports and what it leaves out.
    concepts:
      - "A sample is not the population: when a mean overclaims"
      - The mean
      - Shape and a tail
    why: >
      Every number a training run prints is computed on the rows in front of it.
      Those rows are a sample. A mean of a small or lopsided sample is a fact
      about that sample. The shape, including a tail that pulls the mean away
      from the pile, is not in the average.
    next: >
      The values in that sample are vectors once a model takes more than one
      number per example. The next module is the map a layer applies to them.
    article: /knowledge/sample-mean
    figure: sample-mean
    experiment: >
      Draw eight points and read the mean. Stay on that draw, raise the sample
      to 120, and watch the mean move toward the population.
  - title: "When a weight matrix is the map you meant"
    outcome: >
      You can describe a matrix as a transformation of space, and you can say
      which directions it preserves, stretches, or collapses.
    concepts:
      - Vectors as points and as arrows
      - Matrices as maps
      - Eigenvectors and rank
    why: >
      Every linear layer is this object. If a matrix is only a grid of numbers,
      the next layer's shape is bookkeeping. If it is a map, you can ask which
      information survived it. Low-rank structure, embeddings compared by angle,
      and a collapsed dimension are the same picture at different sizes.
    next: >
      The map is the forward pass. Changing a weight to reduce a loss requires
      a slope. That is the next module.
    article: /guides/weight-matrix-as-a-map
    figure: linear-map
    experiment: >
      Open Stretch. The unit circle becomes an ellipse, and the two ink arrows
      are the columns. Then choose Drop the vertical. One arrow lands on the
      origin and the rank reads 1.
  - title: "When to use a derivative instead of a lookup table"
    outcome: >
      You can compute a gradient for a small composed function and explain why
      it is a local fact, not a global ranking of importance.
    concepts:
      - Slope in one variable
      - The gradient vector
      - The chain rule
    why: >
      Backpropagation is this module applied to a graph. People who treat the
      gradient as "which feature matters" will misread a saliency map and a
      training run alike. The gradient is the steepest local increase of one
      function at one point. It can point into a wall. Knowing that keeps the
      optimizer from becoming a superstition.
    next: >
      Many of those functions are probabilities. The next module says what has
      to be true of a number before it deserves the name.
    article: /guides/when-to-use-a-derivative
    figure: gradient-descent
    experiment: >
      Keep the start and raise the learning rate until the status reads Left
      the frame. The slope at the start did not describe that step.
  - title: "When to check calibration before you set a threshold"
    outcome: >
      You can update a belief with Bayes' rule on a small example, and you can
      state what calibration would demand of a model's reported confidence.
    concepts:
      - Probability as weight on alternatives
      - Conditional probability
      - Calibration
    why: >
      A softmax emits numbers that add to one. That is necessary and not
      sufficient for them to be probabilities you should act on. Calibration is
      the missing test. Of the cases scored at 80 percent, the event should
      occur about 80 percent of the time. Decisions that skip the test inherit
      whatever bias the score has.
    next: >
      Training is the search for parameters that make a loss small. The last
      module is that search, including the constraints hiding inside it.
    article: /guides/when-to-check-calibration
  - title: "Gradient descent with a weight penalty in the update"
    outcome: >
      You can contrast a convex problem with a non-convex one, and you can name
      two constraints that a training setup imposes besides the loss.
    concepts:
      - Local and global minima
      - Step size and momentum
      - Penalties and normalization as constraints
    why: >
      The loss is not the whole problem. A weight penalty, a finite step, and a
      normalization layer all restrict the functions you can reach. Two runs
      with the same loss can learn different functions because they walked
      different constrained paths. "Lower training loss" is then not evidence
      of a better model until the constraints are part of the comparison.
    next: >
      The path ends when the symbols in a methods section refer to pictures.
      The machine-learning path uses those pictures on data.
    article: /knowledge/gradient-step-with-penalty
    figure: gradient-descent
    experiment: >
      Run Across the ridge, then Deeper valley. The update is the same kind of
      step. The start chooses the well.
---
