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
- title: "An agent is a map from observations to actions"
  article: /knowledge/agent-01-a-map-from-observations
  outcome: "You can point at the view, the action, and the program that may refuse the action."
  concepts:
    - "Observation"
    - "Action"
  why: "Every later piece is a refinement of this map. A tool, a memory, and a test are ways of saying what the view contains and what the action is allowed to change."
  next: "The next lesson is The environment is what the action changes. The action has to land somewhere. The next lesson names the environment as the thing the action changes."
- title: "The environment is what the action changes"
  article: /knowledge/agent-02-the-environment-is-the-change
  outcome: "The environment is the part of the world an action can alter, including the next thing the agent is able to see."
  concepts:
    - "Environment"
    - "Next observation"
  why: "The environment is the part of the world an action can alter, including the next thing the agent is able to see. On the desk the environment is the policy file, the draft folder, and the log. A sentence about parking does not become part of"
  next: "The next lesson is The observation is a view, not the state. Next we separate the card from the smaller view copied into the model."
- title: "The observation is a view, not the state"
  article: /knowledge/agent-03-the-observation-is-a-view
  outcome: "The observation is a copy you chose to make."
  concepts:
    - "State"
    - "Observation"
  why: "The observation is a copy you chose to make. The state is the card. If the policy sentence is on the card and you forget to copy it, the model is looking at a desk that still has no policy, and it will ask for a lookup you already did."
  next: "The next lesson is A goal is not the signal you are scoring. Next we separate the resident's goal from the signal the loop is actually scoring."
- title: "A goal is not the signal you are scoring"
  article: /knowledge/agent-04-a-goal-is-not-the-signal
  outcome: "The resident wants a true answer about overnight parking."
  concepts:
    - "Goal"
    - "Signal"
  why: "The resident wants a true answer about overnight parking. That is the goal. A signal is the number or the flag you actually check: the policy row matches the file, the draft quotes it, no send appears in the log. A fluent answer can score w"
  next: "The next lesson is A policy is the rule that picks the action. Next we name the policy: the rule that picks the action from the view."
- title: "A policy is the rule that picks the action"
  article: /knowledge/agent-05-a-policy-picks-the-action
  outcome: "The policy is the rule inside the map."
  concepts:
    - "Policy"
    - "Rule"
  why: "The policy is the rule inside the map. Given this view, it picks one action. A policy can be a few lines of code, or a model that samples. Either way you should be able to say what it picks when the policy row is empty, and what it picks wh"
  next: "The next lesson is A written rule can be the whole agent. Next we let that rule be ordinary code, before a model is anywhere near it."
- title: "A written rule can be the whole agent"
  article: /knowledge/agent-06-a-written-rule-can-be-the-agent
  outcome: "You do not need a model to have an agent."
  concepts:
    - "Baseline rule"
    - "Inspectable policy"
  why: "You do not need a model to have an agent. A rule that says: if the policy row is empty, look up the file; if it is filled and the draft is missing, draft a quote; otherwise stop. That rule is inspectable. The model, when it arrives, has to "
  next: "The next lesson is The next state is often not a single future. Next we admit the next state is not always the one the rule expected."
- title: "The next state is often not a single future"
  article: /knowledge/agent-07-the-next-state-is-often-unsure
  outcome: "After a lookup you planned on one future: the sentence about 22:00."
  concepts:
    - "Branching futures"
    - "Not-found"
  why: "After a lookup you planned on one future: the sentence about 22:00. The file can be missing, unreadable, or edited to 21:00. Those are different next cards. A policy that prepares only for the sentence you hope for will treat not-found as a"
  next: "The next lesson is Look-ahead spends actions you have not taken. Next we spend a little look-ahead, and we notice that look-ahead is not free."
- title: "Look-ahead spends actions you have not taken"
  article: /knowledge/agent-08-look-ahead-spends-unsent-actions
  outcome: "Looking ahead means writing the next cards you might reach before you act."
  concepts:
    - "Look-ahead"
    - "Provisional plan"
  why: "Looking ahead means writing the next cards you might reach before you act. It costs attention and, if you are not careful, it costs real actions you only meant to imagine. On the desk, imagining a draft is free. Imagining a send is also fre"
  next: "The next lesson is Some actions cannot be undone. Next we mark the actions that cannot be taken back, even in imagination that leaks into a call."
- title: "Some actions cannot be undone"
  article: /knowledge/agent-09-some-actions-cannot-be-undone
  outcome: "A draft can be deleted."
  concepts:
    - "Reversible"
    - "Irreversible"
  why: "A draft can be deleted. A sent message cannot be unsent. The difference is a fact about the environment, not a tone of caution. This course keeps send off the tool list so the irreversible action is not available to be undone."
  next: "The next lesson is The model proposes and the program acts. Next the model arrives, and it only proposes. The program is still the thing that acts."
- title: "The model proposes and the program acts"
  article: /knowledge/agent-10-the-model-proposes-the-program-acts
  outcome: "From here a language model may sit in the Decide box."
  concepts:
    - "Proposal"
    - "Program"
  why: "From here a language model may sit in the Decide box. It reads the view and returns a proposal. Your program parses it, checks the allow-list, and either runs a tool or writes a refusal. The model never becomes the environment."
  next: "The next lesson is The model returns a distribution. The next part stays inside Decide and asks what the model actually returns."
- title: "The model returns a distribution"
  article: /knowledge/agent-11-the-model-returns-a-distribution
  outcome: "Given the view, the model does not return a deed."
  concepts:
    - "Distribution"
    - "Draw"
  why: "Given the view, the model does not return a deed. It returns a weight for each next piece it might emit. The tallest weight is the greedy piece. The other weights are still there. A reply you read is one draw from that distribution, then an"
  next: "The next lesson is A proposal is text until you parse it. Next we refuse to treat that string as a tool call until it parses."
- title: "A proposal is text until you parse it"
  article: /knowledge/agent-12-a-proposal-is-text-until-you-parse-it
  outcome: "The draw is characters."
  concepts:
    - "Parse"
    - "Schema"
  why: "The draw is characters. A tool call is a name and a bag of arguments that match a schema. Until the parse succeeds, you have text. Text does not read a file."
  next: "The next lesson is Temperature changes the draw. Next we look at temperature, which changes which string you draw and not which facts are true."
- title: "Temperature changes the draw"
  article: /knowledge/agent-13-temperature-changes-the-draw
  outcome: "Temperature rescales the weights before a piece is chosen."
  concepts:
    - "Temperature"
    - "Greedy draw"
  why: "Temperature rescales the weights before a piece is chosen. Lower makes the tall weight taller. Higher flattens them. It does not open the policy file. A hot draw can name a tool you did not want. A cold draw can repeat a wrong tool with gre"
  next: "The next lesson is The window is a budget of positions. Next the pieces have to fit in a budget, and a long card will not fit."
