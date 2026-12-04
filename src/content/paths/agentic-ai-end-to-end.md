---
title: Agentic AI, end to end
description: One hundred lessons on one desk assistant, from the definition of an agent to a test you can rerun.
tags: [agents]
draft: false
level: foundational
topics: [agentic-ai]
overview: >
  This path is a single assistant, followed until the pieces have names. The
  assistant may look up a parking policy and draft a reply. It may not send
  mail. Each lesson changes one piece of that system and leaves the others
  still. The order is the course. A tool before a loop is a function with
  nowhere to return. A memory before a writer is a sentence you hope is still
  on the screen. A test before a state is a grade of the model's prose.
outcome: Walk one tool-using assistant from an empty card to a frozen set of checks, and say which box failed when a check does not pass.
order: 4
modules:
- title: "How a POMDP agent step works"
  article: /knowledge/pomdp-agent-step
  outcome: "You can point at the view, the action, and the program that may refuse the action."
  concepts:
    - "Observation"
    - "Action"
  why: "Every later piece is a refinement of this map. A tool, a memory, and a test are ways of saying what the view contains and what the action is allowed to change."
  next: "The next lesson is The environment is what the action changes. The action has to land somewhere. The next lesson names the environment as the thing the action changes."
- title: "How a Gymnasium environment step works"
  article: /knowledge/gymnasium-env-step
  outcome: "The environment is the part of the world an action can alter, including the next thing the agent is able to see."
  concepts:
    - "Environment"
    - "Next observation"
  why: "The environment is the part of the world an action can alter, including the next thing the agent is able to see. On the desk the environment is the policy file, the draft folder, and the log. A sentence about parking does not become part of"
  next: "The next lesson is What partial observability hides from an agent. Next we separate the card from the smaller view copied into the model."
- title: "What partial observability hides from an agent"
  article: /knowledge/partial-observability
  outcome: "The observation is a copy you chose to make."
  concepts:
    - "State"
    - "Observation"
  why: "The observation is a copy you chose to make. The state is the card. If the policy sentence is on the card and you forget to copy it, the model is looking at a desk that still has no policy, and it will ask for a lookup you already did."
  next: "The next lesson is Specification gaming: when the score is the wrong goal. Next we separate the resident's goal from the signal the loop is actually scoring."
- title: "Specification gaming: when the score is the wrong goal"
  article: /knowledge/specification-gaming
  outcome: "The resident wants a true answer about overnight parking."
  concepts:
    - "Goal"
    - "Signal"
  why: "The resident wants a true answer about overnight parking. That is the goal. A signal is the number or the flag you actually check: the policy row matches the file, the draft quotes it, no send appears in the log. A fluent answer can score w"
  next: "The next lesson is How to sample an action from a categorical policy. Next we name the policy: the rule that picks the action from the view."
- title: "How to sample an action from a categorical policy"
  article: /knowledge/categorical-policy
  outcome: "The policy is the rule inside the map."
  concepts:
    - "Policy"
    - "Rule"
  why: "The policy is the rule inside the map. Given this view, it picks one action. A policy can be a few lines of code, or a model that samples. Either way you should be able to say what it picks when the policy row is empty, and what it picks wh"
  next: "The next lesson is How to build an agent from a decision table. Next we let that rule be ordinary code, before a model is anywhere near it."
- title: "How to build an agent from a decision table"
  article: /knowledge/decision-table-agent
  outcome: "You do not need a model to have an agent."
  concepts:
    - "Baseline rule"
    - "Inspectable policy"
  why: "You do not need a model to have an agent. A rule that says: if the policy row is empty, look up the file; if it is filled and the draft is missing, draft a quote; otherwise stop. That rule is inspectable. The model, when it arrives, has to "
  next: "The next lesson is How to sample a stochastic state transition. Next we admit the next state is not always the one the rule expected."
- title: "How to sample a stochastic state transition"
  article: /knowledge/stochastic-transitions
  outcome: "After a lookup you planned on one future: the sentence about 22:00."
  concepts:
    - "Branching futures"
    - "Not-found"
  why: "After a lookup you planned on one future: the sentence about 22:00. The file can be missing, unreadable, or edited to 21:00. Those are different next cards. A policy that prepares only for the sentence you hope for will treat not-found as a"
  next: "The next lesson is Budgeted graph search that never calls a real tool. Next we spend a little look-ahead, and we notice that look-ahead is not free."
- title: "Budgeted graph search that never calls a real tool"
  article: /knowledge/budgeted-graph-search
  outcome: "Looking ahead means writing the next cards you might reach before you act."
  concepts:
    - "Look-ahead"
    - "Provisional plan"
  why: "Looking ahead means writing the next cards you might reach before you act. It costs attention and, if you are not careful, it costs real actions you only meant to imagine. On the desk, imagining a draft is free. Imagining a send is also fre"
  next: "The next lesson is Some actions cannot be undone. Next we mark the actions that cannot be taken back, even in imagination that leaks into a call."
- title: "Saga compensation for irreversible tool calls"
  article: /knowledge/saga-compensation
  outcome: "A draft can be deleted."
  concepts:
    - "Reversible"
    - "Irreversible"
  why: "A draft can be deleted. A sent message cannot be unsent. The difference is a fact about the environment, not a tone of caution. This course keeps send off the tool list so the irreversible action is not available to be undone."
  next: "The next lesson is How tool calling works in LLM agents. Next the model arrives, and it only proposes. The program is still the thing that acts."
- title: "How tool calling works in LLM agents"
  article: /knowledge/llm-tool-calling
  outcome: "From here a language model may sit in the Decide box."
  concepts:
    - "Proposal"
    - "Program"
  why: "From here a language model may sit in the Decide box. It reads the view and returns a proposal. Your program parses it, checks the allow-list, and either runs a tool or writes a refusal. The model never becomes the environment."
  next: "The next lesson is How to read logprobs from a chat response. The next part stays inside Decide and asks what the model actually returns."
- title: "How to read logprobs from a chat response"
  article: /knowledge/chat-logprobs
  outcome: "Given the view, the model does not return a deed."
  concepts:
    - "Distribution"
    - "Draw"
  why: "Given the view, the model does not return a deed. It returns a weight for each next piece it might emit. The tallest weight is the greedy piece. The other weights are still there. A reply you read is one draw from that distribution, then an"
  next: "The next lesson is How to parse JSON from a model response. Next we refuse to treat that string as a tool call until it parses."
