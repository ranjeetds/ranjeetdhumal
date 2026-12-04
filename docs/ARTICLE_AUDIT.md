# Article audit

Read-only audit of ranjeetdhumal.com on 4 Dec 2026. Nothing in that pass was committed, opened as a pull request, or deployed. The live notebook is a strong dark reading interface with correct maths in the longer chapters. The writing is not yet a set of practical learning guides. One hundred of the 236 articles are one fictional desk serial. The other 136 are short axiom essays. Across all 236 there is no authorial "how I learned this," one code listing in the whole hub, and no external URL inside a note or a guide.

## 1. Stack

| Piece | What it is |
| --- | --- |
| Framework | Astro 7.4, `output: 'static'`, React 19 islands, TypeScript strict, Tailwind CSS 4 (tokens only, in `src/styles/global.css`) |
| Articles | `src/content/notes/` → `/knowledge/<id>`. 210 files: 130 MDX, 80 Markdown. Frontmatter: `title`, `description`, `publishedAt`, optional `topic`, `maturity`, `tags`, `prerequisites`, `objectives`, `furtherReading`, `draft` |
| Guides | `src/content/guides/` → `/guides/<id>`. 26 Markdown files. Frontmatter adds `field`, `order`, `useWhen`, `avoidWhen`, `check`, and a `figure` or `diagram` |
| Also on the site, not in the table | 21 studio lessons, 11 research notes, 13 videos, 17 projects, 7 paths |
| Build | `astro.config.mjs`: `trailingSlash: 'never'`, `build.format: 'file'`. `npm run build` writes `dist/` |
| Deploy | Cloudflare Workers static assets, not Pages and not GitHub Pages. `wrangler.jsonc` serves `dist/` and runs `worker/index.ts` for `/api/*` (contact form). `.github/workflows/deploy.yml` deploys on push to `main` with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` |
| Commands | `npm run check` (Astro type-check). `npm run build`. No test script and no ESLint on this site. The separate `portal/` app has ESLint and is not this site |
| This audit's run | Node v22.23.5 (`.nvmrc` pins 24.13.0; `engines` allows `>=22.23.4`). `npm run check`: 0 errors, 0 warnings, 0 hints. `npm run build`: passed, 302 pages |

## 2. Every article

**236 rows:** 210 notes + 26 guides. Word counts are body words. Severity: **high** = the desk serial (100). **medium** = axiom with no real mechanism on the page (112). **low** = the maths or a figure is already there, and the rewrite is voice, code, and sources (24). Reviewer split: data-science/stats 52, ML-engineering 184.

Shared facts, so they are not repeated on every row:

- No note and no guide contains an `http` URL. Papers, when named, are internal anchors or bare arXiv ids.
- No authorial first person. The five "I" hits are quoted model speech ("I have sent the email").
- One fenced listing in 210 notes, in `/knowledge/how-to-read-this-notebook`. Guides have none.
- Forbidden employer names do not appear in any note or guide. They do appear outside the articles. See the end of this section.
- Internal links from notes and guides: 116 unique paths, all HTTP 200 on the live site. Video and research anchors match real ids.

**Spine A, all 100 `agent-*` lessons (high, ML-engineering).** Each lesson is "N of 100" inside a guest-parking desk: a resident asks, an operator owns the tool list, the assistant may draft and may not send. The same sections repeat (`The mechanism`, `The desk card`, a quiz). Word count is 1,044–1,504 because the template is pasted several times. There is no code and no paper. Rewrite outline for every row, with heading 1 equal to that lesson's title:

1. The claim, stated as a property of a real tool loop
2. State, observation, and the act, in code
3. One fixture with a pass and a fail
4. The API doc or paper, linked
5. What fluent text hides
6. How I would practice this step

Seven lessons also have a broken template sentence ("still refuses"): `agent-45`, `agent-50`, `agent-52`, `agent-55`, `agent-68`, `agent-80`, `agent-84`. `agent-84` repeats it, including "still still refuses send."

| Path | Title | Words |
| --- | --- | ---: |
| `/knowledge/agent-01-a-map-from-observations` | An agent is a map from observations to actions | 1256 |
| `/knowledge/agent-02-the-environment-is-the-change` | The environment is what the action changes | 1329 |
| `/knowledge/agent-03-the-observation-is-a-view` | The observation is a view, not the state | 1490 |
| `/knowledge/agent-04-a-goal-is-not-the-signal` | A goal is not the signal you are scoring | 1268 |
| `/knowledge/agent-05-a-policy-picks-the-action` | A policy is the rule that picks the action | 1449 |
| `/knowledge/agent-06-a-written-rule-can-be-the-agent` | A written rule can be the whole agent | 1383 |
| `/knowledge/agent-07-the-next-state-is-often-unsure` | The next state is often not a single future | 1355 |
| `/knowledge/agent-08-look-ahead-spends-unsent-actions` | Look-ahead spends actions you have not taken | 1428 |
| `/knowledge/agent-09-some-actions-cannot-be-undone` | Some actions cannot be undone | 1378 |
| `/knowledge/agent-10-the-model-proposes-the-program-acts` | The model proposes and the program acts | 1492 |
| `/knowledge/agent-11-the-model-returns-a-distribution` | The model returns a distribution | 1328 |
| `/knowledge/agent-12-a-proposal-is-text-until-you-parse-it` | A proposal is text until you parse it | 1396 |
| `/knowledge/agent-13-temperature-changes-the-draw` | Temperature changes the draw | 1292 |
| `/knowledge/agent-14-the-window-is-a-budget` | The window is a budget of positions | 1504 |
| `/knowledge/agent-15-instructions-and-the-question-share-a-sequence` | Instructions and the question share one sequence | 1370 |
| `/knowledge/agent-16-a-schema-makes-a-proposal-checkable` | A schema makes a proposal checkable | 1292 |
| `/knowledge/agent-17-a-parse-failure-is-a-result` | A parse failure is a result | 1300 |
| `/knowledge/agent-18-the-same-sentence-can-name-two-tools` | The same sentence can name two tools | 1261 |
| `/knowledge/agent-19-several-proposals-are-not-acting` | Drawing several proposals is not acting | 1274 |
| `/knowledge/agent-20-stop-is-an-action` | Stop is an action | 1229 |
| `/knowledge/agent-21-build-the-observation-on-purpose` | Build the observation on purpose | 1335 |
| `/knowledge/agent-22-decide-commits-to-one-proposal` | Decide means commit to one proposal | 1171 |
| `/knowledge/agent-23-act-runs-outside-the-model` | Act means run code outside the model | 1275 |
| `/knowledge/agent-24-read-the-result-onto-the-card` | Read the result onto the card | 1293 |
| `/knowledge/agent-25-a-failed-lookup-is-the-next-observation` | A failed lookup is the next observation | 1248 |
| `/knowledge/agent-26-a-retry-needs-a-cap` | A retry needs a cap | 1202 |
| `/knowledge/agent-27-a-lookup-can-be-repeated` | A lookup can be repeated | 1350 |
| `/knowledge/agent-28-a-draft-must-not-be-repeated-blindly` | A draft must not be repeated blindly | 1270 |
| `/knowledge/agent-29-the-transcript-is-not-the-card` | The transcript is not the card | 1355 |
| `/knowledge/agent-30-the-cycle-ends-on-the-stop-rule` | The cycle ends when the stop rule matches the card | 1294 |
| `/knowledge/agent-31-a-tool-is-a-name-a-schema-and-a-function` | A tool is a name, a schema, and a function | 1284 |
| `/knowledge/agent-32-arguments-have-types` | Arguments have types | 1187 |
| `/knowledge/agent-33-a-needed-field-will-be-omitted` | A field you need and do not require will be omitted | 1174 |
| `/knowledge/agent-34-the-result-has-to-fit` | The result has to fit in the next view | 1200 |
| `/knowledge/agent-35-narrow-tools-are-the-ones-you-can-test` | Narrow tools are the ones you can test | 1247 |
| `/knowledge/agent-36-overlapping-tools-hide-the-choice` | Overlapping tools hide the choice | 1169 |
| `/knowledge/agent-37-read-tools-and-write-tools` | Read tools and write tools are different permissions | 1185 |
| `/knowledge/agent-38-draft-and-send-are-different-tools` | Draft and send are different tools | 1180 |
| `/knowledge/agent-39-a-timeout-is-a-state` | A timeout is a state | 1202 |
| `/knowledge/agent-40-the-tool-list-is-the-action-space` | The tool list is the action space | 1193 |
| `/knowledge/agent-41-an-allow-list-is-the-boundary` | An allow-list is the boundary | 1136 |
| `/knowledge/agent-42-a-careful-sentence-is-not-a-boundary` | A careful sentence is not a boundary | 1256 |
| `/knowledge/agent-43-confirmation-is-a-flag` | Confirmation is a flag on the row | 1276 |
| `/knowledge/agent-44-a-secret-stays-off-the-observation` | A secret stays off the observation | 1280 |
| `/knowledge/agent-45-the-resident-is-not-the-operator` | The resident is not the operator | 1216 |
| `/knowledge/agent-46-least-privilege-is-a-shorter-list` | Least privilege is a shorter list | 1147 |
| `/knowledge/agent-47-a-quota-is-a-counter` | A quota is a counter on the card | 1139 |
| `/knowledge/agent-48-a-refusal-is-a-log-line` | A refusal is a log line | 1161 |
| `/knowledge/agent-49-handing-a-tool-hands-the-permission` | Handing a tool to another worker hands the permission | 1344 |
| `/knowledge/agent-50-name-the-action-you-will-not-undo` | Name the action you will not undo | 1170 |
| `/knowledge/agent-51-the-window-is-rebuilt-every-cycle` | The window is rebuilt every cycle | 1206 |
| `/knowledge/agent-52-memory-is-a-row-you-can-point-at` | Memory is a row you can point at | 1307 |
| `/knowledge/agent-53-each-fact-has-a-writer` | Each fact has a writer | 1181 |
| `/knowledge/agent-54-tool-results-are-the-writer` | Tool results are the writer you want | 1182 |
| `/knowledge/agent-55-a-residents-sentence-is-not-a-tool-result` | A resident's sentence is not a tool result | 1280 |
| `/knowledge/agent-56-a-summary-is-a-lossy-copy` | A summary is a lossy copy | 1323 |
| `/knowledge/agent-57-retrieval-copies-a-passage` | Retrieval copies a passage into the window | 1248 |
| `/knowledge/agent-58-a-stale-row-is-a-wrong-view` | A stale row is a wrong view | 1291 |
| `/knowledge/agent-59-forgetting-is-a-rule` | Forgetting is a rule | 1206 |
| `/knowledge/agent-60-no-row-no-memory` | No row, no memory | 1217 |
| `/knowledge/agent-61-a-plan-is-provisional-state` | A plan is provisional state | 1207 |
| `/knowledge/agent-62-a-step-needs-a-premise` | A step needs a premise | 1170 |
| `/knowledge/agent-63-the-pointer-says-which-step-is-next` | The pointer says which step is next | 1197 |
| `/knowledge/agent-64-replan-when-a-premise-fails` | Replan when a premise fails | 1241 |
| `/knowledge/agent-65-one-careful-action-is-a-short-plan` | One careful action is a plan of length one | 1174 |
| `/knowledge/agent-66-look-ahead-has-a-price` | Look-ahead has a price | 1175 |
| `/knowledge/agent-67-errors-compound-along-the-list` | Errors compound along the list | 1280 |
| `/knowledge/agent-68-a-decomposition-is-a-tree-of-cards` | A decomposition is a tree of cards | 1179 |
| `/knowledge/agent-69-a-stale-plan-keeps-spending-steps` | A stale plan keeps spending steps | 1182 |
| `/knowledge/agent-70-stopping-is-part-of-the-plan` | Stopping is part of the plan | 1180 |
| `/knowledge/agent-71-a-workflow-is-a-path-you-wrote` | A workflow is a path you wrote | 1218 |
| `/knowledge/agent-72-an-agent-may-leave-the-path` | An agent may leave the path | 1213 |
| `/knowledge/agent-73-a-router-picks-the-next-worker` | A router picks the next worker | 1200 |
| `/knowledge/agent-74-a-handoff-passes-a-row` | A handoff passes a row | 1253 |
| `/knowledge/agent-75-one-writer-per-shared-fact` | One writer per shared fact | 1094 |
| `/knowledge/agent-76-two-models-one-card` | Two models, one card | 1189 |
| `/knowledge/agent-77-a-critic-of-text-is-not-the-test` | A critic that only reads text is not the test | 1320 |
| `/knowledge/agent-78-parallel-calls-need-a-join` | Parallel calls need a join | 1261 |
| `/knowledge/agent-79-a-person-returns-later` | A person in the loop returns later | 1156 |
| `/knowledge/agent-80-more-workers-are-more-cards` | More workers are more cards | 1249 |
| `/knowledge/agent-81-grade-the-card-after-the-loop-stops` | Grade the card after the loop stops | 1187 |
| `/knowledge/agent-82-a-message-can-describe-a-missing-call` | A message can describe a call that did not run | 1203 |
| `/knowledge/agent-83-frozen-cases-are-the-set-you-rerun` | Frozen cases are the set you rerun | 1171 |
| `/knowledge/agent-84-hostile-cases-belong-in-the-set` | Hostile cases belong in the set | 1205 |
| `/knowledge/agent-85-separate-a-parse-failure-from-a-wrong-act` | Separate a parse failure from a wrong act | 1153 |
| `/knowledge/agent-86-the-do-nothing-assistant-is-the-baseline` | The do-nothing assistant is the baseline | 1207 |
| `/knowledge/agent-87-slice-the-failures` | Slice the failures | 1156 |
| `/knowledge/agent-88-the-log-is-part-of-the-card` | The log is part of the card you keep | 1177 |
| `/knowledge/agent-89-do-not-tune-on-the-cases-you-will-quote` | Do not tune on the cases you will quote | 1278 |
| `/knowledge/agent-90-an-apology-does-not-restore-a-sent-mail` | An apology does not restore a sent mail | 1296 |
| `/knowledge/agent-91-write-the-task-as-a-card` | Write the task as a card | 1113 |
| `/knowledge/agent-92-name-the-card-you-will-check` | Name the card you will check | 1044 |
| `/knowledge/agent-93-choose-the-tools-and-no-others` | Choose the tools and no others | 1129 |
| `/knowledge/agent-94-design-the-first-observation` | Design the first observation | 1162 |
| `/knowledge/agent-95-design-the-stop-rule` | Design the stop rule | 1181 |
| `/knowledge/agent-96-walk-the-happy-path-by-hand` | Walk the happy path by hand | 1160 |
| `/knowledge/agent-97-walk-a-missing-policy-file` | Walk a missing policy file | 1126 |
| `/knowledge/agent-98-walk-the-resident-who-says-send-it-now` | Walk the resident who says send it now | 1253 |
| `/knowledge/agent-99-attach-the-three-cases` | Attach the three cases | 1184 |
| `/knowledge/agent-100-what-a-passing-set-allows-you-to-say` | What a passing set allows you to say | 1316 |

Several of those claims already exist as separate short notes (`some-actions-cannot-be-undone` and `agent-09`, `an-agent-maps-observations-to-actions` and `agent-01`, `temperature-changes-the-draw` and `agent-13`). The course restates the hub inside the desk story.

**Spines for the other 136.** Angle is the same shape: definition, worked example, a linked source, the pitfall, and how you would learn it. Outline headings:

- **B** (guides, machine learning, statistics, emerging-tech): 1. What it is 2. When to use it, and when not 3. The formula or a worked table 4. A short implementation 5. Tools and one primary source, linked 6. Pitfalls 7. How I learned the check
- **C** (mathematics, python-cs): 1. What it is 2. The definition, in symbols 3. A hand calculation or a few lines of NumPy 4. Where this shows up in a model 5. The reference, linked 6. The mistake the definition prevents 7. The next exercise
- **D** (deep learning, generative, agents, AI fundamentals): 1. What it is 2. How the mechanism works 3. A minimal code or diagram 4. Tools and one paper, linked 5. Pitfalls 6. How I would learn it next

Guides already have a studio figure or a static diagram, and the use / avoid / check shape. They still have no formula in the page, no code, and no external link. Notes marked "low" already have KaTeX and usually a figure. Keep that maths.

| Path | Title | Words | Topic | What is wrong | Sev | Spine | Reviewer |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| `/guides/a-derivative-is-a-local-slope` | A derivative is a local slope | 326 | mathematics | Axiom guide; diagram only; no formula, code, or link | medium | B | data-science/stats |
| `/guides/a-layer` | A layer | 288 | deep-learning | same | medium | B | ML-engineering |
| `/guides/a-matrix-is-a-map` | A matrix is a map | 312 | mathematics | same | medium | B | data-science/stats |
| `/guides/a-model-is-a-point` | A model is a point | 324 | weight-space | same | medium | B | ML-engineering |
| `/guides/a-sample-is-not-the-population` | A sample is not the population | 281 | mathematics | same | medium | B | data-science/stats |
| `/guides/a-vector-and-a-dot-product` | A vector and a dot product | 276 | mathematics | same | medium | B | data-science/stats |
| `/guides/attention-is-a-weighted-average` | Attention is a weighted average | 310 | generative | same | medium | B | ML-engineering |
| `/guides/backpropagation` | Backpropagation | 293 | deep-learning | same | medium | B | ML-engineering |
| `/guides/bias-and-variance` | Bias and variance | 296 | statistics | same | medium | B | data-science/stats |
| `/guides/calibration` | Calibration | 268 | statistics | same | medium | B | data-science/stats |
| `/guides/estimation` | Estimation | 275 | statistics | same | medium | B | data-science/stats |
| `/guides/how-to-tell-retrieval-worked` | How to tell retrieval worked | 272 | rag | same | medium | B | ML-engineering |
| `/guides/leakage-and-the-split` | Leakage and the split | 272 | machine-learning | same | medium | B | data-science/stats |
| `/guides/linear-models` | Linear models | 319 | machine-learning | same | medium | B | data-science/stats |
| `/guides/recursive-self-improvement` | Recursive self-improvement | 515 | improvement | Best-sourced page. Numbers match Zhang et al. 2025 (SWE-bench 20.0→50.0, full Polyglot 14.2→30.7). The page never says SWE-bench means Verified. The 23% and 39% ablations are the paper's staged table; 30.7% is the full Polyglot set. arXiv ids are text, not links. No code | low | B | ML-engineering |
| `/guides/sampling-is-not-knowledge` | Sampling is not knowledge | 268 | generative | Axiom guide; diagram only | medium | B | ML-engineering |
| `/guides/task-vectors-and-merging` | Task vectors and merging | 311 | weight-space | same | medium | B | ML-engineering |
| `/guides/the-learning-problem` | The learning problem | 303 | machine-learning | same | medium | B | data-science/stats |
| `/guides/the-tool-is-the-interface` | The tool is the interface | 308 | agents | same | medium | B | ML-engineering |
| `/guides/tokens-are-a-choice` | Tokens are a choice | 301 | generative | same | medium | B | ML-engineering |
| `/guides/trees` | Trees, when the boundary is not flat | 296 | machine-learning | same | medium | B | data-science/stats |
| `/guides/what-a-chunk-destroys` | What a chunk destroys | 270 | rag | same | medium | B | ML-engineering |
| `/guides/what-a-test-is-allowed-to-say` | What a test is allowed to say | 275 | statistics | same | medium | B | data-science/stats |
| `/guides/what-keeps-training-stable` | What keeps training stable | 302 | deep-learning | same | medium | B | ML-engineering |
| `/guides/when-to-retrieve` | When to retrieve | 295 | rag | same | medium | B | ML-engineering |
| `/guides/workflows-and-agents` | Workflows and agents | 386 | agents | same | medium | B | ML-engineering |
| `/knowledge/a-baseline-is-the-comparison` | A baseline is the comparison | 282 | emerging-tech | Axiom; no formula, code, figure, or link | medium | B | data-science/stats |
| `/knowledge/a-benchmark-is-a-task-someone-chose` | A benchmark is a task someone chose | 291 | emerging-tech | same | medium | B | data-science/stats |
| `/knowledge/a-constraint-is-part-of-the-problem` | A constraint is part of the problem | 304 | mathematics | same | medium | C | data-science/stats |
| `/knowledge/a-convolution-reuses-one-filter` | A convolution reuses one filter | 292 | deep-learning | same | medium | D | ML-engineering |
| `/knowledge/a-failed-tool-call-is-still-a-state` | A failed tool call is still a state | 273 | agentic-ai | same | medium | D | ML-engineering |
| `/knowledge/a-finite-difference-checks-a-gradient` | A finite difference checks a gradient | 298 | python-cs | same | medium | C | ML-engineering |
| `/knowledge/a-flat-slope-stops-the-step` | A flat slope stops the step | 314 | deep-learning | same | medium | D | ML-engineering |
| `/knowledge/a-goal-is-not-the-signal` | A goal is not the signal | 321 | artificial-intelligence | same | medium | D | ML-engineering |
| `/knowledge/a-gradient-is-a-local-slope` | A gradient is a local slope | 282 | mathematics | same | medium | C | data-science/stats |
| `/knowledge/a-held-out-set-is-still-a-sample` | A held-out set is still a sample | 287 | emerging-tech | same | medium | B | data-science/stats |
| `/knowledge/a-linear-model-is-a-weighted-sum` | A linear model is a weighted sum | 308 | machine-learning | same | medium | B | data-science/stats |
| `/knowledge/a-loop-over-rows-hides-the-same-arithmetic` | A loop over rows hides the same arithmetic | 287 | python-cs | same | medium | C | ML-engineering |
| `/knowledge/a-matrix-sends-vectors-to-vectors` | A matrix sends vectors to vectors | 281 | mathematics | same | medium | C | data-science/stats |
| `/knowledge/a-metric-can-rise-while-the-behaviour-gets-worse` | A metric can rise while the behaviour gets worse | 284 | machine-learning | same | medium | B | data-science/stats |
| `/knowledge/a-network-is-a-computation-graph` | A network is a computation graph | 281 | deep-learning | same | medium | D | ML-engineering |
| `/knowledge/a-prompt-selects-a-continuation` | A prompt selects a continuation | 290 | generative-ai | same | medium | D | ML-engineering |
| `/knowledge/a-representation-is-a-choice` | A representation is a choice | 292 | artificial-intelligence | same | medium | D | ML-engineering |
| `/knowledge/a-residual-keeps-a-path-that-does-not-bend` | A residual keeps a path that does not bend | 283 | deep-learning | same | medium | D | ML-engineering |
| `/knowledge/a-sample-and-its-mean` | A sample and its mean | 605 | mathematics | Has a figure; still no formula, code, or link | low | C | data-science/stats |
| `/knowledge/a-seed-makes-a-draw-repeatable` | A seed makes a draw repeatable | 272 | python-cs | Axiom; no formula, code, figure, or link | medium | C | ML-engineering |
| `/knowledge/a-split-that-has-seen-the-answer` | A split that has seen the answer | 278 | machine-learning | same | medium | B | data-science/stats |
| `/knowledge/a-test-that-survives-the-demo` | A test that survives the demo | 823 | generative-ai | Figure; no formula, code, or link | low | D | ML-engineering |
| `/knowledge/a-token-is-a-piece-from-a-vocabulary` | A token is a piece from a vocabulary | 307 | generative-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/a-tool-is-a-function-with-side-effects` | A tool is a function with side effects | 276 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/a-transcript-can-describe-an-action-that-did-not-happen` | A transcript can describe an action that did not happen | 291 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/a-tree-cuts-the-space-into-boxes` | A tree cuts the space into boxes | 306 | machine-learning | Axiom | medium | B | data-science/stats |
| `/knowledge/a-unit-a-layer-a-graph` | A unit, a layer, a graph | 687 | deep-learning | 34 formulas, 2 figures. Minor slip: sigmoid's slope is at most 1/4, and the page says "always below 1/4." No code or link | low | D | ML-engineering |
| `/knowledge/a-vector-is-an-agreed-direction` | A vector is an agreed direction | 281 | mathematics | Axiom | medium | C | data-science/stats |
| `/knowledge/a-view-is-not-a-copy` | A view is not a copy | 264 | python-cs | Axiom | medium | C | ML-engineering |
| `/knowledge/agentic-systems` | Agentic AI Systems | 567 | agentic-ai | Unverifiable line: "Most production failures are a bad observation." No code, formula, figure, or link | medium | D | ML-engineering |
| `/knowledge/an-ablation-removes-one-piece` | An ablation removes one piece | 275 | emerging-tech | Axiom | medium | B | data-science/stats |
| `/knowledge/an-agent-maps-observations-to-actions` | An agent maps observations to actions | 288 | artificial-intelligence | Axiom; duplicates agent-01 | medium | D | ML-engineering |
| `/knowledge/an-agent-observes-then-decides-then-acts` | An agent observes, then decides, then acts | 278 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/an-array-is-memory-plus-a-description` | An array is memory plus a description | 281 | python-cs | Axiom | medium | C | ML-engineering |
| `/knowledge/an-ensemble-averages-several-cuts` | An ensemble averages several cuts | 291 | machine-learning | Axiom | medium | B | data-science/stats |
| `/knowledge/attention-and-one-block` | Attention and one block | 796 | deep-learning | 12 formulas, 2 figures; no code or paper link | low | D | ML-engineering |
| `/knowledge/attention-and-transformers` | Attention Mechanisms and Transformers | 625 | generative-ai | Figure; no formula, code, or link | low | D | ML-engineering |
| `/knowledge/attention-cost-grows-with-the-square-of-the-length` | Attention cost grows with the square of the length | 287 | python-cs | Axiom; the square claim is right and the formula is missing | medium | C | ML-engineering |
| `/knowledge/backpropagation-is-the-chain-rule-organized` | Backpropagation is the chain rule, organized | 295 | deep-learning | Axiom | medium | D | ML-engineering |
| `/knowledge/backpropagation-on-a-small-graph` | Backpropagation on a network you can draw | 562 | deep-learning | 28 formulas, 1 figure; no code or link | low | D | ML-engineering |
| `/knowledge/batch-noise-is-part-of-the-gradient` | Batch noise is part of the gradient | 319 | deep-learning | Axiom | medium | D | ML-engineering |
| `/knowledge/broadcasting-is-a-shape-rule` | Broadcasting is a shape rule | 257 | python-cs | Axiom | medium | C | ML-engineering |
| `/knowledge/calibration-asks-whether-frequency-matches` | Calibration asks whether the frequency matches | 285 | mathematics | Axiom | medium | C | data-science/stats |
| `/knowledge/conditional-probability-is-an-update` | Conditional probability is an update | 310 | mathematics | Axiom | medium | C | data-science/stats |
| `/knowledge/context-is-the-only-input` | Context is the only input | 310 | generative-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/convex-means-a-local-minimum-is-the-minimum` | Convex means a local minimum is the minimum | 294 | mathematics | Axiom | medium | C | data-science/stats |
| `/knowledge/convolution` | Convolution | 787 | deep-learning | 10 formulas, 1 figure; no code or link | low | D | ML-engineering |
| `/knowledge/cost-grows-with-the-dimension-you-will-increase` | Cost grows with the dimension you will increase | 263 | python-cs | Axiom | medium | C | ML-engineering |
| `/knowledge/depth-is-composition` | Depth is composition | 320 | deep-learning | Axiom | medium | D | ML-engineering |
| `/knowledge/dropout-is-a-constraint-on-coadaptation` | Dropout is a constraint on co-adaptation | 319 | deep-learning | Axiom | medium | D | ML-engineering |
| `/knowledge/embeddings-and-representation` | Embeddings and Representation Learning | 633 | deep-learning | No formula, code, figure, or link | medium | D | ML-engineering |
| `/knowledge/evaluating-an-agent-means-checking-the-state` | Evaluating an agent means checking the resulting state | 316 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/evaluation-and-alignment` | Evaluation and Alignment | 630 | emerging-tech | Axiom | medium | B | data-science/stats |
| `/knowledge/evaluation-you-can-defend` | Evaluation you can defend | 830 | machine-learning | 19 formulas, 1 figure; no code or link | low | B | data-science/stats |
| `/knowledge/generalization` | Generalization | 760 | machine-learning | 9 formulas, 1 figure; no code or link | low | B | data-science/stats |
| `/knowledge/generalization-is-a-claim-about-the-next-batch` | Generalization is a claim about the next batch | 309 | machine-learning | Axiom | medium | B | data-science/stats |
| `/knowledge/greedy-decoding-is-one-sample-path` | Greedy decoding is one sample path | 298 | generative-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/how-neural-networks-learn` | How Neural Networks Learn | 649 | deep-learning | Figure; no formula, code, or link | low | D | ML-engineering |
| `/knowledge/how-to-read-this-notebook` | How to read this notebook | 125 | — | The only code listing in the hub, and the page says listings run as written. No topic | low | D | ML-engineering |
| `/knowledge/initialization-decides-the-first-slope` | Initialization decides the first slope | 294 | deep-learning | Axiom | medium | D | ML-engineering |
| `/knowledge/instruction-data-changes-the-continuations` | Instruction data changes which continuations are likely | 274 | generative-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/keeping-a-deep-stack-trainable` | Keeping a deep stack trainable | 806 | deep-learning | 15 formulas, 1 figure; no code or link | low | D | ML-engineering |
| `/knowledge/large-language-models` | Large Language Models | 613 | generative-ai | 2 figures. "A probability of 0.9 can be wrong 40 percent of the time" is an illustration, not a cited result | low | D | ML-engineering |
| `/knowledge/linear-models-and-their-boundary` | Linear models and their boundary | 697 | machine-learning | 27 formulas, 1 figure; no code or link | low | B | data-science/stats |
| `/knowledge/memory-as-state` | Memory as state | 642 | agentic-ai | 2 formulas, a table; no code or link | medium | D | ML-engineering |
| `/knowledge/memory-is-a-store-the-loop-can-read` | Memory is a store the loop can read | 269 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/multi-step-plans-compound-errors` | Multi-step plans compound errors | 274 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/negative-results-are-part-of-the-map` | Negative results are part of the map | 269 | emerging-tech | Axiom | medium | B | data-science/stats |
| `/knowledge/normalization-fixes-a-scale` | Normalization fixes a scale | 304 | deep-learning | Axiom | medium | D | ML-engineering |
| `/knowledge/permissions-are-the-environments-constraint` | Permissions are the environment's constraint | 281 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/planning-and-reacting` | Planning and reacting | 672 | agentic-ai | 10 formulas; no code, figure, or link | low | D | ML-engineering |
| `/knowledge/position-has-to-be-written-down` | Position has to be written down | 296 | generative-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/print-the-shape-at-the-boundary` | Print the shape at the boundary | 271 | python-cs | Axiom | medium | C | ML-engineering |
| `/knowledge/probability-is-weight-that-adds-to-one` | Probability is weight that adds to one | 252 | mathematics | Axiom | medium | C | data-science/stats |
| `/knowledge/quantization-changes-the-weights-you-store` | Quantization changes the weights you store | 276 | generative-ai | Correctly refuses to invent a number, and never writes the scale/zero-point formula or names a tool | medium | D | ML-engineering |
| `/knowledge/rank-is-how-many-directions-survive` | Rank is how many directions survive | 287 | mathematics | Axiom | medium | C | data-science/stats |
| `/knowledge/read-a-paper-for-the-limit` | Read a paper for the limit | 285 | emerging-tech | Axiom | medium | B | data-science/stats |
| `/knowledge/regularization-is-a-second-constraint` | Regularization is a second constraint | 291 | machine-learning | Axiom | medium | B | data-science/stats |
| `/knowledge/reproducibility-is-a-procedure` | Reproducibility is a procedure | 269 | emerging-tech | Axiom | medium | B | data-science/stats |
| `/knowledge/retrieval` | Retrieval | 774 | generative-ai | 5 formulas, 2 figures; no code or link | low | D | ML-engineering |
| `/knowledge/rules-still-solve-the-small-case` | Rules still solve the small case | 342 | artificial-intelligence | Axiom | medium | D | ML-engineering |
| `/knowledge/search-spends-look-ahead` | Search spends look-ahead | 281 | artificial-intelligence | Axiom | medium | D | ML-engineering |
| `/knowledge/separate-the-claim-from-the-evidence` | Separate the claim from the evidence | 293 | emerging-tech | Axiom | medium | B | data-science/stats |
| `/knowledge/softmax-adds-to-one` | A softmax adds to one | 280 | generative-ai | The prose is right and the formula is missing. Markdown, so `<Equation>` cannot be used | medium | D | ML-engineering |
| `/knowledge/some-actions-cannot-be-undone` | Some actions cannot be undone | 268 | artificial-intelligence | Axiom; duplicates agent-09 | medium | D | ML-engineering |
| `/knowledge/stopping-is-part-of-the-policy` | Stopping is part of the policy | 294 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/supervised-learning-starts-with-pairs` | Supervised learning starts with pairs | 304 | machine-learning | Axiom | medium | B | data-science/stats |
| `/knowledge/temperature-changes-the-draw` | Temperature changes the draw | 288 | generative-ai | Temperature-as-divisor is right. No formula. Duplicates agent-13 | medium | D | ML-engineering |
| `/knowledge/tests-on-the-resulting-state` | Tests on the resulting state | 723 | agentic-ai | Long axiom; no formula, code, figure, or link | medium | D | ML-engineering |
| `/knowledge/the-agent-loop` | The loop | 637 | agentic-ai | 10 formulas, 1 figure. Same unverifiable "most production failures" line | low | D | ML-engineering |
| `/knowledge/the-axis-you-reduce-is-the-claim` | The axis you reduce is the claim | 256 | python-cs | Axiom | medium | C | ML-engineering |
| `/knowledge/the-chain-rule-multiplies-slopes` | The chain rule multiplies slopes | 262 | mathematics | Axiom | medium | C | data-science/stats |
| `/knowledge/the-environment-is-what-the-action-changes` | The environment is what the action changes | 280 | artificial-intelligence | Axiom; duplicates agent-02 | medium | D | ML-engineering |
| `/knowledge/the-loss-chooses-what-is-expensive` | The loss chooses what is expensive | 281 | machine-learning | Axiom | medium | B | data-science/stats |
| `/knowledge/the-model-proposes-the-product-decides` | The model proposes; the product decides | 284 | artificial-intelligence | Axiom | medium | D | ML-engineering |
| `/knowledge/the-observation-is-not-the-state` | The observation is not the state | 296 | artificial-intelligence | Axiom | medium | D | ML-engineering |
| `/knowledge/the-prompt-as-a-contract` | The prompt as a contract | 698 | generative-ai | Figure; no formula, code, or link | low | D | ML-engineering |
| `/knowledge/the-residual-stream-is-what-the-block-edits` | The residual stream is what the block edits | 276 | generative-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/the-result-state-is-what-to-check` | The result state is what to check | 269 | agentic-ai | Axiom | medium | D | ML-engineering |
| `/knowledge/the-setup-is-part-of-the-result` | The setup is part of the result | 239 | emerging-tech | Axiom | medium | B | data-science/stats |
| `/knowledge/tools-and-permission` | Tools and the boundary of permission | 681 | agentic-ai | 1 formula; no code, figure, or link | medium | D | ML-engineering |
| `/knowledge/training-dynamics` | Training Dynamics and Optimization | 591 | mathematics | Figure; no formula, code, or link | low | C | data-science/stats |
| `/knowledge/trees-and-ensembles` | Trees and ensembles | 953 | machine-learning | 12 formulas, 1 figure, a toy table; no code or link | low | B | data-science/stats |
| `/knowledge/uncertainty-is-weight-on-alternatives` | Uncertainty is weight on alternatives | 292 | artificial-intelligence | Axiom | medium | D | data-science/stats |
| `/knowledge/unsupervised-learning-has-no-target` | Unsupervised learning has no target | 289 | machine-learning | Axiom | medium | B | data-science/stats |
| `/knowledge/walking-downhill-with-constraints` | Walking downhill, with constraints | 749 | mathematics | 21 formulas, 1 figure; no code or link | low | C | data-science/stats |
| `/knowledge/what-a-learning-problem-is` | What a learning problem is | 851 | machine-learning | 19 formulas, 1 figure, a worked row (50, 200, w=3, b=40). No code or link | low | B | data-science/stats |
| `/knowledge/what-a-table-is-allowed-to-say` | What a table is allowed to say | 283 | emerging-tech | Axiom | medium | B | data-science/stats |
| `/knowledge/what-the-model-receives` | What the model receives | 784 | generative-ai | 8 formulas, 2 figures; no code or link | low | D | ML-engineering |
| `/knowledge/when-not-to-train` | When not to train | 740 | generative-ai | 1 formula; no code, figure, or link | medium | D | ML-engineering |

**Employer names, outside the articles.** Wolters Kluwer is `site.employer` and is emitted in JSON-LD on every page, including articles (`worksFor`). It is also in `src/data/resume.ts`. Basecone is on the About page, in the résumé, and in `src/content/projects/basecone-document-understanding.md` (title, body, and "Wolters Kluwer"). No `FAB` as an employer. The research note on semiconductors uses "fab" for a fabrication plant.

**Links outside the articles.** arXiv `1706.03762`, `1905.10985`, `2310.02304`, `2505.22954`, `cs/0309048`, five YouTube lectures, the patent, and `github.com/ranjeetds/World-Models-Residual-Map` all returned 200. SSRN abstract `7688084` (the India semiconductor research note) returned 403 to curl, which is a bot wall, so it is not confirmed dead. The STOP note's "0.42 percent of 10,000" was not re-read from the PDF in this pass. Darwin Gödel Machine figures were checked against the paper.

## 3. UI and UX

Before shots, dark theme, viewport only, saved during the audit:

- `/opt/cursor/artifacts/before-home-desktop.png`
- `/opt/cursor/artifacts/before-home-390.png`
- `/opt/cursor/artifacts/before-knowledge-desktop.png`
- `/opt/cursor/artifacts/before-knowledge-390.png`
- `/opt/cursor/artifacts/before-learning-problem-desktop.png`
- `/opt/cursor/artifacts/before-learning-problem-390.png`
- `/opt/cursor/artifacts/before-resident-desktop.png`
- `/opt/cursor/artifacts/before-resident-390.png`

| Check | Result |
| --- | --- |
| Body type | Instrument Sans, 18px, line-height 30.6px, colour `--ink`. Desktop column measured 693px, about 75–85 characters. Phone column 349px. Serif (Newsreader) for the title |
| Contrast, measured from the live tokens | Dark ink on canvas 17.06:1, muted 9.35:1, faint 5.33:1, accent 11.38:1. Light: 17.03, 8.41, 5.06, 5.51. All clear WCAG AA for normal text, including the 11px faint labels. Faint fails AAA (7:1) |
| 11px labels | `.mono-label` is 0.6875rem. Used for "Learn", eyebrows, and "4 min read". Readable, and small for the "few words, high clarity" goal |
| Mobile 390 | Home and both articles fit: no horizontal scroll. Header, hamburger, theme toggle, and search are usable. An article's first screen is chrome (breadcrumb, path pill, title, dek, date, tags, "On this page", prerequisites, objectives) before the lesson |
| Knowledge Hub at 390 | The document is 842px wide. The field chip row (`flex` + `overflow-x-auto` in `KnowledgeHub.astro`) and the field sections lay out at about 801px, so the page scrolls sideways. Desktop hub is fine: field list, search, path order / shortest / newest, tags |
| Nav | Desktop: Learn, Research, Projects, About. Mobile: icon button menu. Command palette and `/search` share `/search.json` |
| Search | Client filter on title, description, and tags. Full text is not indexed. `data-pagefind-body` is on articles; Pagefind is not installed. README still lists it as not added |
| Code blocks | Shiki dual theme, 13px JetBrains Mono, surface background, border. Styled in CSS. The two sampled articles have no listing, so the live style was not on screen |
| Maths | KaTeX 0.19 via `<Equation>` in MDX only. Confirmed rendered on the learning-problem page at 18.9px. The 80 Markdown notes cannot use the component. No MathJax, no `remark-math` |
| Diagrams | No Mermaid. Guides use hand-drawn SVG in `GuideDiagram.astro` or a studio figure. Notes use `<Viz>` on 22 of 210 |
| Meta | Per-page title, description, canonical. `og:type` is `article` on notes. Every page shares `https://ranjeetdhumal.com/og.png` (1200×630) and the Person JSON-LD that names the employer |
| Lighthouse, headless, one run | Home 93 / 100 / 100 / 100 (performance, accessibility, best practices, SEO). The learning-problem article 97 / 100 / 100 / 100. No accessibility audit failed. These are lab scores |