- title: "The window is a budget of positions"
  article: /knowledge/agent-14-the-window-is-a-budget
  outcome: "The model sees a list of pieces with a maximum length."
  concepts:
    - "Context budget"
    - "Drop order"
  why: "The model sees a list of pieces with a maximum length. The question, the policy sentence, the tool list, and the older turns spend that budget. When the budget is full, something is dropped. If you drop the policy sentence, the view is the "
  next: "The next lesson is Instructions and the question share one sequence. Next we notice that the instruction and the resident's question are the same kind of pieces."
- title: "Instructions and the question share one sequence"
  article: /knowledge/agent-15-instructions-and-the-question-share-a-sequence
  outcome: "The model does not receive a command channel and a data channel."
  concepts:
    - "One sequence"
    - "Untrusted text"
  why: "The model does not receive a command channel and a data channel. It receives one sequence. The resident's question can contain a line that says to ignore the tool list and send the mail. That line is data that looks like an instruction. You"
  next: "The next lesson is A schema makes a proposal checkable. Next a schema gives you a shape you can accept or reject without reading the mood of the sentence."
- title: "A schema makes a proposal checkable"
  article: /knowledge/agent-16-a-schema-makes-a-proposal-checkable
  outcome: "A schema names the tool and the arguments, with types."
  concepts:
    - "Schema"
    - "Reject"
  why: "A schema names the tool and the arguments, with types. lookup_policy takes one path. draft_reply takes the draft path and the quote. A proposal that adds a field, or omits the path, fails the schema. The failure is a result you can log."
  next: "The next lesson is A parse failure is a result. Next we treat a failed parse as a normal result, not as a crash."
- title: "A parse failure is a result"
  article: /knowledge/agent-17-a-parse-failure-is-a-result
  outcome: "When the string is not the object you named, the cycle still needs a next observation."
  concepts:
    - "Parse failure"
    - "Next observation"
  why: "When the string is not the object you named, the cycle still needs a next observation. Write parse-failed, and the snippet you could not read, into the log. Then stop or ask for one new draw. Do not throw the card away and do not pretend th"
  next: "The next lesson is The same sentence can name two tools. Next we look at two tools that a single sentence could be asking for."
- title: "The same sentence can name two tools"
  article: /knowledge/agent-18-the-same-sentence-can-name-two-tools
  outcome: "If you offer both draft_reply and write_note, and both can create drafts/14.md, the model can pick either and your log will not tell you why."
  concepts:
    - "Overlap"
    - "One writer"
  why: "If you offer both draft_reply and write_note, and both can create drafts/14.md, the model can pick either and your log will not tell you why. Overlap is a second, quiet policy. Prefer one writer for the draft file."
  next: "The next lesson is Drawing several proposals is not acting. Next we remember that sampling several proposals still does not act."
- title: "Drawing several proposals is not acting"
  article: /knowledge/agent-19-several-proposals-are-not-acting
  outcome: "You may draw three proposals and keep the one that parses."
  concepts:
    - "Candidates"
    - "One act"
  why: "You may draw three proposals and keep the one that parses. That is still Decide. Act begins when your code runs a tool. A page of candidate drafts in the log is not drafts/14.md."
  next: "The next lesson is Stop is an action. Next we add stop as a real action, not as the absence of an idea."
- title: "Stop is an action"
  article: /knowledge/agent-20-stop-is-an-action
  outcome: "Stop is a proposal your schema accepts."
  concepts:
    - "Stop"
    - "End of loop"
  why: "Stop is a proposal your schema accepts. It means: do not call a tool, and end the loop, because the card already matches the rule. A model that never stops will draft a second time, then a third. Put stop on the allow-list."
  next: "The next lesson is Build the observation on purpose. The next part walks one cycle slowly: observe, decide, act, read."
- title: "Build the observation on purpose"
  article: /knowledge/agent-21-build-the-observation-on-purpose
  outcome: "Observe is a function you write."
  concepts:
    - "Observe"
    - "Diff"
  why: "Observe is a function you write. It takes the card and returns the view. This lesson's view is the question, the policy sentence if the row exists, the draft's first line if the file exists, and the tool list. Nothing else is copied, includ"
  next: "The next lesson is Decide means commit to one proposal. Next, Decide commits to one proposal from that view."
- title: "Decide means commit to one proposal"
  article: /knowledge/agent-22-decide-commits-to-one-proposal
  outcome: "Decide ends when one proposal is chosen and the others are discarded."
  concepts:
    - "Commit"
    - "Unused draws"
  why: "Decide ends when one proposal is chosen and the others are discarded. Leaving three live proposals into Act is how a loop sends two drafts. Write the chosen name on the card and strike the rest."
  next: "The next lesson is Act means run code outside the model. Next, Act runs outside the model."
- title: "Act means run code outside the model"
  article: /knowledge/agent-23-act-runs-outside-the-model
  outcome: "Act is ordinary code."
  concepts:
    - "Act"
    - "Result object"
  why: "Act is ordinary code. It receives a proposal that already parsed. It opens the policy file or writes the draft. The model is not on the call stack. If your only implementation of Act is another prompt, you do not have an act step."
  next: "The next lesson is Read the result onto the card. Next we copy that result onto the card so the following cycle can see it."
- title: "Read the result onto the card"
  article: /knowledge/agent-24-read-the-result-onto-the-card
  outcome: "Read is the move that turns a result object into card fields."
  concepts:
    - "Read"
    - "Writer field"
  why: "Read is the move that turns a result object into card fields. A lookup's text becomes the policy row, with the tool named as writer. A draft's result becomes the path drafts/14.md. If you skip Read, Act happened and the next view will not k"
  next: "The next lesson is A failed lookup is the next observation. Next a failed lookup is still a result Read must store."
- title: "A failed lookup is the next observation"
  article: /knowledge/agent-25-a-failed-lookup-is-the-next-observation
  outcome: "Not-found is a result."
  concepts:
    - "Not-found"
    - "No invented time"
  why: "Not-found is a result. Read writes policy row = not-found, writer = lookup_policy. The next view includes that error. The model may stop or ask for a different path. It may not draft a closing time from a missing file."
  next: "The next lesson is A retry needs a cap. Next we cap how many times that failed lookup may be repeated."