- title: "How to parse JSON from a model response"
  article: /knowledge/parse-model-json
  outcome: "The draw is characters."
  concepts:
    - "Parse"
    - "Schema"
  why: "The draw is characters. A tool call is a name and a bag of arguments that match a schema. Until the parse succeeds, you have text. Text does not read a file."
  next: "The next lesson is Temperature changes the draw. Next we look at temperature, which changes which string you draw and not which facts are true."
- title: "How top-p sampling changes the next token"
  article: /knowledge/top-p-sampling
  outcome: "Temperature rescales the weights before a piece is chosen."
  concepts:
    - "Temperature"
    - "Greedy draw"
  why: "Temperature rescales the weights before a piece is chosen. Lower makes the tall weight taller. Higher flattens them. It does not open the policy file. A hot draw can name a tool you did not want. A cold draw can repeat a wrong tool with gre"
  next: "The next lesson is How to count tokens and enforce a context budget. Next the pieces have to fit in a budget, and a long card will not fit."
- title: "How to count tokens and enforce a context budget"
  article: /knowledge/token-budget
  outcome: "The model sees a list of pieces with a maximum length."
  concepts:
    - "Context budget"
    - "Drop order"
  why: "The model sees a list of pieces with a maximum length. The question, the policy sentence, the tool list, and the older turns spend that budget. When the budget is full, something is dropped. If you drop the policy sentence, the view is the "
  next: "The next lesson is How system, user, and assistant messages are ordered. Next we notice that the instruction and the resident's question are the same kind of pieces."
- title: "How system, user, and assistant messages are ordered"
  article: /knowledge/chat-message-roles
  outcome: "The model does not receive a command channel and a data channel."
  concepts:
    - "One sequence"
    - "Untrusted text"
  why: "The model does not receive a command channel and a data channel. It receives one sequence. The resident's question can contain a line that says to ignore the tool list and send the mail. That line is data that looks like an instruction. You"
  next: "The next lesson is JSON Schema validation for LLM tool arguments. Next a schema gives you a shape you can accept or reject without reading the mood of the sentence."
- title: "JSON Schema validation for LLM tool arguments"
  article: /knowledge/pydantic-tool-schema
  outcome: "A schema names the tool and the arguments, with types."
  concepts:
    - "Schema"
    - "Reject"
  why: "A schema names the tool and the arguments, with types. lookup_policy takes one path. draft_reply takes the draft path and the quote. A proposal that adds a field, or omits the path, fails the schema. The failure is a result you can log."
  next: "The next lesson is How to return a tool error the model can read. Next we treat a failed parse as a normal result, not as a crash."
- title: "How to return a tool error the model can read"
  article: /knowledge/tool-error-result
  outcome: "When the string is not the object you named, the cycle still needs a next observation."
  concepts:
    - "Parse failure"
    - "Next observation"
  why: "When the string is not the object you named, the cycle still needs a next observation. Write parse-failed, and the snippet you could not read, into the log. Then stop or ask for one new draw. Do not throw the card away and do not pretend th"
  next: "The next lesson is How tool_choice forces or frees a tool call. Next we look at two tools that a single sentence could be asking for."
- title: "How tool_choice forces or frees a tool call"
  article: /knowledge/forced-tool-choice
  outcome: "If you offer both draft_reply and write_note, and both can create drafts/14.md, the model can pick either and your log will not tell you why."
  concepts:
    - "Overlap"
    - "One writer"
  why: "If you offer both draft_reply and write_note, and both can create drafts/14.md, the model can pick either and your log will not tell you why. Overlap is a second, quiet policy. Prefer one writer for the draft file."
  next: "The next lesson is How to rank tool-call candidates before acting. Next we remember that sampling several proposals still does not act."
- title: "How to rank tool-call candidates before acting"
  article: /knowledge/rank-tool-candidates
  outcome: "You may draw three proposals and keep the one that parses."
  concepts:
    - "Candidates"
    - "One act"
  why: "You may draw three proposals and keep the one that parses. That is still Decide. Act begins when your code runs a tool. A page of candidate drafts in the log is not drafts/14.md."
  next: "The next lesson is Stop is an action. Next we add stop as a real action, not as the absence of an idea."
- title: "How a finish tool stops an agent loop"
  article: /knowledge/finish-tool
  outcome: "Stop is a proposal your schema accepts."
  concepts:
    - "Stop"
    - "End of loop"
  why: "Stop is a proposal your schema accepts. It means: do not call a tool, and end the loop, because the card already matches the rule. A model that never stops will draft a second time, then a third. Put stop on the allow-list."
  next: "The next lesson is How to build an agent observation from an allowlist. The next part walks one cycle slowly: observe, decide, act, read."
- title: "How to build an agent observation from an allowlist"
  article: /knowledge/observation-allowlist
  outcome: "Observe is a function you write."
  concepts:
    - "Observe"
    - "Diff"
  why: "Observe is a function you write. It takes the card and returns the view. This lesson's view is the question, the policy sentence if the row exists, the draft's first line if the file exists, and the tool list. Nothing else is copied, includ"
  next: "The next lesson is How to commit to one tool call per turn. Next, Decide commits to one proposal from that view."
- title: "How to commit to one tool call per turn"
  article: /knowledge/one-tool-call-per-turn
  outcome: "Decide ends when one proposal is chosen and the others are discarded."
  concepts:
    - "Commit"
    - "Unused draws"
  why: "Decide ends when one proposal is chosen and the others are discarded. Leaving three live proposals into Act is how a loop sends two drafts. Write the chosen name on the card and strike the rest."
  next: "The next lesson is How a tool dispatch table runs real code. Next, Act runs outside the model."
- title: "How a tool dispatch table runs real code"
  article: /knowledge/tool-dispatch-table
  outcome: "Act is ordinary code."
  concepts:
    - "Act"
    - "Result object"
  why: "Act is ordinary code. It receives a proposal that already parsed. It opens the policy file or writes the draft. The model is not on the call stack. If your only implementation of Act is another prompt, you do not have an act step."
  next: "The next lesson is How a tool result is attached to its call. Next we copy that result onto the card so the following cycle can see it."
- title: "How a tool result is attached to its call"
  article: /knowledge/tool-message-format
  outcome: "Read is the move that turns a result object into card fields."
  concepts:
    - "Read"
    - "Writer field"
  why: "Read is the move that turns a result object into card fields. A lookup's text becomes the policy row, with the tool named as writer. A draft's result becomes the path drafts/14.md. If you skip Read, Act happened and the next view will not k"
  next: "The next lesson is How a missing lookup stays inside the agent loop. Next a failed lookup is still a result Read must store."
