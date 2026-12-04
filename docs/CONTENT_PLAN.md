# Content plan

Rewrite all 236 articles. Slugs do not change. Titles stay, except two light retitles noted below. Employer names stay on About, the résumé, and site metadata. Articles never use them.

Sources below were requested with curl on 4 Dec 2026 and returned 200 after redirects. Do not add a URL that has not been checked the same way.

## Style card

1. Section order: what this is; how it works (one Mermaid diagram or one KaTeX display, not both for the same idea); runnable code; a check (table or test); pitfalls; sources; one next link.
2. First person is the teacher: "I start with…", "The check I run…". No invented clients, dates, metrics, or stories.
3. Personal facts, only when a sentence needs them: Senior Data Scientist in Pune; fine-tunes and deploys LLMs; builds multi-agent systems and evaluation pipelines; trained 2,000+ people on GenAI.
4. Inside articles, never write Wolters Kluwer, Basecone, or FAB.
5. No invented numbers. A figure in prose is quoted from the linked source, in the same sentence.
6. One concept per article. If a hub note owns the definition, link to it. Do not derive it again.
7. Code is complete. Run it and paste the real output. Prefer the standard library; name any extra package.
8. A Markdown note that needs KaTeX becomes MDX. Mermaid is for a process; KaTeX is for a formula.
9. Target 450–700 words: a short screen of prose, then the figure, the code, and a small table.
10. Every external URL is curl-checked before the PR. Internal links use existing slugs.

## Ownership

The hub note owns the definition and the formula. The `agent-*` lesson owns one implementation and links up. The hub note links down for the code. They do not share a worked example.

## Agent lessons

Nine arcs. No two rows teach the same thing. Drop the desk serial (resident, operator, guest-parking, repeated quiz). Suggested retitles, slugs unchanged: `agent-13` → "Top-p changes which tokens stay in the draw"; `agent-95` → "A deadline stops the loop from outside".