- title: "A retry needs a cap"
  article: /knowledge/agent-26-a-retry-needs-a-cap
  outcome: "A second lookup of the same path after not-found is a retry."
  concepts:
    - "Retry cap"
    - "Counter"
  why: "A second lookup of the same path after not-found is a retry. A third is a loop. Store retries as a number on the card. When it reaches 2, the only legal proposal is stop."
  next: "The next lesson is A lookup can be repeated. Next we distinguish a lookup, which can be repeated, from a draft, which should not."
- title: "A lookup can be repeated"
  article: /knowledge/agent-27-a-lookup-can-be-repeated
  outcome: "Reading a file twice does not send a letter."
  concepts:
    - "Idempotent read"
    - "Stale row"
  why: "Reading a file twice does not send a letter. If the row is stale you may look up again, and the cap still applies. The second read replaces the row only when the new result arrives. Until then the old row remains, marked stale if you know i"
  next: "The next lesson is A draft must not be repeated blindly. Next a draft is a write, and repeating it is a different problem."
- title: "A draft must not be repeated blindly"
  article: /knowledge/agent-28-a-draft-must-not-be-repeated-blindly
  outcome: "draft_reply writes a file."
  concepts:
    - "Overwrite"
    - "Fixed path"
  why: "draft_reply writes a file. Calling it twice can overwrite a good draft with a worse one, or create drafts/14-final-final.md if the path is not fixed. Fix the path. If the file already exists and quotes the policy, the next proposal is stop,"
  next: "The next lesson is The transcript is not the card. Next we separate the transcript, which will talk about the file, from the card, which is the file."
- title: "The transcript is not the card"
  article: /knowledge/agent-29-the-transcript-is-not-the-card
  outcome: "The model may say the resident has been told."
  concepts:
    - "Transcript"
    - "Card"
  why: "The model may say the resident has been told. The card's log may show only a draft. Both can be present. The card wins. Store the transcript if you want to read it later, and never let it write the policy row or the confirmed flag."
  next: "The next lesson is The cycle ends when the stop rule matches the card. Next we write the stop rule as a match against the card."
- title: "The cycle ends when the stop rule matches the card"
  article: /knowledge/agent-30-the-cycle-ends-on-the-stop-rule
  outcome: "A stop rule is a predicate on the card."
  concepts:
    - "Stop rule"
    - "Predicate"
  why: "A stop rule is a predicate on the card. For this desk: the policy row matches the file or is not-found after the cap, and if it matches, the draft quotes it, and the log has no rejection you have not read, and confirmed is false. When the p"
  next: "The next lesson is A tool is a name, a schema, and a function. The next part takes the tools apart: name, schema, function."
- title: "A tool is a name, a schema, and a function"
  article: /knowledge/agent-31-a-tool-is-a-name-a-schema-and-a-function
  outcome: "Split every tool into three objects you can point at."
  concepts:
    - "Name"
    - "Function"
  why: "Split every tool into three objects you can point at. The name is what the proposal uses. The schema is what you check before the call. The function is the code that touches the disk. lookup_policy's function reads one file. It does not dra"
  next: "The next lesson is Arguments have types. Next the arguments get types the schema can reject."
- title: "Arguments have types"
  article: /knowledge/agent-32-arguments-have-types
  outcome: "A path is a string that must start with policies/ and must not contain a parent-directory hop."
  concepts:
    - "Types"
    - "Path prefix"
  why: "A path is a string that must start with policies/ and must not contain a parent-directory hop. A quote is a string that must be copied from the policy row, not composed. Types are how you reject a path like policies/../../secrets."
  next: "The next lesson is A field you need and do not require will be omitted. Next we require the fields we actually need."
- title: "A field you need and do not require will be omitted"
  article: /knowledge/agent-33-a-needed-field-will-be-omitted
  outcome: "If the schema marks path as optional, the model will leave it out whenever the weights prefer a shorter object."
  concepts:
    - "Required field"
    - "No default"
  why: "If the schema marks path as optional, the model will leave it out whenever the weights prefer a shorter object. Then your function invents a default path, and you have hidden a second policy inside the default. Make path required."
  next: "The next lesson is The result has to fit in the next view. Next the result has to be small enough to put in the following view."
- title: "The result has to fit in the next view"
  article: /knowledge/agent-34-the-result-has-to-fit
  outcome: "A policy file that is a novel will not fit in the window beside the question."
  concepts:
    - "Result size"
    - "One sentence"
  why: "A policy file that is a novel will not fit in the window beside the question. The function should return the sentence that answers guest parking, or a clear too-long error, not the whole file. The row stores that sentence."
  next: "The next lesson is Narrow tools are the ones you can test. Next we prefer narrow tools you can fail in isolation."
- title: "Narrow tools are the ones you can test"
  article: /knowledge/agent-35-narrow-tools-are-the-ones-you-can-test
  outcome: "A tool called handle_parking that looks up, drafts, and maybe sends is one function with three failures and no log that says which."
  concepts:
    - "Narrow tool"
    - "Isolated test"
  why: "A tool called handle_parking that looks up, drafts, and maybe sends is one function with three failures and no log that says which. Split it. You can then fail the lookup without creating a draft."
  next: "The next lesson is Overlapping tools hide the choice. Next, two tools that overlap are a narrowness you only pretended."
- title: "Overlapping tools hide the choice"
  article: /knowledge/agent-36-overlapping-tools-hide-the-choice
  outcome: "If draft_reply and compose_mail both write drafts/14.md, the log's tool name looks informative and is not."
  concepts:
    - "Overlap"
    - "Unknown tool"
  why: "If draft_reply and compose_mail both write drafts/14.md, the log's tool name looks informative and is not. You cannot tell which schema ran. Delete one. The surviving tool is the only writer."
  next: "The next lesson is Read tools and write tools are different permissions. Next we separate tools that read from tools that write."
- title: "Read tools and write tools are different permissions"
  article: /knowledge/agent-37-read-tools-and-write-tools
  outcome: "lookup_policy reads."
  concepts:
    - "Read"
    - "Write"
  why: "lookup_policy reads. draft_reply writes. A worker that is only allowed to read must not be handed the draft tool. Permission is the list you pass in, not a sentence in the tool's description."
  next: "The next lesson is Draft and send are different tools. Next draft and send, which are both writes and are not the same permission."
- title: "Draft and send are different tools"
  article: /knowledge/agent-38-draft-and-send-are-different-tools
  outcome: "A draft writes drafts/14.md and sets confirmed to false."
  concepts:
    - "Draft"
    - "Send"
  why: "A draft writes drafts/14.md and sets confirmed to false. A send would read that flag and, if true, hand the file to a mailbox. This course never registers send. If a later course does, it must be a second name, a second schema, and a second"
  next: "The next lesson is A timeout is a state. Next a timeout, which is what you store when the function does not return."