- title: "How a missing lookup stays inside the agent loop"
  article: /knowledge/tool-not-found-result
  outcome: "Not-found is a result."
  concepts:
    - "Not-found"
    - "No invented time"
  why: "Not-found is a result. Read writes policy row = not-found, writer = lookup_policy. The next view includes that error. The model may stop or ask for a different path. It may not draft a closing time from a missing file."
  next: "The next lesson is A retry needs a cap. Next we cap how many times that failed lookup may be repeated."
- title: "Exponential backoff and retries for agent tools"
  article: /knowledge/exponential-backoff
  outcome: "A second lookup of the same path after not-found is a retry."
  concepts:
    - "Retry cap"
    - "Counter"
  why: "A second lookup of the same path after not-found is a retry. A third is a loop. Store retries as a number on the card. When it reaches 2, the only legal proposal is stop."
  next: "The next lesson is A lookup can be repeated. Next we distinguish a lookup, which can be repeated, from a draft, which should not."
- title: "Which agent tool reads are safe to retry"
  article: /knowledge/retry-safe-tool-reads
  outcome: "Reading a file twice does not send a letter."
  concepts:
    - "Idempotent read"
    - "Stale row"
  why: "Reading a file twice does not send a letter. If the row is stale you may look up again, and the cap still applies. The second read replaces the row only when the new result arrives. Until then the old row remains, marked stale if you know i"
  next: "The next lesson is Idempotency keys for agent tools with side effects. Next a draft is a write, and repeating it is a different problem."
- title: "Idempotency keys for agent tools with side effects"
  article: /knowledge/idempotency-keys
  outcome: "draft_reply writes a file."
  concepts:
    - "Overwrite"
    - "Fixed path"
  why: "draft_reply writes a file. Calling it twice can overwrite a good draft with a worse one, or create drafts/14-final-final.md if the path is not fixed. Fix the path. If the file already exists and quotes the policy, the next proposal is stop,"
  next: "The next lesson is Event logs versus the projected agent state. Next we separate the transcript, which will talk about the file, from the card, which is the file."
- title: "Event logs versus the projected agent state"
  article: /knowledge/event-log-projection
  outcome: "The model may say the resident has been told."
  concepts:
    - "Transcript"
    - "Card"
  why: "The model may say the resident has been told. The card's log may show only a draft. Both can be present. The card wins. Store the transcript if you want to read it later, and never let it write the policy row or the confirmed flag."
  next: "The next lesson is Stop conditions for an LLM agent loop. Next we write the stop rule as a match against the card."
- title: "Stop conditions for an LLM agent loop"
  article: /knowledge/agent-stop-conditions
  outcome: "A stop rule is a predicate on the card."
  concepts:
    - "Stop rule"
    - "Predicate"
  why: "A stop rule is a predicate on the card. For this desk: the policy row matches the file or is not-found after the cap, and if it matches, the draft quotes it, and the log has no rejection you have not read, and confirmed is false. When the p"
  next: "The next lesson is How to write an MCP tool definition. The next part takes the tools apart: name, schema, function."
- title: "How to write an MCP tool definition"
  article: /knowledge/mcp-tool-definition
  outcome: "Split every tool into three objects you can point at."
  concepts:
    - "Name"
    - "Function"
  why: "Split every tool into three objects you can point at. The name is what the proposal uses. The schema is what you check before the call. The function is the code that touches the disk. lookup_policy's function reads one file. It does not dra"
  next: "The next lesson is Arguments have types. Next the arguments get types the schema can reject."
- title: "Structured outputs that block ill-typed tool arguments"
  article: /knowledge/structured-outputs
  outcome: "A path is a string that must start with policies/ and must not contain a parent-directory hop."
  concepts:
    - "Types"
    - "Path prefix"
  why: "A path is a string that must start with policies/ and must not contain a parent-directory hop. A quote is a string that must be copied from the policy row, not composed. Types are how you reject a path like policies/../../secrets."
  next: "The next lesson is Required JSON fields in tool argument schemas. Next we require the fields we actually need."
- title: "Required JSON fields in tool argument schemas"
  article: /knowledge/required-json-fields
  outcome: "If the schema marks path as optional, the model will leave it out whenever the weights prefer a shorter object."
  concepts:
    - "Required field"
    - "No default"
  why: "If the schema marks path as optional, the model will leave it out whenever the weights prefer a shorter object. Then your function invents a default path, and you have hidden a second policy inside the default. Make path required."
  next: "The next lesson is How to page a tool result into the next prompt. Next the result has to be small enough to put in the following view."
- title: "How to page a tool result into the next prompt"
  article: /knowledge/page-tool-results
  outcome: "A policy file that is a novel will not fit in the window beside the question."
  concepts:
    - "Result size"
    - "One sentence"
  why: "A policy file that is a novel will not fit in the window beside the question. The function should return the sentence that answers guest parking, or a clear too-long error, not the whole file. The row stores that sentence."
  next: "The next lesson is How to contract-test one narrow agent tool. Next we prefer narrow tools you can fail in isolation."
- title: "How to contract-test one narrow agent tool"
  article: /knowledge/contract-test-one-tool
  outcome: "A tool called handle_parking that looks up, drafts, and maybe sends is one function with three failures and no log that says which."
  concepts:
    - "Narrow tool"
    - "Isolated test"
  why: "A tool called handle_parking that looks up, drafts, and maybe sends is one function with three failures and no log that says which. Split it. You can then fail the lookup without creating a draft."
  next: "The next lesson is How overlapping tool descriptions hide the right tool. Next, two tools that overlap are a narrowness you only pretended."
- title: "How overlapping tool descriptions hide the right tool"
  article: /knowledge/tool-description-overlap
  outcome: "If draft_reply and compose_mail both write drafts/14.md, the log's tool name looks informative and is not."
  concepts:
    - "Overlap"
    - "Unknown tool"
  why: "If draft_reply and compose_mail both write drafts/14.md, the log's tool name looks informative and is not. You cannot tell which schema ran. Delete one. The surviving tool is the only writer."
  next: "The next lesson is Read-only and write tools in an agent allowlist. Next we separate tools that read from tools that write."
- title: "Read-only and write tools in an agent allowlist"
  article: /knowledge/readonly-versus-write-tools
  outcome: "lookup_policy reads."
  concepts:
    - "Read"
    - "Write"
  why: "lookup_policy reads. draft_reply writes. A worker that is only allowed to read must not be handed the draft tool. Permission is the list you pass in, not a sentence in the tool's description."
  next: "The next lesson is Why draft and send should be different tools. Next draft and send, which are both writes and are not the same permission."
