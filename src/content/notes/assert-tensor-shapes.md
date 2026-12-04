---
title: "Print and assert tensor shapes at the function boundary"
metaTitle: "Assert tensor shapes at the boundary"
description: "Print and assert tensor shapes at the function boundary, covering an assert on shape at a function door, with a step-through figure and a short code check."
topic: python-cs
maturity: budding
publishedAt: 2026-11-27
tags: [shapes, debugging]
objectives:
  - Treat shapes as part of a function's contract.
  - Turn a print that saved you into an assertion that stays.
---

Most tensor bugs are shape bugs. A function received (batch, time, width) and read the last axis as time. A reduction dropped the batch. A broadcast stretched a vector across the wrong dimension and returned a shape that looked plausible. The values are then wrong in a way no loss curve will explain cleanly. The shape would have explained it at the door.

Print the shape where an array enters a function and where a result leaves it, with a name. Do it for the batch that misbehaves, not for a diagram of the network. When the printed shape matches the contract, replace the print with an assertion so the next change fails at the boundary instead of ten layers later. [NumPy broadcasting is a shape rule](/knowledge/numpy-broadcasting) and [The axis you reduce is the claim you are making](/knowledge/reduction-axis) are the two contracts worth asserting first.

## What else to print once

Print the dtype and whether the array is a view, if a later in-place write is possible. [A NumPy view is not a copy](/knowledge/numpy-views-versus-copies) is why a correct-looking shape can still share memory with a tensor you meant to freeze. One line that says shape, dtype, and "this is a view" is enough. A full dump of the values is how the signal gets lost.

## What this does not say

A shape that matches is not a value that is right. The assertion catches the axis errors. It does not catch a wrong weight, a leaked column, or a label that was shifted by one. Keep a single-row numerical check beside the shape check. They fail differently, and you want both failures loud.