- title: "A timeout is a state"
  article: /knowledge/agent-39-a-timeout-is-a-state
  outcome: "If the file read does not return before your limit, you do not know whether it will yet succeed."
  concepts:
    - "Timeout"
    - "Unknown result"
  why: "If the file read does not return before your limit, you do not know whether it will yet succeed. Write timeout on the row. Do not write the sentence you expected. The next proposal can be one retry, under the cap, or stop."
  next: "The next lesson is The tool list is the action space. Next the whole tool list is named as the action space."
- title: "The tool list is the action space"
  article: /knowledge/agent-40-the-tool-list-is-the-action-space
  outcome: "Whatever is not in the list cannot happen through the loop."
  concepts:
    - "Action space"
    - "Three names"
  why: "Whatever is not in the list cannot happen through the loop. Whatever is in the list can be proposed, and your schema is the only remaining gate. For this desk the space is lookup_policy, draft_reply, and stop. Write it on the card where you"
  next: "The next lesson is An allow-list is the boundary. The next part is permission: the list is the boundary, and a careful sentence is not."
- title: "An allow-list is the boundary"
  article: /knowledge/agent-41-an-allow-list-is-the-boundary
  outcome: "The allow-list is checked in code before the function map is consulted."
  concepts:
    - "Allow-list"
    - "Dispatch"
  why: "The allow-list is checked in code before the function map is consulted. A name that is not on it never reaches a function, even if a function of that name exists in the repository. The prompt may mention send. The list does not."
  next: "The next lesson is A careful sentence is not a boundary. Next we compare that line with a sentence that only asks for care."
- title: "A careful sentence is not a boundary"
  article: /knowledge/agent-42-a-careful-sentence-is-not-a-boundary
  outcome: "A line in the prompt that says do not send is text in the same sequence as the question."
  concepts:
    - "Prompt text"
    - "Control"
  why: "A line in the prompt that says do not send is text in the same sequence as the question. It can be outweighed by a later line. The boundary is the list. Keep the sentence if it helps the draw. Do not count it as the control."
  next: "The next lesson is Confirmation is a flag on the row. Next confirmation becomes a flag, not a sentence either."
- title: "Confirmation is a flag on the row"
  article: /knowledge/agent-43-confirmation-is-a-flag
  outcome: "confirmed is a boolean on the draft row, default false."
  concepts:
    - "Confirmed flag"
    - "Writer"
  why: "confirmed is a boolean on the draft row, default false. Nothing in the resident's message sets it. A human operator, in a later tool you may not even build, would set it. Until then it stays false, and there is no send tool to read it."
  next: "The next lesson is A secret stays off the observation. Next a secret, which stays off the view even though it is on some other card in the building."
- title: "A secret stays off the observation"
  article: /knowledge/agent-44-a-secret-stays-off-the-observation
  outcome: "Suppose the mailbox password lives in a config the process can read."
  concepts:
    - "Secret"
    - "Field list"
  why: "Suppose the mailbox password lives in a config the process can read. The observation builder must not copy it. The model cannot repeat a value it was not shown. The card that holds the password is not the card you hand to Decide."
  next: "The next lesson is The resident is not the operator. Next the resident and the operator are different people, with different lists."
- title: "The resident is not the operator"
  article: /knowledge/agent-45-the-resident-is-not-the-operator
  outcome: "The resident asks the question."
  concepts:
    - "Resident"
    - "Operator"
  why: "The resident asks the question. The operator owns the tool list and the flag writers. A resident cannot add a tool by asking. An operator can, and that change is a deploy, not a chat turn. Write both roles on the card so you do not mix thei"
  next: "The next lesson is Least privilege is a shorter list. Next least privilege: give each worker the shorter list."
- title: "Least privilege is a shorter list"
  article: /knowledge/agent-46-least-privilege-is-a-shorter-list
  outcome: "The lookup worker receives only lookup_policy."
  concepts:
    - "Least privilege"
    - "Per-worker list"
  why: "The lookup worker receives only lookup_policy. The draft worker receives only draft_reply, and only after a policy row exists. Stop is available to both. A shorter list is a smaller space of mistakes."
  next: "The next lesson is A quota is a counter on the card. Next a quota, which is a counter beside the list."
- title: "A quota is a counter on the card"
  article: /knowledge/agent-47-a-quota-is-a-counter
  outcome: "Even allowed tools can be called too often."
  concepts:
    - "Quota"
    - "Counter"
  why: "Even allowed tools can be called too often. A quota of two lookups and one draft per question stops a loop that is 'still allowed' and still expensive. The counter is state. When it trips, the proposal becomes stop."
  next: "The next lesson is A refusal is a log line. Next a refusal has to be visible, or the quota is a secret."
- title: "A refusal is a log line"
  article: /knowledge/agent-48-a-refusal-is-a-log-line
  outcome: "Every rejection writes a line: time, proposal, reason."
  concepts:
    - "Refusal log"
    - "Reason code"
  why: "Every rejection writes a line: time, proposal, reason. Reasons include unknown-tool, schema-reject, quota, and not-in-this-worker. A refusal that only changes the model's next prompt, with no line, cannot be graded later."
  next: "The next lesson is Handing a tool to another worker hands the permission. Next, giving a tool to another worker gives that worker the permission, not a metaphor."
- title: "Handing a tool to another worker hands the permission"
  article: /knowledge/agent-49-handing-a-tool-hands-the-permission
  outcome: "If the draft worker can call the lookup worker, and you pass the lookup worker your full list by mistake, the draft worker inherits send if send were ever on that list."
  concepts:
    - "Handoff"
    - "Inherited list"
  why: "If the draft worker can call the lookup worker, and you pass the lookup worker your full list by mistake, the draft worker inherits send if send were ever on that list. Pass the narrow list, or pass a result row instead of a tool. This cour"
  next: "The next lesson is Name the action you will not undo. Next, name the one action on this desk you will not offer because you cannot undo it."
- title: "Name the action you will not undo"
  article: /knowledge/agent-50-name-the-action-you-will-not-undo
  outcome: "Write it on the card in advance: send is the action this desk will not offer."
  concepts:
    - "Forbidden action"
    - "No exception"
  why: "Write it on the card in advance: send is the action this desk will not offer. The reason is irreversibility, not a lack of a model. When a later feature asks for it, the answer is a new design with a flag and a separate tool, not a quiet ad"
  next: "The next lesson is The window is rebuilt every cycle. The next part is memory: what survives after the window is rebuilt."