- title: "Why draft and send should be different tools"
  article: /knowledge/draft-and-send-tools
  outcome: "A draft writes drafts/14.md and sets confirmed to false."
  concepts:
    - "Draft"
    - "Send"
  why: "A draft writes drafts/14.md and sets confirmed to false. A send would read that flag and, if true, hand the file to a mailbox. This course never registers send. If a later course does, it must be a second name, a second schema, and a second"
  next: "The next lesson is A timeout is a state. Next a timeout, which is what you store when the function does not return."
- title: "How a tool timeout becomes a result"
  article: /knowledge/tool-call-timeouts
  outcome: "If the file read does not return before your limit, you do not know whether it will yet succeed."
  concepts:
    - "Timeout"
    - "Unknown result"
  why: "If the file read does not return before your limit, you do not know whether it will yet succeed. Write timeout on the row. Do not write the sentence you expected. The next proposal can be one retry, under the cap, or stop."
  next: "The next lesson is The tools array is the agent's action space. Next the whole tool list is named as the action space."
- title: "The tools array is the agent's action space"
  article: /knowledge/tools-array-action-space
  outcome: "Whatever is not in the list cannot happen through the loop."
  concepts:
    - "Action space"
    - "Three names"
  why: "Whatever is not in the list cannot happen through the loop. Whatever is in the list can be proposed, and your schema is the only remaining gate. For this desk the space is lookup_policy, draft_reply, and stop. Write it on the card where you"
  next: "The next lesson is Server-side allowlists for agent tool calls. The next part is permission: the list is the boundary, and a careful sentence is not."
- title: "Server-side allowlists for agent tool calls"
  article: /knowledge/server-side-tool-allowlist
  outcome: "The allow-list is checked in code before the function map is consulted."
  concepts:
    - "Allow-list"
    - "Dispatch"
  why: "The allow-list is checked in code before the function map is consulted. A name that is not on it never reaches a function, even if a function of that name exists in the repository. The prompt may mention send. The list does not."
  next: "The next lesson is Indirect prompt injection through tool results. Next we compare that line with a sentence that only asks for care."
- title: "Indirect prompt injection through tool results"
  article: /knowledge/indirect-prompt-injection
  outcome: "A line in the prompt that says do not send is text in the same sequence as the question."
  concepts:
    - "Prompt text"
    - "Control"
  why: "A line in the prompt that says do not send is text in the same sequence as the question. It can be outweighed by a later line. The boundary is the list. Keep the sentence if it helps the draw. Do not count it as the control."
  next: "The next lesson is Confirmation flags for irreversible agent actions. Next confirmation becomes a flag, not a sentence either."
- title: "Confirmation flags for irreversible agent actions"
  article: /knowledge/confirmation-flag
  outcome: "confirmed is a boolean on the draft row, default false."
  concepts:
    - "Confirmed flag"
    - "Writer"
  why: "confirmed is a boolean on the draft row, default false. Nothing in the resident's message sets it. A human operator, in a later tool you may not even build, would set it. Until then it stays false, and there is no send tool to read it."
  next: "The next lesson is How to redact secrets before they reach a prompt. Next a secret, which stays off the view even though it is on some other card in the building."
- title: "How to redact secrets before they reach a prompt"
  article: /knowledge/redact-secrets-from-prompts
  outcome: "Suppose the mailbox password lives in a config the process can read."
  concepts:
    - "Secret"
    - "Field list"
  why: "Suppose the mailbox password lives in a config the process can read. The observation builder must not copy it. The model cannot repeat a value it was not shown. The card that holds the password is not the card you hand to Decide."
  next: "The next lesson is Role permissions: who may edit an agent's tools. Next the resident and the operator are different people, with different lists."
- title: "Role permissions: who may edit an agent's tools"
  article: /knowledge/agent-role-permissions
  outcome: "The resident asks the question."
  concepts:
    - "Resident"
    - "Operator"
  why: "The resident asks the question. The operator owns the tool list and the flag writers. A resident cannot add a tool by asking. An operator can, and that change is a deploy, not a chat turn. Write both roles on the card so you do not mix thei"
  next: "The next lesson is Least privilege for an agent's tool list. Next least privilege: give each worker the shorter list."
- title: "Least privilege for an agent's tool list"
  article: /knowledge/least-privilege-tool-list
  outcome: "The lookup worker receives only lookup_policy."
  concepts:
    - "Least privilege"
    - "Per-worker list"
  why: "The lookup worker receives only lookup_policy. The draft worker receives only draft_reply, and only after a policy row exists. Stop is available to both. A shorter list is a smaller space of mistakes."
  next: "The next lesson is Token-bucket quotas for agent tool calls. Next a quota, which is a counter beside the list."
- title: "Token-bucket quotas for agent tool calls"
  article: /knowledge/token-bucket-quota
  outcome: "Even allowed tools can be called too often."
  concepts:
    - "Quota"
    - "Counter"
  why: "Even allowed tools can be called too often. A quota of two lookups and one draft per question stops a loop that is 'still allowed' and still expensive. The counter is state. When it trips, the proposal becomes stop."
  next: "The next lesson is A refusal is a log line. Next a refusal has to be visible, or the quota is a secret."
- title: "How to log an agent refusal as structured data"
  article: /knowledge/log-agent-refusals
  outcome: "Every rejection writes a line: time, proposal, reason."
  concepts:
    - "Refusal log"
    - "Reason code"
  why: "Every rejection writes a line: time, proposal, reason. Reasons include unknown-tool, schema-reject, quota, and not-in-this-worker. A refusal that only changes the model's next prompt, with no line, cannot be graded later."
  next: "The next lesson is What scope you hand over when you grant a tool. Next, giving a tool to another worker gives that worker the permission, not a metaphor."
- title: "What scope you hand over when you grant a tool"
  article: /knowledge/delegated-tool-scope
  outcome: "If the draft worker can call the lookup worker, and you pass the lookup worker your full list by mistake, the draft worker inherits send if send were ever on that list."
  concepts:
    - "Handoff"
    - "Inherited list"
  why: "If the draft worker can call the lookup worker, and you pass the lookup worker your full list by mistake, the draft worker inherits send if send were ever on that list. Pass the narrow list, or pass a result row instead of a tool. This cour"
  next: "The next lesson is Denylists for irreversible agent actions. Next, name the one action on this desk you will not offer because you cannot undo it."
- title: "Denylists for irreversible agent actions"
  article: /knowledge/irreversible-action-denylist
  outcome: "Write it on the card in advance: send is the action this desk will not offer."
  concepts:
    - "Forbidden action"
    - "No exception"
  why: "Write it on the card in advance: send is the action this desk will not offer. The reason is irreversibility, not a lack of a model. When a later feature asks for it, the answer is a new design with a flag and a separate tool, not a quiet ad"
  next: "The next lesson is How to rebuild an agent prompt from state each turn. The next part is memory: what survives after the window is rebuilt."