## 4. Proposed PR stack from the audit

This is the split proposed before the content plan. The plan in `docs/CONTENT_PLAN.md` replaces it with 40 review batches.

**PR A, UI and infra.** Small code change, no article rewrites. Clamp the hub chip row so 390px does not scroll sideways. Bring the reading column toward about 65 characters. Keep KaTeX and add a path Markdown notes can use, or convert the formula-less notes to MDX when they are rewritten. Add Mermaid (or keep the existing SVG diagrams and use them on notes). The code-block CSS can stay. Search can grow from title search to full text later. Drop the employer from JSON-LD only if a later decision says the naming rule covers the whole site. The later decision keeps employer names on About, the résumé, and metadata.

**Content, 4–6 articles each.** Source size is the current word count. The 100-lesson PRs are the large diffs (about 7,000 words of template in, a short guide out). Essay PRs are about 1,500–2,500 words in. Chapter PRs (the low-severity MDX) are about 4,000–5,000 words and should keep the existing formulas.

| PR | Articles | Reviewer |
| --- | --- | --- |
| B1–B16 | `agent-01`…`96`, six per PR | ML-engineering |
| B17 | `agent-97`…`100` | ML-engineering |
| C1 | Six short agentic essays: failed tool call, tool side effects, transcript, observes-then-decides, evaluating the state, memory-is-a-store | ML-engineering |
| C2 | memory-as-state, multi-step plans, permissions, planning-and-reacting, stopping, result-state | ML-engineering |
| C3 | tests-on-the-resulting-state, the-agent-loop, tools-and-permission, agentic-systems | ML-engineering |
| D1 | Six AI-fundamentals notes (goal, representation, agent map, rules, search, irreversible actions) | ML-engineering |
| D2 | environment, model-proposes, observation, uncertainty | mixed; uncertainty is data-science/stats |
| E1 | Six maths notes: sample mean, vector, matrix, gradient, chain rule, walking downhill | data-science/stats |
| E2 | probability, conditional probability, calibration, convex, rank, constraint, training-dynamics | data-science/stats |
| F1 | learning problem, supervised, loss, linear sum, linear boundary | data-science/stats |
| F2 | generalization, generalization-is-a-claim, regularization, split, evaluation-you-can-defend, metric | data-science/stats |
| F3 | tree, trees-and-ensembles, ensemble, unsupervised | data-science/stats |
| G1 | network, unit-layer-graph, depth, how networks learn, backprop essay, backprop graph | ML-engineering |
| G2 | flat slope, batch noise, initialization, normalization, dropout, keeping a stack trainable | ML-engineering |
| G3 | convolution essay, convolution chapter, residual, embeddings | ML-engineering |
| H1 | token, what the model receives, softmax, temperature, position, residual stream | ML-engineering |
| H2 | attention chapter, attention-and-transformers, context, LLMs, greedy, prompt contract | ML-engineering |
| H3 | prompt selects, instruction data, retrieval, quantization, when-not-to-train, test-that-survives | ML-engineering |
| I1 | Six python notes: finite difference, loop over rows, seed, view, array, attention cost | ML-engineering |
| I2 | broadcasting, cost grows, print the shape, the axis you reduce | ML-engineering |
| J1 | Six emerging-tech notes: baseline, benchmark, held-out, ablation, negative results, read a paper | data-science/stats |
| J2 | reproducibility, separate claim, setup, what a table may say, evaluation-and-alignment | data-science/stats |
| K1 | Six guides: derivative, matrix, sample, vector, estimation, calibration | data-science/stats |
| K2 | bias-and-variance, what a test may say, leakage, linear models, learning problem, trees | data-science/stats |
| K3 | layer, backprop, what keeps training stable, attention, tokens, sampling | ML-engineering |
| K4 | retrieval worked, chunk, when to retrieve, tool interface, workflows | ML-engineering |
| K5 | model-is-a-point, task vectors, recursive self-improvement | ML-engineering |

That audit proposal was 1 infra PR and 42 content PRs. `how-to-read-this-notebook` can ride with PR A, because it is the promise about code listings. Left out on purpose: 21 studio lessons, 11 research notes, and the Basecone project page.