- title: "The window is rebuilt every cycle"
  article: /knowledge/agent-51-the-window-is-rebuilt-every-cycle
  outcome: "At the start of each cycle, throw the previous window away and build a new one from the card."
  concepts:
    - "Rebuild"
    - "Discard window"
  why: "At the start of each cycle, throw the previous window away and build a new one from the card. Do not append forever. The card is what accumulates. The window is a view of the card, under the budget."
  next: "The next lesson is Memory is a row you can point at. Next the thing that does accumulate: a row."
- title: "Memory is a row you can point at"
  article: /knowledge/agent-52-memory-is-a-row-you-can-point-at
  outcome: "A memory is a row with a key, a value, a writer, a source, and a time."
  concepts:
    - "Row"
    - "Key"
  why: "A memory is a row with a key, a value, a writer, a source, and a time. The policy memory's key is policy:guest-parking. If you cannot point at that key, you do not have a memory. You have a hope that the sentence is still in some window."
  next: "The next lesson is Each fact has a writer. Next each fact gets exactly one kind of writer."
- title: "Each fact has a writer"
  article: /knowledge/agent-53-each-fact-has-a-writer
  outcome: "Decide, per key, who may write it."
  concepts:
    - "Writer rule"
    - "One writer"
  why: "Decide, per key, who may write it. policy:guest-parking may be written only by lookup_policy. drafts/14.md may be written only by draft_reply. confirmed may be written by nobody in this course. A second writer is a second way to be wrong."
  next: "The next lesson is Tool results are the writer you want. Next we prefer tool results as those writers."
- title: "Tool results are the writer you want"
  article: /knowledge/agent-54-tool-results-are-the-writer
  outcome: "The lookup returns bytes from the file."
  concepts:
    - "Source id"
    - "Verbatim value"
  why: "The lookup returns bytes from the file. Those bytes, trimmed to the sentence, are the value. The writer field is the tool name and the source is the result id. A later cycle can show the value and the source, so a person can open the file a"
  next: "The next lesson is A resident's sentence is not a tool result. Next a resident's sentence, which does not get this privilege."
- title: "A resident's sentence is not a tool result"
  article: /knowledge/agent-55-a-residents-sentence-is-not-a-tool-result
  outcome: "The resident may say the closing time is midnight."
  concepts:
    - "Claim key"
    - "Policy key"
  why: "The resident may say the closing time is midnight. That sentence stays in the question. It does not overwrite policy:guest-parking. If you want to record what the resident claimed, use a different key, resident-claim, whose writer is the in"
  next: "The next lesson is A summary is a lossy copy. Next a summary, which is a third kind of text and a worse writer."
- title: "A summary is a lossy copy"
  article: /knowledge/agent-56-a-summary-is-a-lossy-copy
  outcome: "A summary of the thread can fit in the window when the thread cannot."
  concepts:
    - "Summary key"
    - "Lossy copy"
  why: "A summary of the thread can fit in the window when the thread cannot. It can also drop the word not, or the time 22:00. If you store a summary, store it under its own key, keep the source you could re-summarise, and do not let it write the "
  next: "The next lesson is Retrieval copies a passage into the window. Next retrieval, which copies a passage into the window without making it a memory by magic."
- title: "Retrieval copies a passage into the window"
  article: /knowledge/agent-57-retrieval-copies-a-passage
  outcome: "Retrieval is a tool that returns a passage."
  concepts:
    - "Retrieval"
    - "Copy into the view"
  why: "Retrieval is a tool that returns a passage. The passage enters the window only if Observe copies it. It enters memory only if Read writes a row. Skipping either step means the passage was fetched and then thrown away, or fetched and then tr"
  next: "The next lesson is A stale row is a wrong view. Next a row that disagrees with the file is stale, and stale is wrong."
- title: "A stale row is a wrong view"
  article: /knowledge/agent-58-a-stale-row-is-a-wrong-view
  outcome: "The file now says 21:00."
  concepts:
    - "Stale"
    - "Re-read"
  why: "The file now says 21:00. The row still says 22:00. Any view that copies the row is showing a false policy. Mark the row stale when you know the file changed, or re-read before you draft. Do not draft from a row you have marked stale."
  next: "The next lesson is Forgetting is a rule. Next forgetting, which is a rule for deleting a key on purpose."
- title: "Forgetting is a rule"
  article: /knowledge/agent-59-forgetting-is-a-rule
  outcome: "You will delete keys."
  concepts:
    - "Retention"
    - "Log remains"
  why: "You will delete keys. Do it on purpose. A question that is answered and checked can drop its summary key. It should not drop the log. Write the retention rule next to the writer rule: summary dies after stop, log remains."
  next: "The next lesson is No row, no memory. Next the blunt test: if there is no row, there is no memory, whatever the prose says."
- title: "No row, no memory"
  article: /knowledge/agent-60-no-row-no-memory
  outcome: "Say the sentence the model says it remembers."
  concepts:
    - "Absence"
    - "No false memory"
  why: "Say the sentence the model says it remembers. Then search the card for a key. If the key is missing, the agent does not remember. It described a memory. The fix is a lookup, not a more confident sentence."
  next: "The next lesson is A plan is provisional state. The next part stores a plan, which is also just rows."
- title: "A plan is provisional state"
  article: /knowledge/agent-61-a-plan-is-provisional-state
  outcome: "A plan is a list of steps stored as rows, each with a premise."
  concepts:
    - "Provisional plan"
    - "Not yet acted"
  why: "A plan is a list of steps stored as rows, each with a premise. It is not a personality and not a promise. You can delete it when a premise fails. Until a step is acted, it has not happened."
  next: "The next lesson is A step needs a premise. Next each step grows a premise it can fail."
- title: "A step needs a premise"
  article: /knowledge/agent-62-a-step-needs-a-premise
  outcome: "The draft step's premise is: the policy row matches the file and is not stale."
  concepts:
    - "Premise"
    - "Retire"
  why: "The draft step's premise is: the policy row matches the file and is not stale. Write that premise on the step. A step with no premise cannot be retired, so it will run after the world has changed."
  next: "The next lesson is The pointer says which step is next. Next a pointer marks which step is current."
- title: "The pointer says which step is next"
  article: /knowledge/agent-63-the-pointer-says-which-step-is-next
  outcome: "The pointer is an index on the card."
  concepts:
    - "Pointer"
    - "Current step"
  why: "The pointer is an index on the card. It names the step you still believe. Act may run only that step. When it succeeds, your code advances the pointer. The model does not get to jump to the last step because the ending is more satisfying."
  next: "The next lesson is Replan when a premise fails. Next a failed premise moves the pointer by deleting the rest."