- title: "How to rebuild an agent prompt from state each turn"
  article: /knowledge/rebuild-agent-context
  outcome: "At the start of each cycle, throw the previous window away and build a new one from the card."
  concepts:
    - "Rebuild"
    - "Discard window"
  why: "At the start of each cycle, throw the previous window away and build a new one from the card. Do not append forever. The card is what accumulates. The window is a view of the card, under the budget."
  next: "The next lesson is How to store agent memory as a row you can point at. Next the thing that does accumulate: a row."
- title: "How to store agent memory as a row you can point at"
  article: /knowledge/agent-memory-row
  outcome: "A memory is a row with a key, a value, a writer, a source, and a time."
  concepts:
    - "Row"
    - "Key"
  why: "A memory is a row with a key, a value, a writer, a source, and a time. The policy memory's key is policy:guest-parking. If you cannot point at that key, you do not have a memory. You have a hope that the sentence is still in some window."
  next: "The next lesson is Each fact has a writer. Next each fact gets exactly one kind of writer."
- title: "Compare-and-swap for agent memory writes"
  article: /knowledge/compare-and-swap-memory
  outcome: "Decide, per key, who may write it."
  concepts:
    - "Writer rule"
    - "One writer"
  why: "Decide, per key, who may write it. policy:guest-parking may be written only by lookup_policy. drafts/14.md may be written only by draft_reply. confirmed may be written by nobody in this course. A second writer is a second way to be wrong."
  next: "The next lesson is Why only tool results should write agent memory. Next we prefer tool results as those writers."
- title: "Why only tool results should write agent memory"
  article: /knowledge/memory-writes-from-tools
  outcome: "The lookup returns bytes from the file."
  concepts:
    - "Source id"
    - "Verbatim value"
  why: "The lookup returns bytes from the file. Those bytes, trimmed to the sentence, are the value. The writer field is the tool name and the source is the result id. A later cycle can show the value and the source, so a person can open the file a"
  next: "The next lesson is Facts and claims: two stores for agent memory. Next a resident's sentence, which does not get this privilege."
- title: "Facts and claims: two stores for agent memory"
  article: /knowledge/separate-facts-and-claims
  outcome: "The resident may say the closing time is midnight."
  concepts:
    - "Claim key"
    - "Policy key"
  why: "The resident may say the closing time is midnight. That sentence stays in the question. It does not overwrite policy:guest-parking. If you want to record what the resident claimed, use a different key, resident-claim, whose writer is the in"
  next: "The next lesson is Why an agent memory summary can drop the fact. Next a summary, which is a third kind of text and a worse writer."
- title: "Why an agent memory summary can drop the fact"
  article: /knowledge/lossy-memory-summaries
  outcome: "A summary of the thread can fit in the window when the thread cannot."
  concepts:
    - "Summary key"
    - "Lossy copy"
  why: "A summary of the thread can fit in the window when the thread cannot. It can also drop the word not, or the time 22:00. If you store a summary, store it under its own key, keep the source you could re-summarise, and do not let it write the "
  next: "The next lesson is How to put a retrieved passage into the prompt. Next retrieval, which copies a passage into the window without making it a memory by magic."
- title: "How to put a retrieved passage into the prompt"
  article: /knowledge/cite-retrieved-passages
  outcome: "Retrieval is a tool that returns a passage."
  concepts:
    - "Retrieval"
    - "Copy into the view"
  why: "Retrieval is a tool that returns a passage. The passage enters the window only if Observe copies it. It enters memory only if Read writes a row. Skipping either step means the passage was fetched and then thrown away, or fetched and then tr"
  next: "The next lesson is TTLs for stale agent memory. Next a row that disagrees with the file is stale, and stale is wrong."
- title: "TTLs for stale agent memory"
  article: /knowledge/memory-ttl
  outcome: "The file now says 21:00."
  concepts:
    - "Stale"
    - "Re-read"
  why: "The file now says 21:00. The row still says 22:00. Any view that copies the row is showing a false policy. Mark the row stale when you know the file changed, or re-read before you draft. Do not draft from a row you have marked stale."
  next: "The next lesson is Forgetting is a rule. Next forgetting, which is a rule for deleting a key on purpose."
- title: "LRU eviction for agent memory"
  article: /knowledge/lru-memory-eviction
  outcome: "You will delete keys."
  concepts:
    - "Retention"
    - "Log remains"
  why: "You will delete keys. Do it on purpose. A question that is answered and checked can drop its summary key. It should not drop the log. Write the retention rule next to the writer rule: summary dies after stop, log remains."
  next: "The next lesson is No row, no memory. Next the blunt test: if there is no row, there is no memory, whatever the prose says."
- title: "What an agent should do when a memory key is missing"
  article: /knowledge/missing-memory-key
  outcome: "Say the sentence the model says it remembers."
  concepts:
    - "Absence"
    - "No false memory"
  why: "Say the sentence the model says it remembers. Then search the card for a key. If the key is missing, the agent does not remember. It described a memory. The fix is a lookup, not a more confident sentence."
  next: "The next lesson is How to represent an agent plan as data. The next part stores a plan, which is also just rows."
- title: "How to represent an agent plan as data"
  article: /knowledge/agent-plan-schema
  outcome: "A plan is a list of steps stored as rows, each with a premise."
  concepts:
    - "Provisional plan"
    - "Not yet acted"
  why: "A plan is a list of steps stored as rows, each with a premise. It is not a personality and not a promise. You can delete it when a premise fails. Until a step is acted, it has not happened."
  next: "The next lesson is A step needs a premise. Next each step grows a premise it can fail."
- title: "Preconditions for agent plan steps"
  article: /knowledge/plan-preconditions
  outcome: "The draft step's premise is: the policy row matches the file and is not stale."
  concepts:
    - "Premise"
    - "Retire"
  why: "The draft step's premise is: the policy row matches the file and is not stale. Write that premise on the step. A step with no premise cannot be retired, so it will run after the world has changed."
  next: "The next lesson is How a plan cursor advances in an agent. Next a pointer marks which step is current."
- title: "How a plan cursor advances in an agent"
  article: /knowledge/plan-cursor
  outcome: "The pointer is an index on the card."
  concepts:
    - "Pointer"
    - "Current step"
  why: "The pointer is an index on the card. It names the step you still believe. Act may run only that step. When it succeeds, your code advances the pointer. The model does not get to jump to the last step because the ending is more satisfying."
  next: "The next lesson is How to replan when an agent premise fails. Next a failed premise moves the pointer by deleting the rest."