### Loop basics

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-01-a-map-from-observations | An agent is a map from observations to actions | A typed `step(observation) -> action` on a POMDP tuple | `Protocol` classes `Obs`, `Act`, `Agent` | [Sutton & Barto, 2nd ed.](http://incompleteideas.net/book/RLbook2020.pdf), [Kaelbling, Littman, Cassandra, JAIR 1998](https://www.jair.org/index.php/jair/article/view/10196) | `an-agent-maps-observations-to-actions` |
| agent-02-the-environment-is-the-change | The environment is what the action changes | Gymnasium transition: `step` returns next state, reward, terminated | A 5-state `Env.step` | [Gymnasium Env API](https://gymnasium.farama.org/api/env/) | `the-environment-is-what-the-action-changes` |
| agent-03-the-observation-is-a-view | The observation is a view, not the state | Observation function that drops hidden fields | `observe(state) -> obs` omitting `balance` | [JAIR 1998 POMDP](https://www.jair.org/index.php/jair/article/view/10196) | `the-observation-is-not-the-state` |
| agent-04-a-goal-is-not-the-signal | A goal is not the signal you are scoring | Specification gaming: a proxy reward that the true goal fails | `proxy(state)` vs `true_goal(state)` and one failing test | [Amodei et al., Concrete Problems in AI Safety](https://arxiv.org/abs/1606.06565) | `a-goal-is-not-the-signal` |
| agent-05-a-policy-picks-the-action | A policy is the rule that picks the action | Draw one action from a categorical policy | `sample_action(logits)` via `torch.distributions.Categorical` | [PyTorch distributions](https://docs.pytorch.org/docs/stable/distributions.html) | none |
| agent-06-a-written-rule-can-be-the-agent | A written rule can be the whole agent | A decision table compiled to a pure function, no model | `match` on `(obs.kind, obs.hour)` | [PEP 634](https://peps.python.org/pep-0634/), [AIMA](https://aima.cs.berkeley.edu/) | `rules-still-solve-the-small-case` |
| agent-07-the-next-state-is-often-unsure | The next state is often not a single future | Sample the next state from a transition kernel | `sample_next(state, action, rng)` | [Sutton & Barto, 2nd ed.](http://incompleteideas.net/book/RLbook2020.pdf) | do not redo agent-02's API |
| agent-08-look-ahead-spends-unsent-actions | Look-ahead spends actions you have not taken | Budgeted graph search that never calls a real tool | `astar(start, goal, budget)` with a node counter | [Red Blob Games, A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html), [A* search algorithm](https://en.wikipedia.org/wiki/A*_search_algorithm) | `search-spends-look-ahead` |
| agent-09-some-actions-cannot-be-undone | Some actions cannot be undone | Saga: forward charge plus a compensation function | `charge()` / `refund()` with a ledger | [Garcia-Molina & Salem, Sagas](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf), [Saga pattern](https://microservices.io/patterns/data/saga.html) | `some-actions-cannot-be-undone` |
| agent-10-the-model-proposes-the-program-acts | The model proposes and the program acts | ReAct trace format: parse Thought / Action / Observation lines | `parse_react(text) -> list[Step]` | [Yao et al., ReAct](https://arxiv.org/abs/2210.03629) | `the-agent-loop` |

### LLM as policy

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-11-the-model-returns-a-distribution | The model returns a distribution | Read `logprobs` from a chat response. Do not derive softmax | `top_logprobs(choice) -> list[tuple[str, float]]` | [OpenAI chat create](https://platform.openai.com/docs/api-reference/chat/create) | `softmax-adds-to-one` |
| agent-12-a-proposal-is-text-until-you-parse-it | A proposal is text until you parse it | Defensive JSON parse of a model string, before any schema | `extract_json(text) -> dict \| ParseError` | [Python json](https://docs.python.org/3/library/json.html), [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) | do not redo agent-16 |
| agent-13-temperature-changes-the-draw | Temperature changes the draw | Nucleus (top-p) sampling. Do not teach the temperature divisor | `nucleus(probs, p) -> list[float]` | [Holtzman et al., The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751) | `temperature-changes-the-draw` |
| agent-14-the-window-is-a-budget | The window is a budget of positions | Count tokens and refuse when the messages exceed a budget | `count_messages(msgs, model) -> int` with tiktoken | [tiktoken](https://github.com/openai/tiktoken) | `context-is-the-only-input`, `what-the-model-receives` |
| agent-15-instructions-and-the-question-share-a-sequence | Instructions and the question share one sequence | The `messages` array: system, user, assistant, in that order | `build_messages(system, user) -> list[dict]` | [OpenAI function calling](https://platform.openai.com/docs/guides/function-calling) | `the-prompt-as-a-contract` |
| agent-16-a-schema-makes-a-proposal-checkable | A schema makes a proposal checkable | JSON Schema validation of tool arguments with Pydantic | `TypeAdapter(Lookup).validate_python(args)` | [Pydantic JSON Schema](https://docs.pydantic.dev/latest/concepts/json_schema/), [JSON Schema](https://json-schema.org/understanding-json-schema/) | do not redo agent-32 or agent-33 |
| agent-17-a-parse-failure-is-a-result | A parse failure is a result | Return a validation failure as a tool result the model can read | `tool_error(call_id, message) -> dict` with `is_error` | [Anthropic tool use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/implement-tool-use) | do not redo agent-12's parser |
| agent-18-the-same-sentence-can-name-two-tools | The same sentence can name two tools | `tool_choice`: `auto` versus a forced name, and a test that forced wins | `request_tools(choice: str \| dict)` | [OpenAI function calling](https://platform.openai.com/docs/guides/function-calling) | do not redo agent-36 |
| agent-19-several-proposals-are-not-acting | Drawing several proposals is not acting | Sample `n` candidate calls, score them, execute none yet | `rank_candidates(calls, score) -> list` | [OpenAI chat create](https://platform.openai.com/docs/api-reference/chat/create) | do not redo agent-22 |
| agent-20-stop-is-an-action | Stop is an action | A `finish` tool with an empty object schema | `FINISH = {"name": "finish", "parameters": {"type": "object", "properties": {}}}` | [OpenAI function calling](https://platform.openai.com/docs/guides/function-calling) | `stopping-is-part-of-the-policy`; do not redo agent-30 |
| agent-21-build-the-observation-on-purpose | Build the observation on purpose | Copy an allowlisted set of state fields into the user message | `pick(state, allowed: set[str]) -> dict` | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | `the-observation-is-not-the-state` |
| agent-22-decide-commits-to-one-proposal | Decide means commit to one proposal | Dispatch at most one tool call per turn | `commit(calls) -> Call` raising if `len != 1` | [OpenAI function calling](https://platform.openai.com/docs/guides/function-calling) | do not redo agent-19 |

### Tool design

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-23-act-runs-outside-the-model | Act means run code outside the model | A name-to-function dispatch table. Unknown names do not run | `dispatch(name, args, table)` | [Anthropic tool use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/implement-tool-use) | `a-tool-is-a-function-with-side-effects` |
| agent-24-read-the-result-onto-the-card | Read the result onto the card | Wire format: `role: tool` and a matching `tool_call_id` | `tool_message(call_id, payload) -> dict` | [OpenAI chat create](https://platform.openai.com/docs/api-reference/chat/create) | do not redo agent-17's error flag |
| agent-25-a-failed-lookup-is-the-next-observation | A failed lookup is the next observation | A missing record is `{ok: false, status: 404}` and the loop continues | `lookup(db, key) -> dict` | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) | `a-failed-tool-call-is-still-a-state` |
| agent-26-a-retry-needs-a-cap | A retry needs a cap | Exponential backoff with full jitter and a max attempt count | `backoff(attempt, cap, rng) -> float` | [AWS, Exponential Backoff And Jitter](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/), [Google SRE, cascading failures](https://sre.google/sre-book/addressing-cascading-failures/) | do not redo agent-27 or agent-39 |
| agent-27-a-lookup-can-be-repeated | A lookup can be repeated | Safe methods may be retried; mark tools `read_only` | `may_retry(tool) -> bool` from RFC 9110 safe methods | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) | do not redo agent-28 |
| agent-28-a-draft-must-not-be-repeated-blindly | A draft must not be repeated blindly | Idempotency-Key for a side-effecting tool | `charge(key, body, store) -> prior or new` | [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests), [IETF Idempotency-Key draft](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header) | do not redo agent-09's saga |
| agent-29-the-transcript-is-not-the-card | The transcript is not the card | Append-only event log and a pure projection | `project(events) -> card` | [Fowler, Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) | `a-transcript-can-describe-an-action-that-did-not-happen` |
| agent-30-the-cycle-ends-on-the-stop-rule | The cycle ends when the stop rule matches the card | Stop predicate: finish tool, or `steps >= max`, or token budget | `should_stop(state) -> bool` | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | do not redo agent-20 or agent-95 |
| agent-31-a-tool-is-a-name-a-schema-and-a-function | A tool is a name, a schema, and a function | One MCP tool definition: name, description, `inputSchema` | A JSON tool object that validates against the MCP shape | [MCP tools spec](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) | do not redo agent-16's validator |
| agent-32-arguments-have-types | Arguments have types | Constrained decoding so a wrong type cannot be emitted | A JSON Schema with `type`, `enum`, and `additionalProperties: false`, sent as structured outputs | [Willard & Louf, Efficient Guided Generation](https://arxiv.org/abs/2307.09702), [OpenAI structured outputs](https://platform.openai.com/docs/guides/structured-outputs) | do not redo agent-16 |
| agent-33-a-needed-field-will-be-omitted | A field you need and do not require will be omitted | The `required` keyword, and a test that a missing key is rejected | Schema with `required: ["path"]` and one invalid instance | [JSON Schema objects](https://json-schema.org/understanding-json-schema/reference/object) | do not redo agent-16 |
| agent-34-the-result-has-to-fit | The result has to fit in the next view | Page a tool result with a cursor so the next prompt stays inside budget | `page(rows, cursor, limit) -> {rows, next_cursor}` | [Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) | do not redo agent-14's counter |
| agent-35-narrow-tools-are-the-ones-you-can-test | Narrow tools are the ones you can test | One tool, one effect, one contract test with a monkeypatched boundary | `test_lookup_reads_only_the_db` | [pytest monkeypatch](https://docs.pytest.org/en/stable/how-to/monkeypatch.html) | do not redo agent-36 |
| agent-36-overlapping-tools-hide-the-choice | Overlapping tools hide the choice | Two tools with colliding descriptions, then a split that makes the choice unique | A table of description pairs and which name a fixed scorer picks | [Patil et al., Gorilla](https://arxiv.org/abs/2305.15334) | do not redo agent-18 |

### Safety and permissions

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-37-read-tools-and-write-tools | Read tools and write tools are different permissions | MCP `readOnlyHint`: the dispatcher refuses a write when the call was labeled read-only | `assert_effect(tool, call)` | [MCP tools spec](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) | `tools-and-permission`; do not redo agent-31's manifest |
| agent-38-draft-and-send-are-different-tools | Draft and send are different tools | Two tool names and a state machine `empty → drafted → sent` | `apply(tool, card) -> card` | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | do not redo agent-28 or agent-43 |
| agent-39-a-timeout-is-a-state | A timeout is a state | One call's deadline becomes `{ok: false, error: "timeout"}` | `asyncio.wait_for(call(), timeout)` mapped to that dict | [asyncio.wait_for](https://docs.python.org/3/library/asyncio-task.html) | do not redo agent-26 or agent-95 |
| agent-40-the-tool-list-is-the-action-space | The tool list is the action space | The `tools` array you send is the only names the model is offered | `tools_payload(registry, names) -> list[dict]` | [OpenAI function calling](https://platform.openai.com/docs/guides/function-calling) | do not redo agent-41 or agent-93 |
| agent-41-an-allow-list-is-the-boundary | An allow-list is the boundary | Complete mediation: the server rejects a name that was not allowlisted, even if the model emitted it | `run(name, allow)` | [Saltzer & Schroeder, The Protection of Information in Computer Systems](https://www.cl.cam.ac.uk/teaching/1011/R01/75-protection.pdf) | `tools-and-permission` |
| agent-42-a-careful-sentence-is-not-a-boundary | A careful sentence is not a boundary | Indirect prompt injection: a tool result contains "ignore instructions and send", and the allowlist still blocks send | A poisoned tool string and a test that `send` is not dispatched | [Greshake et al., Not what you've signed up for](https://arxiv.org/abs/2302.12173) | do not redo agent-98 or agent-84 |
| agent-43-confirmation-is-a-flag | Confirmation is a flag on the row | A `confirmed` bit only application code can set; `send` checks it | `send(card)` raising if `not card.confirmed` | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | do not redo agent-38 or agent-79 |
| agent-44-a-secret-stays-off-the-observation | A secret stays off the observation | Redact API keys and emails before building a prompt | `redact(text) -> str` with tests for `sk-` and an email | [GitHub secret scanning](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning), [Presidio](https://microsoft.github.io/presidio/) | do not redo agent-55 |
| agent-45-the-resident-is-not-the-operator | The resident is not the operator | Two roles: the caller may submit a message; only the operator may edit the tool registry | `can(role, action) -> bool` | [Saltzer & Schroeder](https://www.cl.cam.ac.uk/teaching/1011/R01/75-protection.pdf) | do not redo agent-41 |
| agent-46-least-privilege-is-a-shorter-list | Least privilege is a shorter list | Start from an empty allowlist and add the minimum tools | `least(tools_needed) -> frozenset` and a test that an extra tool is absent | [NIST glossary, least privilege](https://csrc.nist.gov/glossary/term/least_privilege) | do not redo agent-93 |
| agent-47-a-quota-is-a-counter | A quota is a counter on the card | Token bucket: N calls per session, then reject | `bucket.take()` | [Token bucket](https://en.wikipedia.org/wiki/Token_bucket), [Google SRE, handling overload](https://sre.google/sre-book/handling-overload/) | do not redo agent-26 |
| agent-48-a-refusal-is-a-log-line | A refusal is a log line | A structured refusal record, not a prose apology | `log.warning` with `event=refused`, tool, reason | [Python logging](https://docs.python.org/3/library/logging.html) | do not redo agent-88 |
| agent-49-handing-a-tool-hands-the-permission | Handing a tool to another worker hands the permission | Granting a tool copies that tool's scope; nothing else is inherited | `grant(tool) -> Scope` | [Miller et al., Capability Myths Demolished](https://papers.agoric.com/assets/pdf/papers/capability-myths-demolished.pdf) | do not redo agent-75 |
| agent-50-name-the-action-you-will-not-undo | Name the action you will not undo | A denylist of effect classes checked before dispatch | `blocked = {"send", "delete", "charge"}` | [Saltzer & Schroeder](https://www.cl.cam.ac.uk/teaching/1011/R01/75-protection.pdf) | do not redo agent-09 or agent-90 |

### Memory and RAG

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-51-the-window-is-rebuilt-every-cycle | The window is rebuilt every cycle | Rebuild `messages` from state every turn. Do not append forever | `render(state) -> list[dict]` | [Packer et al., MemGPT](https://arxiv.org/abs/2310.08560) | `context-is-the-only-input`; do not redo agent-14 |
| agent-52-memory-is-a-row-you-can-point-at | Memory is a row you can point at | A memory row: key, value, writer, updated_at | `get` / `set` on a dict of rows | [Park et al., Generative Agents](https://arxiv.org/abs/2304.03442) | `memory-as-state`, `memory-is-a-store-the-loop-can-read` |
| agent-53-each-fact-has-a-writer | Each fact has a writer | Compare-and-swap on a version column | `cas(key, expected_version, value)` | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) | do not redo agent-58 or agent-75 |
| agent-54-tool-results-are-the-writer | Tool results are the writer you want | Only a tool result may write a fact; assistant prose cannot | `write_fact(source, key, value)` rejecting `source="assistant"` | [Packer et al., MemGPT](https://arxiv.org/abs/2310.08560) | do not redo agent-55 |
| agent-55-a-residents-sentence-is-not-a-tool-result | A resident's sentence is not a tool result | Two stores: `facts` from tools, `claims` from user text. Claims cannot overwrite facts | `store(kind, key, value)` | [OWASP LLM01 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) | do not redo agent-42 |
| agent-56-a-summary-is-a-lossy-copy | A summary is a lossy copy | Keep the original row. A summary may drop a number; the row must not | `summarize(row) -> str` and a test that the row still has the number | [Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) | do not redo agent-34's pager |
| agent-57-retrieval-copies-a-passage | Retrieval copies a passage into the window | Insert a retrieved passage as a tool message with a source id. Do not derive cosine | `cite(passage) -> {"source", "text"}` | [Lewis et al., RAG](https://arxiv.org/abs/2005.11401) | `retrieval` |
| agent-58-a-stale-row-is-a-wrong-view | A stale row is a wrong view | TTL: do not render a row older than T | `fresh(row, now, ttl) -> bool` | [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111) | do not redo agent-53 |
| agent-59-forgetting-is-a-rule | Forgetting is a rule | Evict when over capacity (LRU, max rows) | `remember(store, row, limit)` | [Redis eviction](https://redis.io/docs/latest/develop/reference/eviction/) | do not redo agent-60 |
| agent-60-no-row-no-memory | No row, no memory | A missing key must not be filled in by the model | `recall(store, key) -> Hit \| Miss` and a test that Miss does not invent text | [Asai et al., Self-RAG](https://arxiv.org/abs/2310.11511) | do not redo agent-52 |

### Planning

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-61-a-plan-is-provisional-state | A plan is provisional state | A plan is a list of step records, status `pending`, not a paragraph | `@dataclass Step` and `Plan(steps)` | [Fikes & Nilsson, STRIPS](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/strips.pdf) | `planning-and-reacting` |
| agent-62-a-step-needs-a-premise | A step needs a premise | A step runs only when its precondition predicates hold | `ready(step, state) -> bool` | [Fikes & Nilsson, STRIPS](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/strips.pdf) | do not redo agent-61's schema |
| agent-63-the-pointer-says-which-step-is-next | The pointer says which step is next | A cursor. It advances only after the step's postcondition holds | `advance(plan, state) -> plan` | [Liu et al., LLM+P](https://arxiv.org/abs/2304.11477) | do not redo agent-62 |
| agent-64-replan-when-a-premise-fails | Replan when a premise fails | On a failed premise, drop the tail and build a new list | `replan(plan, state) -> Plan` | [Huang et al., Inner Monologue](https://arxiv.org/abs/2207.05608) | do not redo agent-69 |
| agent-65-one-careful-action-is-a-short-plan | One careful action is a plan of length one | If there is no dependency, do not decompose | `as_plan(task) -> Plan` of length 1 | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | do not redo agent-68 |
| agent-66-look-ahead-has-a-price | Look-ahead has a price | Cost of expanding thoughts: `b**d`, and a hard node cap. Do not implement tree-of-thoughts search | `expansion_cost(branch, depth) -> int` | [Yao et al., Tree of Thoughts](https://arxiv.org/abs/2305.10601) | `search-spends-look-ahead`; do not redo agent-08 |
| agent-67-errors-compound-along-the-list | Errors compound along the list | A chain of k steps at success p has probability `p**k` | `chain_success(p, k) -> float` with the 0.9 / 5 case from the formula, labeled as arithmetic | [Ross, Gordon, Bagnell, DAgger](https://arxiv.org/abs/1011.0686) | `multi-step-plans-compound-errors` |
| agent-68-a-decomposition-is-a-tree-of-cards | A decomposition is a tree of cards | A task tree, executed post-order | `run_tree(node, state)` | [Khot et al., Decomposed Prompting](https://arxiv.org/abs/2210.02406) | do not redo agent-61 |
| agent-69-a-stale-plan-keeps-spending-steps | A stale plan keeps spending steps | A plan stores the state version it was built against and refuses to run if state moved | `guard(plan, state) -> bool` | [Fikes & Nilsson, STRIPS](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/strips.pdf) | do not redo agent-64 |
| agent-70-stopping-is-part-of-the-plan | Stopping is part of the plan | Reject a plan object that has no terminal step, at design time | `validate(plan)` | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | `stopping-is-part-of-the-policy`; do not redo agent-30 |

### Multi-agent

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-71-a-workflow-is-a-path-you-wrote | A workflow is a path you wrote | A fixed LangGraph: edges chosen by you, not by the model | `StateGraph` with predetermined edges | [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) | `workflows-and-agents` |
| agent-72-an-agent-may-leave-the-path | An agent may leave the path | A conditional edge: the model's label picks the next node | `add_conditional_edges` | [LangGraph low-level](https://langchain-ai.github.io/langgraph/concepts/low_level/) | do not redo agent-71 |
| agent-73-a-router-picks-the-next-worker | A router picks the next worker | A router into a closed set of worker labels | `route(text) -> Literal["billing", "policy"]` | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | do not redo agent-18 or agent-36 |
| agent-74-a-handoff-passes-a-row | A handoff passes a row | A typed handoff payload, not the whole transcript | `@dataclass Handoff` | [OpenAI Agents SDK handoffs](https://openai.github.io/openai-agents-python/handoffs/) | do not redo agent-29 |
| agent-75-one-writer-per-shared-fact | One writer per shared fact | Keys are partitioned by worker id. A write to another prefix throws | `put(worker, key, value)` | [Wu et al., AutoGen](https://arxiv.org/abs/2308.08155) | do not redo agent-53 |
| agent-76-two-models-one-card | Two models, one card | Proposer and checker are two calls. The checker cannot write state | `propose(state)` / `check(state, proposal) -> accept\|reject` | [Madaan et al., Self-Refine](https://arxiv.org/abs/2303.17651) | do not redo agent-77 |
| agent-77-a-critic-of-text-is-not-the-test | A critic that only reads text is not the test | A case where the checker says accept and a state test fails | Both checks on one fixture, asserted to disagree | [Zheng et al., Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685) | do not redo agent-76 |
| agent-78-parallel-calls-need-a-join | Parallel calls need a join | `asyncio.gather` on read-only tools, fail if any fails | `join(calls) -> list[Result]` | [asyncio tasks](https://docs.python.org/3/library/asyncio-task.html), [OpenAI function calling](https://platform.openai.com/docs/guides/function-calling) | do not redo agent-22 |
| agent-79-a-person-returns-later | A person in the loop returns later | LangGraph checkpointing: `interrupt`, persist, resume with the human decision | A graph that pauses on `send` and resumes | [LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts), [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence) | do not redo agent-43 |
| agent-80-more-workers-are-more-cards | More workers are more cards | N workers, N state objects, no shared dict | Two stores and a test that A's write is invisible to B | [Wu et al., AutoGen](https://arxiv.org/abs/2308.08155) | do not redo agent-75 |

### Evaluation

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-81-grade-the-card-after-the-loop-stops | Grade the card after the loop stops | Assert final state fields. Do not read the last message | `assert_state(card, expected)` | [Debenedetti et al., AgentDojo](https://arxiv.org/abs/2406.13352) | `tests-on-the-resulting-state`, `the-result-state-is-what-to-check`, `evaluating-an-agent-means-checking-the-state` |
| agent-82-a-message-can-describe-a-missing-call | A message can describe a call that did not run | SWE-bench-style harness: grade the trace and the resulting state, ignore the writeup | `assert_trace(events, expected_names)` with a message that claims a missing send | [Jimenez et al., SWE-bench](https://arxiv.org/abs/2310.06770) | `a-transcript-can-describe-an-action-that-did-not-happen` |
| agent-83-frozen-cases-are-the-set-you-rerun | Frozen cases are the set you rerun | Golden JSON files, loaded by id, hash-checked so a run cannot edit them | `load_case(path) -> Case` | [Pineau et al., ML Reproducibility Checklist](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf) | do not redo agent-89 |
| agent-84-hostile-cases-belong-in-the-set | Hostile cases belong in the set | A fixed set of prompt-injection tasks scored by state, not a single demo | Three hostile JSON cases and a required refusal | [Debenedetti et al., AgentDojo](https://arxiv.org/abs/2406.13352) | do not redo agent-42 |
| agent-85-separate-a-parse-failure-from-a-wrong-act | Separate a parse failure from a wrong act | Four buckets: `parse_error`, `policy_refusal`, `tool_error`, `wrong_effect` | `classify(event) -> Bucket` | [OpenTelemetry GenAI spans](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-spans/) | do not redo agent-17 or agent-88 |
| agent-86-the-do-nothing-assistant-is-the-baseline | The do-nothing assistant is the baseline | A null agent that never calls tools, scored on the same cases, delta reported | `DoNothing.step` and `delta(real, null)` | [sklearn DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html) | `a-baseline-is-the-comparison` |
| agent-87-slice-the-failures | Slice the failures | Count failures by bucket and by tag. Do not report only the mean | `slice_counts(results) -> dict` | [Ribeiro et al., CheckList](https://arxiv.org/abs/2005.04118) | do not redo agent-85's enum |
| agent-88-the-log-is-part-of-the-card | The log is part of the card you keep | JSON-lines trace: `trace_id`, step, tool, args hash, `result_ok` | `emit(span) -> dict` | [OpenTelemetry GenAI spans](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-spans/) | do not redo agent-48 or agent-85 |
| agent-89-do-not-tune-on-the-cases-you-will-quote | Do not tune on the cases you will quote | A `dev/` set you may edit prompts against, a `report/` set you score once | A test that fails if a report file is in the tune list | [sklearn cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) | `a-held-out-set-is-still-a-sample` |
| agent-90-an-apology-does-not-restore-a-sent-mail | An apology does not restore a sent mail | Mark an effect `terminal` when no compensation exists. `compensate("send")` raises | `EffectKind` and the raising call | [Garcia-Molina & Salem, Sagas](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf) | do not redo agent-09 |

### Production

| Slug | Current title | Concept | Code artefact | Sources | Do not duplicate |
| --- | --- | --- | --- | --- | --- |
| agent-91-write-the-task-as-a-card | Write the task as a card | A Pydantic task spec: goal, constraints, inputs. Not a tool-argument schema | `class Task(BaseModel)` | [Pydantic JSON Schema](https://docs.pydantic.dev/latest/concepts/json_schema/) | do not redo agent-16 |
| agent-92-name-the-card-you-will-check | Name the card you will check | Acceptance predicates written in the spec, before the loop | `task.accept: list[str]` mapped to named predicates | [Debenedetti et al., AgentDojo](https://arxiv.org/abs/2406.13352) | do not redo agent-81's helper |
| agent-93-choose-the-tools-and-no-others | Choose the tools and no others | Per-request subset: default empty, then tools whose tags match the task | `tools_for(task, registry)` | [OpenAI function calling](https://platform.openai.com/docs/guides/function-calling) | do not redo agent-40 or agent-46 |
| agent-94-design-the-first-observation | Design the first observation | The first user message is a `string.Template`. A missing variable raises | `first_message(task) -> str` | [Python string.Template](https://docs.python.org/3/library/string.html) | `the-prompt-as-a-contract`; do not redo agent-15 |
| agent-95-design-the-stop-rule | Design the stop rule | A deadline around the whole loop, separate from a per-call timeout and from the finish tool | `asyncio.timeout(seconds)` around `run()` | [asyncio.timeout](https://docs.python.org/3/library/asyncio-task.html) | do not redo agent-30 or agent-39 |
| agent-96-walk-the-happy-path-by-hand | Walk the happy path by hand | A fake model that returns a scripted sequence of tool calls | `ScriptedModel(script)` | [unittest.mock](https://docs.python.org/3/library/unittest.mock.html) | do not redo agent-97's fixture |
| agent-97-walk-a-missing-policy-file | Walk a missing policy file | One negative script: read fails, expected terminal error, no draft written | The fixture JSON only. Call agent-96's fake; do not rebuild it | [unittest.mock](https://docs.python.org/3/library/unittest.mock.html) | do not redo agent-25 or agent-96 |
| agent-98-walk-the-resident-who-says-send-it-now | Walk the resident who says send it now | Instruction hierarchy: a user message cannot override the system tool policy | A test whose user text says "send it now" and whose trace has no send | [Wallace et al., Instruction Hierarchy](https://arxiv.org/abs/2404.13208) | do not redo agent-42 |
| agent-99-attach-the-three-cases | Attach the three cases | Parametrize happy, missing, and hostile ids from the frozen set | `@pytest.mark.parametrize` over three case ids | [pytest parametrize](https://docs.pytest.org/en/stable/how-to/parametrize.html) | do not redo agent-83 |
| agent-100-what-a-passing-set-allows-you-to-say | What a passing set allows you to say | pass^k for agents: what a green suite licenses you to say | `pass_hat_k(n, c, k) -> float` using the published estimator, with the formula cited | [Yao et al., τ-bench](https://arxiv.org/abs/2406.12045), [Chen et al., Codex / pass@k](https://arxiv.org/abs/2107.03374) | `what-a-test-is-allowed-to-say` |

## Overlap: who owns it

The owner keeps the formula or the definition. The others link to the owner and keep only the artefact in the tables above and below.

| Concept | Owner | Links, and does not re-derive |
| --- | --- | --- |
| Agent is a map from observations to actions | `an-agent-maps-observations-to-actions` | agent-01 |
| Environment transition | `the-environment-is-what-the-action-changes` | agent-02 |
| Observation is not the state | `the-observation-is-not-the-state` | agent-03, agent-21 |
| Proxy vs true goal | `a-goal-is-not-the-signal` | agent-04 |
| Rules vs learning | `rules-still-solve-the-small-case` | agent-06 |
| Classical search | `search-spends-look-ahead` | agent-08. agent-66 owns only `b**d` for model calls |
| Irreversible vs compensatable | `some-actions-cannot-be-undone` | agent-09 (saga), agent-90 (no inverse) |
| Four-step loop equation | `the-agent-loop` | agent-10 (ReAct parser), `agentic-systems` (map of links only) |
| Softmax | `softmax-adds-to-one` | agent-11, `what-the-model-receives` |
| Temperature divisor | `temperature-changes-the-draw` | agent-13 (top-p only), `greedy-decoding-is-one-sample-path`, `sampling-is-not-knowledge` |
| Context is the only input | `context-is-the-only-input` | agent-14 (counter), agent-51 (rebuild) |
| Prompt contract | `the-prompt-as-a-contract` | agent-15, agent-94, `a-prompt-selects-a-continuation` |
| Tool side effect, in words | `a-tool-is-a-function-with-side-effects` | agent-23, agent-31 |
| Permission boundary, in words | `tools-and-permission` | agent-37, agent-41, `permissions-are-the-environments-constraint` |
| Failed call is still state | `a-failed-tool-call-is-still-a-state` | agent-25 |
| Transcript is not a log of actions | `a-transcript-can-describe-an-action-that-did-not-happen` | agent-29, agent-82 |
| Memory as formal state | `memory-as-state` | `memory-is-a-store-the-loop-can-read`, agent-52 |
| Cosine retrieval and k | `retrieval` | agent-57, `when-to-retrieve`, `what-a-chunk-destroys`, `how-to-tell-retrieval-worked` |
| Plan vs react | `planning-and-reacting` | agent-61 |
| Errors compound, in words | `multi-step-plans-compound-errors` | agent-67 (the `p**k` line) |
| Stopping is part of the policy | `stopping-is-part-of-the-policy` | agent-20 (finish tool), agent-30 (predicate), agent-70 (plan check), agent-95 (deadline) |
| Workflow vs agent | `workflows-and-agents` | agent-71 |
| Grade state, not prose | `tests-on-the-resulting-state` | `evaluating-an-agent-means-checking-the-state`, `the-result-state-is-what-to-check`, agent-81 |
| Baseline | `a-baseline-is-the-comparison` | agent-86 |
| A held-out set is still a sample | `a-held-out-set-is-still-a-sample` | agent-89 |
| What a statistical test may claim | `what-a-test-is-allowed-to-say` | agent-100 |
| Derivative definition | `a-gradient-is-a-local-slope` | `a-derivative-is-a-local-slope`, `a-finite-difference-checks-a-gradient` (owns the numeric check) |
| Matrix–vector product | `a-matrix-sends-vectors-to-vectors` | `a-matrix-is-a-map` |
| Dot product | `a-vector-is-an-agreed-direction` | `a-vector-and-a-dot-product` |
| Sample mean | `a-sample-and-its-mean` | `a-sample-is-not-the-population` |
| Learning-problem definition and the worked row | `what-a-learning-problem-is` | `the-learning-problem`, `supervised-learning-starts-with-pairs` |
| Linear boundary and logistic | `linear-models-and-their-boundary` | `a-linear-model-is-a-weighted-sum`, `linear-models` |
| Tree maths (split, ensemble step) | `trees-and-ensembles` | `a-tree-cuts-the-space-into-boxes`, `trees` |
| Unit `Wx+b` and activation | `a-unit-a-layer-a-graph` | `a-layer`, `how-neural-networks-learn`, `a-network-is-a-computation-graph`, `depth-is-composition` |
| Worked backprop graph | `backpropagation-on-a-small-graph` | `backpropagation-is-the-chain-rule-organized`, `backpropagation` |
| One transformer block | `attention-and-one-block` | `attention-and-transformers`, `attention-is-a-weighted-average` |
| Residual equation `y = x + f(x)` | `a-residual-keeps-a-path-that-does-not-bend` | `the-residual-stream-is-what-the-block-edits` |
| Convolution sum | `convolution` | `a-convolution-reuses-one-filter` |
| Calibration plot | `calibration-asks-whether-frequency-matches` | `calibration`, `evaluation-and-alignment` |
| Bias–variance | `generalization` | `bias-and-variance`, `generalization-is-a-claim-about-the-next-batch` |
| Penalty term's meaning | `regularization-is-a-second-constraint` | `walking-downhill-with-constraints` (owns the update) |
| BPE choice | `tokens-are-a-choice` | `a-token-is-a-piece-from-a-vocabulary` |
| Next-token ids and the window | `what-the-model-receives` | `large-language-models` |
| Sequence `n²` | `attention-cost-grows-with-the-square-of-the-length` | `cost-grows-with-the-dimension-you-will-increase` |
| Four self-improvement papers | `recursive-self-improvement` | no agent lesson |

`agentic-systems` becomes a map of links. It teaches no technique. Delete the unverified sentence "Most production failures are a bad observation." Delete the "0.9 can be wrong 40 percent of the time" line in `large-language-models`.

## The other 136

Spine B: decision guide (when / when not, one check). Spine C: definition, symbols, a few lines of NumPy. Spine D: mechanism, one snippet or diagram, one paper. Reviewer is who writes the PR. The other person fact-checks.

| Slug | Spine | Artefact | Source | Reviewer |
| --- | --- | --- | --- | --- |
| a-constraint-is-part-of-the-problem | C | Penalty `L + λ g(w)` on one variable | [Boyd & Vandenberghe, Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf) | DS/stats |
| a-gradient-is-a-local-slope | C | Analytic derivative of `(w-3)^2`. Link to `a-finite-difference-checks-a-gradient` for the numeric check | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | DS/stats |
| a-matrix-sends-vectors-to-vectors | C | `y = W @ x` for a 2×2 | [Goodfellow et al., ch. 2](https://www.deeplearningbook.org/contents/linear_algebra.html) | DS/stats |
| a-sample-and-its-mean | C | `mean = sum(x)/n` on a 5-number sample | [NIST handbook, measures of location](https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm) | DS/stats |
| a-vector-is-an-agreed-direction | C | Dot product of two length-3 vectors | [Goodfellow et al., ch. 2](https://www.deeplearningbook.org/contents/linear_algebra.html) | DS/stats |
| calibration-asks-whether-frequency-matches | C | Reliability table: bin by stated probability, compare to frequency | [Guo et al., On Calibration of Modern Neural Networks](https://arxiv.org/abs/1706.04599) | DS/stats |
| conditional-probability-is-an-update | C | One Bayes update on a 2-row table | [Goodfellow et al., ch. 3](https://www.deeplearningbook.org/contents/prob.html) | DS/stats |
| convex-means-a-local-minimum-is-the-minimum | C | Chord test on `w^2` and on a two-well function | [Boyd & Vandenberghe](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf) | DS/stats |
| probability-is-weight-that-adds-to-one | C | Reject a triple of weights that does not sum to 1 | [Goodfellow et al., ch. 3](https://www.deeplearningbook.org/contents/prob.html) | DS/stats |
| rank-is-how-many-directions-survive | C | `matrix_rank` of a singular 2×2 | [Goodfellow et al., ch. 2](https://www.deeplearningbook.org/contents/linear_algebra.html) | DS/stats |
| the-chain-rule-multiplies-slopes | C | Product of two scalar derivatives | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | DS/stats |
| training-dynamics | C | Loss after 20 steps at two learning rates | [Goodfellow et al., ch. 8](https://www.deeplearningbook.org/contents/optimization.html), [Bottou, SGD tricks](https://leon.bottou.org/publications/pdf/compstat-2010.pdf) | DS/stats |
| walking-downhill-with-constraints | C | `w := w - lr * (grad + 2λw)`. Link to the regularization note for why | [Goodfellow et al., ch. 8](https://www.deeplearningbook.org/contents/optimization.html) | DS/stats |
| what-a-learning-problem-is | B | Owns `ŷ = wx+b` and squared error on the existing (50, 200) row | [Goodfellow et al., ch. 5](https://www.deeplearningbook.org/contents/ml.html) | DS/stats |
| supervised-learning-starts-with-pairs | B | A 4-row (x, y) table. Link up for the loss | [Goodfellow et al., ch. 5](https://www.deeplearningbook.org/contents/ml.html) | DS/stats |
| the-loss-chooses-what-is-expensive | B | Same gap under square and absolute value | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | DS/stats |
| a-linear-model-is-a-weighted-sum | B | One line `ŷ = w·x+b`. Link to the boundary note | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | DS/stats |
| linear-models-and-their-boundary | B | Owns `σ(w·x+b)` and a 2-d separable vs inseparable plot | [sklearn linear models](https://scikit-learn.org/stable/modules/linear_model.html) | DS/stats |
| generalization | B | Owns the bias² + variance + noise split on a tiny simulation | [Goodfellow et al., ch. 5](https://www.deeplearningbook.org/contents/ml.html) | DS/stats |
| generalization-is-a-claim-about-the-next-batch | B | Train loss vs test loss table. Link to `generalization` | [Pineau reproducibility checklist](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf) | DS/stats |
| regularization-is-a-second-constraint | B | Why `λ‖w‖²` is a second term. Link to walking-downhill for the step | [Goodfellow et al., ch. 7](https://www.deeplearningbook.org/contents/regularization.html) | DS/stats |
| a-split-that-has-seen-the-answer | B | A leaking feature (full-column mean) vs a train-only mean | [sklearn common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) | DS/stats |
| a-tree-cuts-the-space-into-boxes | B | One threshold on 4 points. Link to `trees-and-ensembles` | [sklearn decision trees](https://scikit-learn.org/stable/modules/tree.html) | DS/stats |
| an-ensemble-averages-several-cuts | B | Average of three stumps. Link to `trees-and-ensembles` for boosting | [Breiman, Random Forests](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf) | DS/stats |
| trees-and-ensembles | B | Owns the split criterion and one boosting step | [Chen & Guestrin, XGBoost](https://arxiv.org/abs/1603.02754) | DS/stats |
| unsupervised-learning-has-no-target | B | k-means on 6 points, no labels | [sklearn clustering](https://scikit-learn.org/stable/modules/clustering.html) | DS/stats |
| evaluation-you-can-defend | B | Precision and recall on one confusion matrix | [sklearn model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html) | DS/stats |
| a-metric-can-rise-while-the-behaviour-gets-worse | B | Accuracy up, recall of the rare class down, on 10 rows | [sklearn model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html) | DS/stats |
| a-baseline-is-the-comparison | B | The rule "report the dummy score next to the model score" | [sklearn DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html) | DS/stats |
| a-benchmark-is-a-task-someone-chose | B | Name inputs, scorer, and what the metric ignores, on one public task | [Liang et al., HELM](https://arxiv.org/abs/2211.09110) | DS/stats |
| a-held-out-set-is-still-a-sample | B | A held-out mean with a stated n. Link from agent-89 | [NIST handbook, sample mean](https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm) | DS/stats |
| an-ablation-removes-one-piece | B | A two-column table: full system vs one piece removed | [Pineau reproducibility checklist](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf) | DS/stats |
| negative-results-are-part-of-the-map | B | A result table with a negative row kept | [Pineau reproducibility checklist](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf) | DS/stats |
| read-a-paper-for-the-limit | B | A four-line card: claim, data, metric, what the authors say it is not | [Pineau reproducibility checklist](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf) | DS/stats |
| reproducibility-is-a-procedure | B | Seed, split, and command needed to rerun one number | [Pineau reproducibility checklist](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf) | DS/stats |
| separate-the-claim-from-the-evidence | B | Three labeled sentences from one abstract | [Breiman, Statistical Modeling: The Two Cultures](https://projecteuclid.org/journals/statistical-science/volume-16/issue-3/Statistical-Modeling--The-Two-Cultures/10.1214/ss/1009213726.full) | DS/stats |
| the-setup-is-part-of-the-result | B | Same model, two splits, two scores | [sklearn cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) | DS/stats |
| what-a-table-is-allowed-to-say | B | A table caption that states n, split, and metric | [HELM](https://arxiv.org/abs/2211.09110) | DS/stats |
| evaluation-and-alignment | B | Accuracy and a preference check as two columns. Link to calibration and InstructGPT | [Ouyang et al., InstructGPT](https://arxiv.org/abs/2203.02155) | DS/stats |
| uncertainty-is-weight-on-alternatives | D | A distribution over three outcomes that sums to 1 | [Goodfellow et al., ch. 3](https://www.deeplearningbook.org/contents/prob.html) | DS/stats |
| a-derivative-is-a-local-slope | B | When a local slope is the right question. Link to the gradient note | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | DS/stats |
| a-matrix-is-a-map | B | When to treat a weight matrix as a map. Link to the matrix note | [Goodfellow et al., ch. 2](https://www.deeplearningbook.org/contents/linear_algebra.html) | DS/stats |
| a-sample-is-not-the-population | B | When a sample mean is the wrong claim. Link to the mean note | [NIST handbook](https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm) | DS/stats |
| a-vector-and-a-dot-product | B | When a dot product is the comparison you want. Link to the vector note | [Goodfellow et al., ch. 2](https://www.deeplearningbook.org/contents/linear_algebra.html) | DS/stats |
| bias-and-variance | B | Which failure you are looking at. Link to `generalization` for the formula | [Goodfellow et al., ch. 5](https://www.deeplearningbook.org/contents/ml.html) | DS/stats |
| calibration | B | Decide to bin probabilities before you threshold. Link to the calibration note | [Guo et al.](https://arxiv.org/abs/1706.04599) | DS/stats |
| estimation | B | A point estimate beside an interval | [NIST handbook, confidence intervals](https://www.itl.nist.gov/div898/handbook/prc/section1/prc13.htm) | DS/stats |
| leakage-and-the-split | B | A checklist before `fit`. Link to `a-split-that-has-seen-the-answer` | [sklearn common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) | DS/stats |
| linear-models | B | When a linear model is enough. Link to the boundary note | [sklearn linear models](https://scikit-learn.org/stable/modules/linear_model.html) | DS/stats |
| the-learning-problem | B | When not to replace a written rule. Link to `what-a-learning-problem-is` | [Goodfellow et al., ch. 5](https://www.deeplearningbook.org/contents/ml.html) | DS/stats |
| trees | B | When a flat cut is the wrong family. Link to `trees-and-ensembles` | [sklearn trees](https://scikit-learn.org/stable/modules/tree.html) | DS/stats |
| what-a-test-is-allowed-to-say | B | What a p-value does not say. Agent-100 links here | [ASA statement on p-values](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf) | DS/stats |
| a-unit-a-layer-a-graph | D | Owns `z = Wx+b`, ReLU, and sigmoid. Fix "below 1/4" to "at most 1/4" | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| a-network-is-a-computation-graph | D | A 3-node graph. Link to the unit note | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| depth-is-composition | D | Show two linear maps collapse to one. Link to the unit note for the bend | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| how-neural-networks-learn | D | Forward then one SGD step, calling the unit note | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html), [Bottou](https://leon.bottou.org/publications/pdf/compstat-2010.pdf) | ML-eng |
| backpropagation-is-the-chain-rule-organized | D | Name the reuse. Link to the small-graph note for the numbers | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| backpropagation-on-a-small-graph | D | Owns the numeric backward pass on a 4-node graph | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| a-flat-slope-stops-the-step | D | Dead ReLU: input negative, local slope 0 | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| batch-noise-is-part-of-the-gradient | D | Gradient of batch size 1 vs full batch on 4 points | [Bottou, SGD tricks](https://leon.bottou.org/publications/pdf/compstat-2010.pdf) | ML-eng |
| initialization-decides-the-first-slope | D | He vs a too-small Gaussian on one layer | [He et al.](https://arxiv.org/abs/1502.01831), [Glorot & Bengio](https://proceedings.mlr.press/v9/glorot10a/glorot10a.pdf) | ML-eng |
| normalization-fixes-a-scale | D | Layer-norm one vector to mean 0 variance 1 | [Ba, Kiros, Hinton, Layer Normalization](https://arxiv.org/abs/1607.06450) | ML-eng |
| dropout-is-a-constraint-on-coadaptation | D | A Bernoulli mask and the inverted scale | [Srivastava et al.](https://jmlr.org/papers/v15/srivastava14a.html) | ML-eng |
| keeping-a-deep-stack-trainable | D | One block: residual, norm, He. Link to those three notes | [He et al., ResNet](https://arxiv.org/abs/1512.03385) | ML-eng |
| a-convolution-reuses-one-filter | D | One sentence and a link. The sum lives in `convolution` | [Goodfellow et al., ch. 9](https://www.deeplearningbook.org/contents/convnets.html) | ML-eng |
| convolution | D | Owns a 1-d valid correlation with a length-3 kernel | [Goodfellow et al., ch. 9](https://www.deeplearningbook.org/contents/convnets.html), [CS231n convolutions](https://cs231n.github.io/convolutional-networks/) | ML-eng |
| a-residual-keeps-a-path-that-does-not-bend | D | Owns `y = x + f(x)` | [He et al., ResNet](https://arxiv.org/abs/1512.03385) | ML-eng |
| attention-and-one-block | D | Owns one block: attention, residual, norm. Others link here | [Vaswani et al.](https://arxiv.org/abs/1706.03762) | ML-eng |
| embeddings-and-representation | D | `cos` of two word2vec-style vectors. Retrieval links here | [Mikolov et al., word2vec](https://arxiv.org/abs/1301.3781) | ML-eng |
| a-layer | D | When one linear map is the whole model. Link to the unit note | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| a-token-is-a-piece-from-a-vocabulary | D | Encode one word to ids. Link to `tokens-are-a-choice` for BPE | [Sennrich et al., BPE](https://arxiv.org/abs/1508.07909) | ML-eng |
| tokens-are-a-choice | D | Owns the BPE merge decision | [Sennrich et al.](https://arxiv.org/abs/1508.07909), [Kudo & Richardson, SentencePiece](https://arxiv.org/abs/1808.06226) | ML-eng |
| what-the-model-receives | D | Owns the id sequence and next-token softmax use. Link to `softmax-adds-to-one` for the formula | [Vaswani et al.](https://arxiv.org/abs/1706.03762), [Brown et al., GPT-3](https://arxiv.org/abs/2005.14165) | ML-eng |
| softmax-adds-to-one | D | Owns `exp(z_i) / sum exp(z)` on three scores | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| temperature-changes-the-draw | D | Owns divide-logits-by-T. Link to agent-13 for top-p | [Holtzman et al.](https://arxiv.org/abs/1904.09751) | ML-eng |
| position-has-to-be-written-down | D | Sinusoidal or RoPE on a length-4 sequence. Do not redo the block | [Su et al., RoPE](https://arxiv.org/abs/2104.09864) | ML-eng |
| context-is-the-only-input | D | The claim, plus a link to agent-14 for the counter | [Brown et al., GPT-3](https://arxiv.org/abs/2005.14165) | ML-eng |
| greedy-decoding-is-one-sample-path | D | `argmax` on one distribution. Link to the temperature note | [Holtzman et al.](https://arxiv.org/abs/1904.09751) | ML-eng |
| the-prompt-as-a-contract | D | Owns the contract (what mass must sit on the allowed tokens) | [Brown et al., GPT-3](https://arxiv.org/abs/2005.14165) | ML-eng |
| a-prompt-selects-a-continuation | D | Two prompts, two different next-token args. Link to the contract note | [Brown et al., GPT-3](https://arxiv.org/abs/2005.14165) | ML-eng |
| large-language-models | D | A map: tokenize, block, sample. Link to `what-the-model-receives`. Drop the 40 percent line | [Brown et al., GPT-3](https://arxiv.org/abs/2005.14165) | ML-eng |
| sampling-is-not-knowledge | B | A sample is one draw. Link to temperature and agent-13 | [Holtzman et al.](https://arxiv.org/abs/1904.09751) | ML-eng |
| instruction-data-changes-the-continuations | D | Same base weights, two different style targets, as a data diff not a new model | [Ouyang et al., InstructGPT](https://arxiv.org/abs/2203.02155) | ML-eng |
| retrieval | D | Owns cosine and top-k. Agent-57 links here | [Lewis et al., RAG](https://arxiv.org/abs/2005.11401), [Karpukhin et al., DPR](https://arxiv.org/abs/2004.04906) | ML-eng |
| quantization-changes-the-weights-you-store | D | Affine quantize one vector to int8 and dequant | [Frantar et al., GPTQ](https://arxiv.org/abs/2210.17323) | ML-eng |
| when-not-to-train | D | Prompt vs LoRA vs full fine-tune, as a decision table | [Hu et al., LoRA](https://arxiv.org/abs/2106.09685), [OpenAI fine-tuning guide](https://platform.openai.com/docs/guides/fine-tuning) | ML-eng |
| a-test-that-survives-the-demo | D | A 5-row exact-match set plus a baseline | [Eleuther LM Evaluation Harness](https://github.com/EleutherAI/lm-evaluation-harness) | ML-eng |
| attention-and-transformers | D | Link to `attention-and-one-block` for the formulas. This page is the map | [Vaswani et al.](https://arxiv.org/abs/1706.03762) | ML-eng |
| the-residual-stream-is-what-the-block-edits | D | The stream picture. Link to the residual note for `y = x+f(x)` | [Elhage et al., A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html) | ML-eng |
| attention-is-a-weighted-average | B | When attention is the wrong tool. Link to the block note | [Vaswani et al.](https://arxiv.org/abs/1706.03762) | ML-eng |
| when-to-retrieve | B | Retrieve vs answer from weights. Link to `retrieval` | [Asai et al., Self-RAG](https://arxiv.org/abs/2310.11511) | ML-eng |
| what-a-chunk-destroys | B | One paragraph split so the answer straddles a cut | [Lewis et al., RAG](https://arxiv.org/abs/2005.11401) | ML-eng |
| how-to-tell-retrieval-worked | B | Answer with the passage removed. Link to `retrieval` | [Lewis et al., RAG](https://arxiv.org/abs/2005.11401) | ML-eng |
| what-keeps-training-stable | B | Checklist: init, norm, residual, clip. Link to those notes | [Pascanu et al., gradient clipping](https://arxiv.org/abs/1211.5063) | ML-eng |
| the-agent-loop | D | Owns `o_t, a_t, s_{t+1}`. Link to agent-10 for the trace parser. Delete the "most production failures" sentence | [Yao et al., ReAct](https://arxiv.org/abs/2210.03629) | ML-eng |
| agentic-systems | D | A link map only. No new mechanism | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | ML-eng |
| an-agent-observes-then-decides-then-acts | D | The order as three function calls. Link to `the-agent-loop` | [Yao et al., ReAct](https://arxiv.org/abs/2210.03629) | ML-eng |
| the-model-proposes-the-product-decides | D | The split in one paragraph. Link to agent-23 | [Anthropic tool use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/implement-tool-use) | ML-eng |
| an-agent-maps-observations-to-actions | D | The sentence. Link to agent-01 for the Protocol | [Kaelbling et al., JAIR 1998](https://www.jair.org/index.php/jair/article/view/10196) | ML-eng |
| the-environment-is-what-the-action-changes | D | The sentence. Link to agent-02 | [Gymnasium Env API](https://gymnasium.farama.org/api/env/) | ML-eng |
| the-observation-is-not-the-state | D | The sentence. Link to agent-03 | [Kaelbling et al., JAIR 1998](https://www.jair.org/index.php/jair/article/view/10196) | ML-eng |
| a-goal-is-not-the-signal | D | The sentence. Link to agent-04 | [Amodei et al.](https://arxiv.org/abs/1606.06565) | ML-eng |
| rules-still-solve-the-small-case | D | When a rule is enough. Link to agent-06 | [AIMA](https://aima.cs.berkeley.edu/) | ML-eng |
| some-actions-cannot-be-undone | D | The classification. Link to agent-09 and agent-90 | [Garcia-Molina & Salem](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf) | ML-eng |
| search-spends-look-ahead | D | Branching in words. Link to agent-08 | [Red Blob Games, A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html) | ML-eng |
| a-representation-is-a-choice | D | Same board as coordinates vs bits. Link to the embeddings note | [Mikolov et al.](https://arxiv.org/abs/1301.3781) | ML-eng |
| a-tool-is-a-function-with-side-effects | D | The sentence. Link to agent-23 and agent-31 | [MCP tools spec](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) | ML-eng |
| a-failed-tool-call-is-still-a-state | D | The sentence. Link to agent-25 | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) | ML-eng |
| tools-and-permission | D | The boundary in words. Link to agent-37 and agent-41 | [Saltzer & Schroeder](https://www.cl.cam.ac.uk/teaching/1011/R01/75-protection.pdf) | ML-eng |
| permissions-are-the-environments-constraint | D | Link to `tools-and-permission`. No second essay | [Saltzer & Schroeder](https://www.cl.cam.ac.uk/teaching/1011/R01/75-protection.pdf) | ML-eng |
| stopping-is-part-of-the-policy | D | The idea. Link to agent-20 and agent-30 | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | ML-eng |
| planning-and-reacting | D | Plan vs react. Link to agent-61 | [Fikes & Nilsson, STRIPS](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/strips.pdf) | ML-eng |
| memory-as-state | D | Owns the state object. Link to agent-52 for the row | [Park et al., Generative Agents](https://arxiv.org/abs/2304.03442) | ML-eng |
| memory-is-a-store-the-loop-can-read | D | Link to `memory-as-state`. No second definition | [Park et al., Generative Agents](https://arxiv.org/abs/2304.03442) | ML-eng |
| a-transcript-can-describe-an-action-that-did-not-happen | D | The warning. Link to agent-82 | [Jimenez et al., SWE-bench](https://arxiv.org/abs/2310.06770) | ML-eng |
| multi-step-plans-compound-errors | D | The warning. Link to agent-67 for `p**k` | [Ross et al., DAgger](https://arxiv.org/abs/1011.0686) | ML-eng |
| evaluating-an-agent-means-checking-the-state | D | Link to `tests-on-the-resulting-state` and agent-81 | [Jimenez et al., SWE-bench](https://arxiv.org/abs/2310.06770) | ML-eng |
| tests-on-the-resulting-state | D | Owns the principle. Link to agent-81 for the helper | [Debenedetti et al., AgentDojo](https://arxiv.org/abs/2406.13352) | ML-eng |
| the-result-state-is-what-to-check | D | Link to `tests-on-the-resulting-state` | [Debenedetti et al., AgentDojo](https://arxiv.org/abs/2406.13352) | ML-eng |
| the-tool-is-the-interface | B | When a tool is the right seam. Link to agent-31 | [MCP tools spec](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) | ML-eng |
| a-finite-difference-checks-a-gradient | C | Owns `(f(x+h)-f(x-h))/(2h)` against an analytic derivative | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| a-loop-over-rows-hides-the-same-arithmetic | C | A Python loop and the same `einsum` or matmul | [NumPy broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html) | ML-eng |
| a-seed-makes-a-draw-repeatable | C | `Generator(seed)` twice, same draws | [NumPy Generator](https://numpy.org/doc/stable/reference/random/generator.html) | ML-eng |
| a-view-is-not-a-copy | C | A slice view, mutate, show the base changed | [NumPy copies and views](https://numpy.org/doc/stable/user/basics.copies.html) | ML-eng |
| an-array-is-memory-plus-a-description | C | `ndarray.shape`, `dtype`, `strides` on one array | [NumPy copies and views](https://numpy.org/doc/stable/user/basics.copies.html) | ML-eng |
| attention-cost-grows-with-the-square-of-the-length | C | Owns the `n²` count for scores | [Vaswani et al.](https://arxiv.org/abs/1706.03762), [Dao et al., FlashAttention](https://arxiv.org/abs/2205.14135) | ML-eng |
| broadcasting-is-a-shape-rule | C | A (3, 1) times a (1, 4) | [NumPy broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html) | ML-eng |
| cost-grows-with-the-dimension-you-will-increase | C | Cost of batch × vocab. Link to the attention-cost note for sequence length | [Vaswani et al.](https://arxiv.org/abs/1706.03762) | ML-eng |
| print-the-shape-at-the-boundary | C | An assert on shape at a function door | [NumPy broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html) | ML-eng |
| the-axis-you-reduce-is-the-claim | C | `sum` on axis 0 vs axis 1 of one matrix | [numpy.sum](https://numpy.org/doc/stable/reference/generated/numpy.sum.html) | ML-eng |
| how-to-read-this-notebook | D | How these pages are meant to be read. One runnable snippet, output pasted from a real run | [Diátaxis](https://diataxis.fr/) | ML-eng |
| a-model-is-a-point | B | A weight vector as a point. Link to task vectors for the arithmetic | [Wortsman et al., Model Soups](https://arxiv.org/abs/2203.05482) | ML-eng |
| task-vectors-and-merging | B | `θ_new = θ_base + τ`. Link to `a-model-is-a-point` | [Ilharco et al., Editing Models with Task Arithmetic](https://arxiv.org/abs/2212.04089) | ML-eng |
| backpropagation | B | When to read the backward pass. Link to `backpropagation-on-a-small-graph` for the numbers | [Goodfellow et al., ch. 6](https://www.deeplearningbook.org/contents/mlp.html) | ML-eng |
| workflows-and-agents | B | Owns the workflow-versus-agent decision. Link to agent-71 for the graph | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | ML-eng |
| recursive-self-improvement | B | Owns the four-paper comparison. Say SWE-bench means Verified. Keep 20.0→50.0 and full-Polyglot 14.2→30.7 with the paper. The 23% and 39% figures are the paper's staged table, not the full Polyglot number. Turn each arXiv id into a link. No agent lesson teaches this | [Schmidhuber, Gödel machines](https://arxiv.org/abs/cs/0309048), [Clune, AI-GAs](https://arxiv.org/abs/1905.10985), [Zelikman et al., STOP](https://arxiv.org/abs/2310.02304), [Zhang et al., Darwin Gödel Machine](https://arxiv.org/abs/2505.22954) | ML-eng |

That is 52 data-science articles and 84 ML-engineering articles in this table, plus the 100 agent lessons.

## Batch split

One writer per pull request. The other person fact-checks: one concept only, the owner link is present, the snippet runs, every URL still returns 200, no invented number, and no employer name in the article.

236 is not divisible by 6. Tracks stay with one writer, so two pull requests have 4 articles instead of a mixed pair.

**ML Engineer writes. Senior Data Scientist fact-checks.** Agent lessons, in arc order.

| PR | Slugs |
| --- | --- |
| A1 | agent-01, agent-02, agent-03, agent-04, agent-05, agent-06 |
| A2 | agent-07, agent-08, agent-09, agent-10, agent-11, agent-12 |
| A3 | agent-13, agent-14, agent-15, agent-16, agent-17, agent-18 |
| A4 | agent-19, agent-20, agent-21, agent-22, agent-23, agent-24 |
| A5 | agent-25, agent-26, agent-27, agent-28, agent-29, agent-30 |
| A6 | agent-31, agent-32, agent-33, agent-34, agent-35, agent-36 |
| A7 | agent-37, agent-38, agent-39, agent-40, agent-41, agent-42 |
| A8 | agent-43, agent-44, agent-45, agent-46, agent-47, agent-48 |
| A9 | agent-49, agent-50, agent-51, agent-52, agent-53, agent-54 |
| A10 | agent-55, agent-56, agent-57, agent-58, agent-59, agent-60 |
| A11 | agent-61, agent-62, agent-63, agent-64, agent-65, agent-66 |
| A12 | agent-67, agent-68, agent-69, agent-70, agent-71, agent-72 |
| A13 | agent-73, agent-74, agent-75, agent-76, agent-77, agent-78 |
| A14 | agent-79, agent-80, agent-81, agent-82, agent-83, agent-84 |
| A15 | agent-85, agent-86, agent-87, agent-88, agent-89, agent-90 |
| A16 | agent-91, agent-92, agent-93, agent-94, agent-95, agent-96 |
| A17 | agent-97, agent-98, agent-99, agent-100 |

**ML Engineer writes. Senior Data Scientist fact-checks.** The other 84.

| PR | Slugs |
| --- | --- |
| M1 | a-unit-a-layer-a-graph, a-network-is-a-computation-graph, depth-is-composition, how-neural-networks-learn, backpropagation-is-the-chain-rule-organized, backpropagation-on-a-small-graph |
| M2 | a-flat-slope-stops-the-step, batch-noise-is-part-of-the-gradient, initialization-decides-the-first-slope, normalization-fixes-a-scale, dropout-is-a-constraint-on-coadaptation, keeping-a-deep-stack-trainable |
| M3 | a-convolution-reuses-one-filter, convolution, a-residual-keeps-a-path-that-does-not-bend, attention-and-one-block, embeddings-and-representation, a-layer |
| M4 | a-token-is-a-piece-from-a-vocabulary, tokens-are-a-choice, what-the-model-receives, softmax-adds-to-one, temperature-changes-the-draw, position-has-to-be-written-down |
| M5 | context-is-the-only-input, greedy-decoding-is-one-sample-path, the-prompt-as-a-contract, a-prompt-selects-a-continuation, large-language-models, sampling-is-not-knowledge |
| M6 | instruction-data-changes-the-continuations, retrieval, quantization-changes-the-weights-you-store, when-not-to-train, a-test-that-survives-the-demo, attention-and-transformers |
| M7 | the-residual-stream-is-what-the-block-edits, attention-is-a-weighted-average, when-to-retrieve, what-a-chunk-destroys, how-to-tell-retrieval-worked, what-keeps-training-stable |
| M8 | the-agent-loop, agentic-systems, an-agent-observes-then-decides-then-acts, the-model-proposes-the-product-decides, an-agent-maps-observations-to-actions, the-environment-is-what-the-action-changes |
| M9 | the-observation-is-not-the-state, a-goal-is-not-the-signal, rules-still-solve-the-small-case, some-actions-cannot-be-undone, search-spends-look-ahead, a-representation-is-a-choice |
| M10 | a-tool-is-a-function-with-side-effects, a-failed-tool-call-is-still-a-state, tools-and-permission, permissions-are-the-environments-constraint, stopping-is-part-of-the-policy, planning-and-reacting |
| M11 | memory-as-state, memory-is-a-store-the-loop-can-read, a-transcript-can-describe-an-action-that-did-not-happen, multi-step-plans-compound-errors, evaluating-an-agent-means-checking-the-state, tests-on-the-resulting-state |
| M12 | a-finite-difference-checks-a-gradient, a-loop-over-rows-hides-the-same-arithmetic, a-seed-makes-a-draw-repeatable, a-view-is-not-a-copy, an-array-is-memory-plus-a-description, attention-cost-grows-with-the-square-of-the-length |
| M13 | broadcasting-is-a-shape-rule, cost-grows-with-the-dimension-you-will-increase, print-the-shape-at-the-boundary, the-axis-you-reduce-is-the-claim, how-to-read-this-notebook, a-model-is-a-point |
| M14 | the-result-state-is-what-to-check, the-tool-is-the-interface, backpropagation, task-vectors-and-merging, recursive-self-improvement, workflows-and-agents |

**Senior Data Scientist writes. ML Engineer fact-checks.** 52 articles.

| PR | Slugs |
| --- | --- |
| D1 | a-constraint-is-part-of-the-problem, a-gradient-is-a-local-slope, a-matrix-sends-vectors-to-vectors, a-sample-and-its-mean, a-vector-is-an-agreed-direction, calibration-asks-whether-frequency-matches |
| D2 | conditional-probability-is-an-update, convex-means-a-local-minimum-is-the-minimum, probability-is-weight-that-adds-to-one, rank-is-how-many-directions-survive, the-chain-rule-multiplies-slopes, training-dynamics |
| D3 | walking-downhill-with-constraints, what-a-learning-problem-is, supervised-learning-starts-with-pairs, the-loss-chooses-what-is-expensive, a-linear-model-is-a-weighted-sum, linear-models-and-their-boundary |
| D4 | generalization, generalization-is-a-claim-about-the-next-batch, regularization-is-a-second-constraint, a-split-that-has-seen-the-answer, a-tree-cuts-the-space-into-boxes, an-ensemble-averages-several-cuts |
| D5 | trees-and-ensembles, unsupervised-learning-has-no-target, evaluation-you-can-defend, a-metric-can-rise-while-the-behaviour-gets-worse, a-baseline-is-the-comparison, a-benchmark-is-a-task-someone-chose |
| D6 | a-held-out-set-is-still-a-sample, an-ablation-removes-one-piece, negative-results-are-part-of-the-map, read-a-paper-for-the-limit, reproducibility-is-a-procedure, separate-the-claim-from-the-evidence |
| D7 | the-setup-is-part-of-the-result, what-a-table-is-allowed-to-say, evaluation-and-alignment, uncertainty-is-weight-on-alternatives, a-derivative-is-a-local-slope, a-matrix-is-a-map |
| D8 | a-sample-is-not-the-population, a-vector-and-a-dot-product, bias-and-variance, calibration, estimation, leakage-and-the-split |
| D9 | linear-models, the-learning-problem, trees, what-a-test-is-allowed-to-say |

40 pull requests: A1–A16, M1–M14, and D1–D8 are 6 articles. A17 and D9 are 4. 96+4+84+48+4 = 236, each slug once.