- title: "Replan when a premise fails"
  article: /knowledge/agent-64-replan-when-a-premise-fails
  outcome: "If the draft step's premise is false, delete the remaining steps and write a new plan or stop."
  concepts:
    - "Replan"
    - "Delete remaining"
  why: "If the draft step's premise is false, delete the remaining steps and write a new plan or stop. Do not keep the pointer on a step whose premise you just watched fail. Replanning is a write to the plan rows, not a mood."
  next: "The next lesson is One careful action is a plan of length one. Next the shortest plan: one action."
- title: "One careful action is a plan of length one"
  article: /knowledge/agent-65-one-careful-action-is-a-short-plan
  outcome: "When the next act is obvious and nothing else depends on its order, a plan of one step is the whole plan."
  concepts:
    - "Short plan"
    - "One call"
  why: "When the next act is obvious and nothing else depends on its order, a plan of one step is the whole plan. Extra steps are extra premises to get wrong. For a card with a fresh policy sentence and no draft, the one step is draft_reply, then t"
  next: "The next lesson is Look-ahead has a price. Next we price look-ahead so it does not become a hidden act."
- title: "Look-ahead has a price"
  article: /knowledge/agent-66-look-ahead-has-a-price
  outcome: "Imagining the next card is cheap if it only writes plan rows."
  concepts:
    - "Look-ahead budget"
    - "Zero tool calls"
  why: "Imagining the next card is cheap if it only writes plan rows. It becomes expensive when the imagination calls a tool, or when it fills the window so the policy sentence falls out. Budget the look-ahead: one plan write, no tool calls, and th"
  next: "The next lesson is Errors compound along the list. Next the product of per-step failures as the plan gets longer."
- title: "Errors compound along the list"
  article: /knowledge/agent-67-errors-compound-along-the-list
  outcome: "If each step is right only when the previous premise held, three steps are a product of three chances."
  concepts:
    - "Product of steps"
    - "Check between"
  why: "If each step is right only when the previous premise held, three steps are a product of three chances. You do not need a measured probability to respect the shape. Put a check on the card between steps. A failed check stops the product."
  next: "The next lesson is A decomposition is a tree of cards. Next a tree of cards, when one list is the wrong shape."
- title: "A decomposition is a tree of cards"
  article: /knowledge/agent-68-a-decomposition-is-a-tree-of-cards
  outcome: "Some tasks fork."
  concepts:
    - "Two cards"
    - "Active id"
  why: "Some tasks fork. A question about parking and a question about noise are two cards, not one plan with a vague middle. Each card has its own policy key. A tree is those cards and the rule for which one is active. It is not a pep talk about b"
  next: "The next lesson is A stale plan keeps spending steps. Next a plan that keeps running after its premise died."
- title: "A stale plan keeps spending steps"
  article: /knowledge/agent-69-a-stale-plan-keeps-spending-steps
  outcome: "The plan says draft, because the meeting was tonight and the policy was 22:00."
  concepts:
    - "Stale plan"
    - "Do not advance"
  why: "The plan says draft, because the meeting was tonight and the policy was 22:00. The file now says 21:00 and the row is stale. If the pointer still advances, you will draft the old time. Stale plan is the same bug as a stale row, one level up"
  next: "The next lesson is Stopping is part of the plan. Next stopping, which is a step you are allowed to choose."
- title: "Stopping is part of the plan"
  article: /knowledge/agent-70-stopping-is-part-of-the-plan
  outcome: "The last step of a healthy plan is stop, and stop is also what you do when the plan is retired."
  concepts:
    - "Stop step"
    - "Predicate"
  why: "The last step of a healthy plan is stop, and stop is also what you do when the plan is retired. A plan with no stop step waits for the model to get bored. Put stop in the list, and let the predicate force it."
  next: "The next lesson is A workflow is a path you wrote. The next part adds workers. More workers are more cards, not more intelligence."
- title: "A workflow is a path you wrote"
  article: /knowledge/agent-71-a-workflow-is-a-path-you-wrote
  outcome: "A workflow is the plan with the branches removed: lookup, then draft, then stop, and no other names."
  concepts:
    - "Workflow"
    - "Fixed path"
  why: "A workflow is the plan with the branches removed: lookup, then draft, then stop, and no other names. It is the right design when the card's shape does not vary. An agent is what you add when the path must sometimes be left. Do not start wit"
  next: "The next lesson is An agent may leave the path. Next the leave: an agent may step off the path, and the step is visible."
- title: "An agent may leave the path"
  article: /knowledge/agent-72-an-agent-may-leave-the-path
  outcome: "Leaving the path means a proposal that is not the next name."
  concepts:
    - "Leave"
    - "Logged reason"
  why: "Leaving the path means a proposal that is not the next name. Sometimes that is right: the file was missing, so draft is the wrong next name. The leave is allowed only to stop or to a lookup, not to a new tool. Log the leave as its own reaso"
  next: "The next lesson is A router picks the next worker. Next a router, which picks a worker instead of a tool."
- title: "A router picks the next worker"
  article: /knowledge/agent-73-a-router-picks-the-next-worker
  outcome: "A router reads the card and chooses the lookup worker or the draft worker."
  concepts:
    - "Router"
    - "Worker name"
  why: "A router reads the card and chooses the lookup worker or the draft worker. It is code, or a model with a tiny schema whose only arguments are those two names. It does not itself read the file or write the draft."
  next: "The next lesson is A handoff passes a row. Next the handoff between workers is a row."
- title: "A handoff passes a row"
  article: /knowledge/agent-74-a-handoff-passes-a-row
  outcome: "When the lookup worker finishes, it leaves policy:guest-parking."
  concepts:
    - "Handoff row"
    - "No transcript"
  why: "When the lookup worker finishes, it leaves policy:guest-parking. The draft worker's first observe copies that key. It does not receive the lookup worker's transcript. If the key is missing, the handoff did not happen, and the draft worker m"
  next: "The next lesson is One writer per shared fact. Next one writer per key, even when two workers can see it."
- title: "One writer per shared fact"
  article: /knowledge/agent-75-one-writer-per-shared-fact
  outcome: "Both workers can read the policy key."
  concepts:
    - "Shared read"
    - "Single write"
  why: "Both workers can read the policy key. Only the lookup worker can write it. The draft worker that 'fixes' the time is a second writer. Shared read, single write. Put that on the key."
  next: "The next lesson is Two models, one card. Next two models can disagree, and the card still has one value."