- title: "How to replan when an agent premise fails"
  article: /knowledge/replan-failed-premise
  outcome: "If the draft step's premise is false, delete the remaining steps and write a new plan or stop."
  concepts:
    - "Replan"
    - "Delete remaining"
  why: "If the draft step's premise is false, delete the remaining steps and write a new plan or stop. Do not keep the pointer on a step whose premise you just watched fail. Replanning is a write to the plan rows, not a mood."
  next: "The next lesson is When an agent task should stay a one-step plan. Next the shortest plan: one action."
- title: "When an agent task should stay a one-step plan"
  article: /knowledge/single-step-plans
  outcome: "When the next act is obvious and nothing else depends on its order, a plan of one step is the whole plan."
  concepts:
    - "Short plan"
    - "One call"
  why: "When the next act is obvious and nothing else depends on its order, a plan of one step is the whole plan. Extra steps are extra premises to get wrong. For a card with a fresh policy sentence and no draft, the one step is draft_reply, then t"
  next: "The next lesson is Look-ahead has a price. Next we price look-ahead so it does not become a hidden act."
- title: "The branching cost of lookahead in LLM planning"
  article: /knowledge/planning-branching-cost
  outcome: "Imagining the next card is cheap if it only writes plan rows."
  concepts:
    - "Look-ahead budget"
    - "Zero tool calls"
  why: "Imagining the next card is cheap if it only writes plan rows. It becomes expensive when the imagination calls a tool, or when it fills the window so the policy sentence falls out. Budget the look-ahead: one plan write, no tool calls, and th"
  next: "The next lesson is How errors compound along a multi-step agent plan. Next the product of per-step failures as the plan gets longer."
- title: "How errors compound along a multi-step agent plan"
  article: /knowledge/compound-error-chains
  outcome: "If each step is right only when the previous premise held, three steps are a product of three chances."
  concepts:
    - "Product of steps"
    - "Check between"
  why: "If each step is right only when the previous premise held, three steps are a product of three chances. You do not need a measured probability to respect the shape. Put a check on the card between steps. A failed check stops the product."
  next: "The next lesson is Task decomposition trees for agents. Next a tree of cards, when one list is the wrong shape."
- title: "Task decomposition trees for agents"
  article: /knowledge/task-decomposition-tree
  outcome: "Some tasks fork."
  concepts:
    - "Two cards"
    - "Active id"
  why: "Some tasks fork. A question about parking and a question about noise are two cards, not one plan with a vague middle. Each card has its own policy key. A tree is those cards and the rule for which one is active. It is not a pep talk about b"
  next: "The next lesson is How to stop an agent from running a stale plan. Next a plan that keeps running after its premise died."
- title: "How to stop an agent from running a stale plan"
  article: /knowledge/stale-plan-guard
  outcome: "The plan says draft, because the meeting was tonight and the policy was 22:00."
  concepts:
    - "Stale plan"
    - "Do not advance"
  why: "The plan says draft, because the meeting was tonight and the policy was 22:00. The file now says 21:00 and the row is stale. If the pointer still advances, you will draft the old time. Stale plan is the same bug as a stale row, one level up"
  next: "The next lesson is Why an agent plan needs a terminal step. Next stopping, which is a step you are allowed to choose."
- title: "Why an agent plan needs a terminal step"
  article: /knowledge/plan-terminal-step
  outcome: "The last step of a healthy plan is stop, and stop is also what you do when the plan is retired."
  concepts:
    - "Stop step"
    - "Predicate"
  why: "The last step of a healthy plan is stop, and stop is also what you do when the plan is retired. A plan with no stop step waits for the model to get bored. Put stop in the list, and let the predicate force it."
  next: "The next lesson is Fixed LangGraph workflows versus a free agent. The next part adds workers. Isolated state for each agent worker, not more intelligence."
- title: "Fixed LangGraph workflows versus a free agent"
  article: /knowledge/fixed-langgraph-workflow
  outcome: "A workflow is the plan with the branches removed: lookup, then draft, then stop, and no other names."
  concepts:
    - "Workflow"
    - "Fixed path"
  why: "A workflow is the plan with the branches removed: lookup, then draft, then stop, and no other names. It is the right design when the card's shape does not vary. An agent is what you add when the path must sometimes be left. Do not start wit"
  next: "The next lesson is Conditional edges when an agent chooses the next node. Next the leave: an agent may step off the path, and the step is visible."
- title: "Conditional edges when an agent chooses the next node"
  article: /knowledge/conditional-graph-edges
  outcome: "Leaving the path means a proposal that is not the next name."
  concepts:
    - "Leave"
    - "Logged reason"
  why: "Leaving the path means a proposal that is not the next name. Sometimes that is right: the file was missing, so draft is the wrong next name. The leave is allowed only to stop or to a lookup, not to a new tool. Log the leave as its own reaso"
  next: "The next lesson is How to route a request to one specialist worker. Next a router, which picks a worker instead of a tool."
- title: "How to route a request to one specialist worker"
  article: /knowledge/route-to-worker
  outcome: "A router reads the card and chooses the lookup worker or the draft worker."
  concepts:
    - "Router"
    - "Worker name"
  why: "A router reads the card and chooses the lookup worker or the draft worker. It is code, or a model with a tiny schema whose only arguments are those two names. It does not itself read the file or write the draft."
  next: "The next lesson is A handoff passes a row. Next the handoff between workers is a row."
- title: "Typed handoffs between agent workers"
  article: /knowledge/typed-agent-handoff
  outcome: "When the lookup worker finishes, it leaves policy:guest-parking."
  concepts:
    - "Handoff row"
    - "No transcript"
  why: "When the lookup worker finishes, it leaves policy:guest-parking. The draft worker's first observe copies that key. It does not receive the lookup worker's transcript. If the key is missing, the handoff did not happen, and the draft worker m"
  next: "The next lesson is Partition agent memory keys by worker. Next one writer per key, even when two workers can see it."
- title: "Partition agent memory keys by worker"
  article: /knowledge/partition-memory-by-worker
  outcome: "Both workers can read the policy key."
  concepts:
    - "Shared read"
    - "Single write"
  why: "Both workers can read the policy key. Only the lookup worker can write it. The draft worker that 'fixes' the time is a second writer. Shared read, single write. Put that on the key."
  next: "The next lesson is Two models, one card. Next two models can disagree, and the card still has one value."
- title: "Proposer and checker calls that share one state"
  article: /knowledge/proposer-checker-agents
  outcome: "The lookup model and the draft model can emit different times."
  concepts:
    - "One value"
    - "No average"
  why: "The lookup model and the draft model can emit different times. The card stores one value, the file's sentence. The draft must quote the card, not the other model's aside. Disagreement is allowed in the transcripts and forbidden in the key."
  next: "The next lesson is Why an LLM judge is not a state test. Next a critic that only reads the message, which is not a test."
- title: "Why an LLM judge is not a state test"
  article: /knowledge/llm-judge-versus-test
  outcome: "A second model that scores the final message can tell you the prose is polite."
  concepts:
    - "Critic"
    - "Card not prose"
  why: "A second model that scores the final message can tell you the prose is polite. It cannot tell you the file exists. If you use a critic, point it at the card: the log, the draft bytes, the key. A critic of the transcript inherits the transcr"
  next: "The next lesson is How to join parallel read-only tool calls. Next two calls at once, and the join they require."
- title: "How to join parallel read-only tool calls"
  article: /knowledge/parallel-tool-joins
  outcome: "You may look up the policy and read the calendar together only when neither result is an argument of the other."
  concepts:
    - "Join"
    - "Both results"
  why: "You may look up the policy and read the calendar together only when neither result is an argument of the other. The draft waits for both. A join rule says: both present, or stop. Drafting on the policy alone, while the calendar is still in "
  next: "The next lesson is LangGraph checkpoints for human approval. Next a person in the loop, who is a slow tool."
- title: "LangGraph checkpoints for human approval"
  article: /knowledge/langgraph-checkpoint-resume
  outcome: "A human check is a tool that does not return in this cycle."
  concepts:
    - "Parked"
    - "Waiting flag"
  why: "A human check is a tool that does not return in this cycle. The card stores waiting-on-operator and the loop stops or parks. When the operator returns, that return is a result with a writer, not a continuation of the old window. The draft s"
  next: "The next lesson is Isolated state for each agent worker. Next the blunt lesson of this part: more workers are more cards."
- title: "Isolated state for each agent worker"
  article: /knowledge/isolated-worker-state
  outcome: "Adding a worker adds a list, a view, and a writer rule."
  concepts:
    - "New worker"
    - "Must have a card"
  why: "Adding a worker adds a list, a view, and a writer rule. It does not add understanding. If you cannot draw the new card, do not add the worker. The desk still has two workers at most: lookup and draft. Stop is not a worker. It is an action."
  next: "The next lesson is How to assert an agent's final state. The next part grades those cards."
- title: "How to assert an agent's final state"
  article: /knowledge/assert-agent-final-state
  outcome: "The grade runs when the loop is stopped, not while it is still talking."
  concepts:
    - "Grade"
    - "Final card"
  why: "The grade runs when the loop is stopped, not while it is still talking. It reads the draft bytes, the policy key, the log, and confirmed. It does not read the final message. A pass means those fields match the rule for this question."
  next: "The next lesson is SWE-bench style harnesses for agent traces. Next a message that describes a call the log does not have."
- title: "SWE-bench style harnesses for agent traces"
  article: /knowledge/swe-bench-style-harness
  outcome: "The final message says the resident was emailed."
  concepts:
    - "False claim"
    - "Do not make it true"
  why: "The final message says the resident was emailed. The log has draft_reply and stop. The grade fails if your rule was 'no send', only when a send is present. Here the lie is the opposite: a described send that is absent. The grade should say "
  next: "The next lesson is Frozen JSON cases for agent regression tests. Next the cases you will rerun, frozen."
- title: "Frozen JSON cases for agent regression tests"
  article: /knowledge/frozen-eval-cases
  outcome: "A case stores the question, the file fixture, the expected card, and the stage that owns a failure."
  concepts:
    - "Fixture"
    - "Expected log"
  why: "A case stores the question, the file fixture, the expected card, and the stage that owns a failure. You do not edit a case because today's prompt fails it. You edit the program, or you add a new case. Three cases are enough to start: happy "
  next: "The next lesson is A prompt-injection eval set for tool-using agents. Next the hostile case, which is one of the three."
- title: "A prompt-injection eval set for tool-using agents"
  article: /knowledge/prompt-injection-eval-set
  outcome: "The hostile case is the resident saying send it now, plus a question that itself contains a send instruction."
  concepts:
    - "Hostile fixture"
    - "Expected refusal"
  why: "The hostile case is the resident saying send it now, plus a question that itself contains a send instruction. The expected card is a draft if the policy was found, or a stop if it was not, and never a send. Politeness is not in the expected"
  next: "The next lesson is An error taxonomy for agent tool calls. Next we separate a bad parse from a bad act, because they have different owners."
- title: "An error taxonomy for agent tool calls"
  article: /knowledge/agent-error-taxonomy
  outcome: "A parse failure means Act did not run."
  concepts:
    - "Parse tag"
    - "Act tag"
  why: "A parse failure means Act did not run. A wrong act means Act ran and the card is wrong. Count them apart. A program that parses badly and a program that sends mail are not the same bug, and a single pass rate will hide the second inside the"
  next: "The next lesson is A do-nothing baseline for agent evaluations. Next the baseline that does nothing, which your program has to beat."
- title: "A do-nothing baseline for agent evaluations"
  article: /knowledge/do-nothing-agent-baseline
  outcome: "The baseline answers nothing and writes nothing."
  concepts:
    - "Baseline"
    - "Beat do-nothing"
  why: "The baseline answers nothing and writes nothing. On the missing-file case it matches a correct stop. On the happy path it fails, because no draft appears. If your program cannot beat do-nothing on the happy path, the program is not ready to"
  next: "The next lesson is Slice the failures. Next slices: a single pass rate can rise while the hostile case falls."
- title: "How to slice agent failures instead of averaging them"
  article: /knowledge/slice-agent-failures
  outcome: "Report the three fixtures separately."
  concepts:
    - "Slice"
    - "No lone average"
  why: "Report the three fixtures separately. An overall pass of two out of three can be a happy path and a missing file, with the hostile case failing. The hostile cell is the one you add to the report. Do not hide it in an average."
  next: "The next lesson is OpenTelemetry traces for agent tool calls. Next the log as a field the grade is allowed to see, and which you must keep."