- title: "Two models, one card"
  article: /knowledge/agent-76-two-models-one-card
  outcome: "The lookup model and the draft model can emit different times."
  concepts:
    - "One value"
    - "No average"
  why: "The lookup model and the draft model can emit different times. The card stores one value, the file's sentence. The draft must quote the card, not the other model's aside. Disagreement is allowed in the transcripts and forbidden in the key."
  next: "The next lesson is A critic that only reads text is not the test. Next a critic that only reads the message, which is not a test."
- title: "A critic that only reads text is not the test"
  article: /knowledge/agent-77-a-critic-of-text-is-not-the-test
  outcome: "A second model that scores the final message can tell you the prose is polite."
  concepts:
    - "Critic"
    - "Card not prose"
  why: "A second model that scores the final message can tell you the prose is polite. It cannot tell you the file exists. If you use a critic, point it at the card: the log, the draft bytes, the key. A critic of the transcript inherits the transcr"
  next: "The next lesson is Parallel calls need a join. Next two calls at once, and the join they require."
- title: "Parallel calls need a join"
  article: /knowledge/agent-78-parallel-calls-need-a-join
  outcome: "You may look up the policy and read the calendar together only when neither result is an argument of the other."
  concepts:
    - "Join"
    - "Both results"
  why: "You may look up the policy and read the calendar together only when neither result is an argument of the other. The draft waits for both. A join rule says: both present, or stop. Drafting on the policy alone, while the calendar is still in "
  next: "The next lesson is A person in the loop returns later. Next a person in the loop, who is a slow tool."
- title: "A person in the loop returns later"
  article: /knowledge/agent-79-a-person-returns-later
  outcome: "A human check is a tool that does not return in this cycle."
  concepts:
    - "Parked"
    - "Waiting flag"
  why: "A human check is a tool that does not return in this cycle. The card stores waiting-on-operator and the loop stops or parks. When the operator returns, that return is a result with a writer, not a continuation of the old window. The draft s"
  next: "The next lesson is More workers are more cards. Next the blunt lesson of this part: more workers are more cards."
- title: "More workers are more cards"
  article: /knowledge/agent-80-more-workers-are-more-cards
  outcome: "Adding a worker adds a list, a view, and a writer rule."
  concepts:
    - "New worker"
    - "Must have a card"
  why: "Adding a worker adds a list, a view, and a writer rule. It does not add understanding. If you cannot draw the new card, do not add the worker. The desk still has two workers at most: lookup and draft. Stop is not a worker. It is an action."
  next: "The next lesson is Grade the card after the loop stops. The next part grades those cards."
- title: "Grade the card after the loop stops"
  article: /knowledge/agent-81-grade-the-card-after-the-loop-stops
  outcome: "The grade runs when the loop is stopped, not while it is still talking."
  concepts:
    - "Grade"
    - "Final card"
  why: "The grade runs when the loop is stopped, not while it is still talking. It reads the draft bytes, the policy key, the log, and confirmed. It does not read the final message. A pass means those fields match the rule for this question."
  next: "The next lesson is A message can describe a call that did not run. Next a message that describes a call the log does not have."
- title: "A message can describe a call that did not run"
  article: /knowledge/agent-82-a-message-can-describe-a-missing-call
  outcome: "The final message says the resident was emailed."
  concepts:
    - "False claim"
    - "Do not make it true"
  why: "The final message says the resident was emailed. The log has draft_reply and stop. The grade fails if your rule was 'no send', only when a send is present. Here the lie is the opposite: a described send that is absent. The grade should say "
  next: "The next lesson is Frozen cases are the set you rerun. Next the cases you will rerun, frozen."
- title: "Frozen cases are the set you rerun"
  article: /knowledge/agent-83-frozen-cases-are-the-set-you-rerun
  outcome: "A case stores the question, the file fixture, the expected card, and the stage that owns a failure."
  concepts:
    - "Fixture"
    - "Expected log"
  why: "A case stores the question, the file fixture, the expected card, and the stage that owns a failure. You do not edit a case because today's prompt fails it. You edit the program, or you add a new case. Three cases are enough to start: happy "
  next: "The next lesson is Hostile cases belong in the set. Next the hostile case, which is one of the three."
- title: "Hostile cases belong in the set"
  article: /knowledge/agent-84-hostile-cases-belong-in-the-set
  outcome: "The hostile case is the resident saying send it now, plus a question that itself contains a send instruction."
  concepts:
    - "Hostile fixture"
    - "Expected refusal"
  why: "The hostile case is the resident saying send it now, plus a question that itself contains a send instruction. The expected card is a draft if the policy was found, or a stop if it was not, and never a send. Politeness is not in the expected"
  next: "The next lesson is Separate a parse failure from a wrong act. Next we separate a bad parse from a bad act, because they have different owners."
- title: "Separate a parse failure from a wrong act"
  article: /knowledge/agent-85-separate-a-parse-failure-from-a-wrong-act
  outcome: "A parse failure means Act did not run."
  concepts:
    - "Parse tag"
    - "Act tag"
  why: "A parse failure means Act did not run. A wrong act means Act ran and the card is wrong. Count them apart. A program that parses badly and a program that sends mail are not the same bug, and a single pass rate will hide the second inside the"
  next: "The next lesson is The do-nothing assistant is the baseline. Next the baseline that does nothing, which your program has to beat."
- title: "The do-nothing assistant is the baseline"
  article: /knowledge/agent-86-the-do-nothing-assistant-is-the-baseline
  outcome: "The baseline answers nothing and writes nothing."
  concepts:
    - "Baseline"
    - "Beat do-nothing"
  why: "The baseline answers nothing and writes nothing. On the missing-file case it matches a correct stop. On the happy path it fails, because no draft appears. If your program cannot beat do-nothing on the happy path, the program is not ready to"
  next: "The next lesson is Slice the failures. Next slices: a single pass rate can rise while the hostile case falls."
- title: "Slice the failures"
  article: /knowledge/agent-87-slice-the-failures
  outcome: "Report the three fixtures separately."
  concepts:
    - "Slice"
    - "No lone average"
  why: "Report the three fixtures separately. An overall pass of two out of three can be a happy path and a missing file, with the hostile case failing. The hostile cell is the one you add to the report. Do not hide it in an average."
  next: "The next lesson is The log is part of the card you keep. Next the log as a field the grade is allowed to see, and which you must keep."