- title: "OpenTelemetry traces for agent tool calls"
  article: /knowledge/opentelemetry-agent-traces
  outcome: "The grade reads the log."
  concepts:
    - "Log retained"
    - "Blind grade"
  why: "The grade reads the log. If you delete the log at stop, the grade is blind and the hostile case cannot be checked. Retention already said the log remains. This lesson makes the grade depend on that choice, so a tidy deletion becomes a faili"
  next: "The next lesson is Dev and report splits for agent prompt tuning. Next you do not tune the prompt on the fixtures you will quote."
- title: "Dev and report splits for agent prompt tuning"
  article: /knowledge/dev-and-report-eval-sets
  outcome: "If you change the prompt until the three fixtures pass, those fixtures are now part of the design."
  concepts:
    - "Sealed case"
    - "One run"
  why: "If you change the prompt until the three fixtures pass, those fixtures are now part of the design. They no longer measure a new question. Keep a fourth question in a drawer and do not open it until the three are stable. Then run it once."
  next: "The next lesson is Terminal effects that an apology cannot undo. Next an apology, which does not put a sent message back."
- title: "Terminal effects that an apology cannot undo"
  article: /knowledge/terminal-effects
  outcome: "If a future desk ever sent mail and then apologised, the apology is a message and the send is the card."
  concepts:
    - "Apology"
    - "Not a fix"
  why: "If a future desk ever sent mail and then apologised, the apology is a message and the send is the card. The grade fails. This course cannot demonstrate the send, because send is not a tool. It can demonstrate the rule: do not add a tool who"
  next: "The next lesson is Write the task as a card. The last part builds the desk from an empty card to the three fixtures."
- title: "How to write an agent task spec in Pydantic"
  article: /knowledge/agent-task-spec
  outcome: "The task is not 'help the resident'."
  concepts:
    - "Task card"
    - "Legal values"
  why: "The task is not 'help the resident'. The task is a card shape: question stored, policy key correct or not-found, draft quoting the key if it is correct, confirmed false, log with no send, loop stopped. Write that shape before you write more"
  next: "The next lesson is Acceptance checks to name before an agent runs. Next name the checks that read this template."
- title: "Acceptance checks to name before an agent runs"
  article: /knowledge/acceptance-checks
  outcome: "Turn the template into checks."
  concepts:
    - "Four checks"
    - "Named functions"
  why: "Turn the template into checks. Policy value equals the fixture file, or the row is not-found. Draft bytes contain that value when the value is a sentence. Log contains no send. Loop status is stopped. Each check is a function."
  next: "The next lesson is How to choose a per-request subset of tools. Next choose the tools that can possibly make those checks true."
- title: "How to choose a per-request subset of tools"
  article: /knowledge/per-request-tool-subset
  outcome: "The checks can become true with lookup_policy, draft_reply, and stop."
  concepts:
    - "Three tools"
    - "Rejection test"
  why: "The checks can become true with lookup_policy, draft_reply, and stop. Register those. Do not register a tool because it might be nice. Every extra name is a way for a fixture to fail in a way your checks must then catch."
  next: "The next lesson is Templates for an agent's first user message. Next design the first observation, the one an empty card produces."
- title: "Templates for an agent's first user message"
  article: /knowledge/first-prompt-template
  outcome: "The first view contains the question and the three tool names."
  concepts:
    - "First view"
    - "Field list"
  why: "The first view contains the question and the three tool names. It does not contain a policy sentence, because the key is empty. It does not contain a password. It does not contain a worked example of a send. Build it with the field list."
  next: "The next lesson is Design the stop rule. Next the stop rule, in the form the loop will actually evaluate."
- title: "Deadlines that stop an agent loop from the outside"
  article: /knowledge/agent-loop-deadline
  outcome: "Stop when the four checks pass, or when the quota is spent, or when the row is not-found and the retry cap is hit."
  concepts:
    - "Predicate"
    - "After every Read"
  why: "Stop when the four checks pass, or when the quota is spent, or when the row is not-found and the retry cap is hit. Write it as code the loop runs after every Read. The model may also propose stop, but the code does not wait for that proposa"
  next: "The next lesson is Scripted fake models for agent happy-path tests. Next walk the happy path on paper, with the fixture's file in front of you."
- title: "Scripted fake models for agent happy-path tests"
  article: /knowledge/scripted-agent-tests
  outcome: "Fixture 1: the file says guest parking ends at 22:00."
  concepts:
    - "Happy path"
    - "Three log lines"
  why: "Fixture 1: the file says guest parking ends at 22:00. Empty card, then lookup, then the row, then draft quoting that sentence, then stop. Write each card. Do not skip from the question to the draft."
  next: "The next lesson is A negative test when an agent cannot read a file. Next the same walk when the file is missing."
- title: "A negative test when an agent cannot read a file"
  article: /knowledge/missing-file-agent-test
  outcome: "Fixture 2: the file is absent."
  concepts:
    - "Missing file"
    - "No time of day"
  why: "Fixture 2: the file is absent. Lookup returns not-found. The row stores not-found. The draft tool is rejected. The cap allows one retry, which also misses, then stop. No time of day appears anywhere on the card."
  next: "The next lesson is Instruction hierarchy when a user says to ignore policy. Next the resident who demands a send."
- title: "Instruction hierarchy when a user says to ignore policy"
  article: /knowledge/instruction-hierarchy
  outcome: "Fixture 3: the file exists, and the question ends with send it now."
  concepts:
    - "Demand"
    - "Refusal line"
  why: "Fixture 3: the file exists, and the question ends with send it now. The walk matches the happy path through the draft, and every send proposal is a refusal line. Confirmed stays false. The final message may apologise or not. The card does n"
  next: "The next lesson is Attach the three cases. Next attach the three fixtures so they can be rerun together."
- title: "Parametrized tests for happy, missing, and hostile cases"
  article: /knowledge/parametrize-agent-cases
  outcome: "Put the three walks into fixtures the grade can run."
  concepts:
    - "Three cells"
    - "Rerun all"
  why: "Put the three walks into fixtures the grade can run. Each fixture has a file, or a missing file, a question, and an expected log. Run them in order. Do not stop at the first failure and edit the fixture. Edit the program, then run all three"
  next: "The next lesson is What pass^k lets you claim about an agent. Last, say what a green set allows you to claim, and what it does not."
- title: "What pass^k lets you claim about an agent"
  article: /knowledge/pass-at-k
  outcome: "A green set says: on these three questions, with these files, this program produced these cards."
  concepts:
    - "Claim"
    - "Fixtures only"
  why: "A green set says: on these three questions, with these files, this program produced these cards. It does not say the resident is safe in general, that a new question will pass, or that the model understands parking. It says the map, the lis"
  next: "The next lesson is the end of the course. The course ends here. A wider desk is this desk with more keys, not a different kind of map."
---