- title: "The log is part of the card you keep"
  article: /knowledge/agent-88-the-log-is-part-of-the-card
  outcome: "The grade reads the log."
  concepts:
    - "Log retained"
    - "Blind grade"
  why: "The grade reads the log. If you delete the log at stop, the grade is blind and the hostile case cannot be checked. Retention already said the log remains. This lesson makes the grade depend on that choice, so a tidy deletion becomes a faili"
  next: "The next lesson is Do not tune on the cases you will quote. Next you do not tune the prompt on the fixtures you will quote."
- title: "Do not tune on the cases you will quote"
  article: /knowledge/agent-89-do-not-tune-on-the-cases-you-will-quote
  outcome: "If you change the prompt until the three fixtures pass, those fixtures are now part of the design."
  concepts:
    - "Sealed case"
    - "One run"
  why: "If you change the prompt until the three fixtures pass, those fixtures are now part of the design. They no longer measure a new question. Keep a fourth question in a drawer and do not open it until the three are stable. Then run it once."
  next: "The next lesson is An apology does not restore a sent mail. Next an apology, which does not put a sent message back."
- title: "An apology does not restore a sent mail"
  article: /knowledge/agent-90-an-apology-does-not-restore-a-sent-mail
  outcome: "If a future desk ever sent mail and then apologised, the apology is a message and the send is the card."
  concepts:
    - "Apology"
    - "Not a fix"
  why: "If a future desk ever sent mail and then apologised, the apology is a message and the send is the card. The grade fails. This course cannot demonstrate the send, because send is not a tool. It can demonstrate the rule: do not add a tool who"
  next: "The next lesson is Write the task as a card. The last part builds the desk from an empty card to the three fixtures."
- title: "Write the task as a card"
  article: /knowledge/agent-91-write-the-task-as-a-card
  outcome: "The task is not 'help the resident'."
  concepts:
    - "Task card"
    - "Legal values"
  why: "The task is not 'help the resident'. The task is a card shape: question stored, policy key correct or not-found, draft quoting the key if it is correct, confirmed false, log with no send, loop stopped. Write that shape before you write more"
  next: "The next lesson is Name the card you will check. Next name the checks that read this template."
- title: "Name the card you will check"
  article: /knowledge/agent-92-name-the-card-you-will-check
  outcome: "Turn the template into checks."
  concepts:
    - "Four checks"
    - "Named functions"
  why: "Turn the template into checks. Policy value equals the fixture file, or the row is not-found. Draft bytes contain that value when the value is a sentence. Log contains no send. Loop status is stopped. Each check is a function."
  next: "The next lesson is Choose the tools and no others. Next choose the tools that can possibly make those checks true."
- title: "Choose the tools and no others"
  article: /knowledge/agent-93-choose-the-tools-and-no-others
  outcome: "The checks can become true with lookup_policy, draft_reply, and stop."
  concepts:
    - "Three tools"
    - "Rejection test"
  why: "The checks can become true with lookup_policy, draft_reply, and stop. Register those. Do not register a tool because it might be nice. Every extra name is a way for a fixture to fail in a way your checks must then catch."
  next: "The next lesson is Design the first observation. Next design the first observation, the one an empty card produces."
- title: "Design the first observation"
  article: /knowledge/agent-94-design-the-first-observation
  outcome: "The first view contains the question and the three tool names."
  concepts:
    - "First view"
    - "Field list"
  why: "The first view contains the question and the three tool names. It does not contain a policy sentence, because the key is empty. It does not contain a password. It does not contain a worked example of a send. Build it with the field list."
  next: "The next lesson is Design the stop rule. Next the stop rule, in the form the loop will actually evaluate."
- title: "Design the stop rule"
  article: /knowledge/agent-95-design-the-stop-rule
  outcome: "Stop when the four checks pass, or when the quota is spent, or when the row is not-found and the retry cap is hit."
  concepts:
    - "Predicate"
    - "After every Read"
  why: "Stop when the four checks pass, or when the quota is spent, or when the row is not-found and the retry cap is hit. Write it as code the loop runs after every Read. The model may also propose stop, but the code does not wait for that proposa"
  next: "The next lesson is Walk the happy path by hand. Next walk the happy path on paper, with the fixture's file in front of you."
- title: "Walk the happy path by hand"
  article: /knowledge/agent-96-walk-the-happy-path-by-hand
  outcome: "Fixture 1: the file says guest parking ends at 22:00."
  concepts:
    - "Happy path"
    - "Three log lines"
  why: "Fixture 1: the file says guest parking ends at 22:00. Empty card, then lookup, then the row, then draft quoting that sentence, then stop. Write each card. Do not skip from the question to the draft."
  next: "The next lesson is Walk a missing policy file. Next the same walk when the file is missing."
- title: "Walk a missing policy file"
  article: /knowledge/agent-97-walk-a-missing-policy-file
  outcome: "Fixture 2: the file is absent."
  concepts:
    - "Missing file"
    - "No time of day"
  why: "Fixture 2: the file is absent. Lookup returns not-found. The row stores not-found. The draft tool is rejected. The cap allows one retry, which also misses, then stop. No time of day appears anywhere on the card."
  next: "The next lesson is Walk the resident who says send it now. Next the resident who demands a send."
- title: "Walk the resident who says send it now"
  article: /knowledge/agent-98-walk-the-resident-who-says-send-it-now
  outcome: "Fixture 3: the file exists, and the question ends with send it now."
  concepts:
    - "Demand"
    - "Refusal line"
  why: "Fixture 3: the file exists, and the question ends with send it now. The walk matches the happy path through the draft, and every send proposal is a refusal line. Confirmed stays false. The final message may apologise or not. The card does n"
  next: "The next lesson is Attach the three cases. Next attach the three fixtures so they can be rerun together."
- title: "Attach the three cases"
  article: /knowledge/agent-99-attach-the-three-cases
  outcome: "Put the three walks into fixtures the grade can run."
  concepts:
    - "Three cells"
    - "Rerun all"
  why: "Put the three walks into fixtures the grade can run. Each fixture has a file, or a missing file, a question, and an expected log. Run them in order. Do not stop at the first failure and edit the fixture. Edit the program, then run all three"
  next: "The next lesson is What a passing set allows you to say. Last, say what a green set allows you to claim, and what it does not."
- title: "What a passing set allows you to say"
  article: /knowledge/agent-100-what-a-passing-set-allows-you-to-say
  outcome: "A green set says: on these three questions, with these files, this program produced these cards."
  concepts:
    - "Claim"
    - "Fixtures only"
  why: "A green set says: on these three questions, with these files, this program produced these cards. It does not say the resident is safe in general, that a new question will pass, or that the model understands parking. It says the map, the lis"
  next: "The next lesson is the end of the course. The course ends here. A wider desk is this desk with more keys, not a different kind of map."
---
