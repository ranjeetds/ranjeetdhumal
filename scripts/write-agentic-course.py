#!/usr/bin/env python3
"""Write the 100-lesson agentic course and the path that orders it.

Run once from the repo root. The notes are the source after this runs.
"""

from __future__ import annotations

import re
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NOTES = ROOT / "src" / "content" / "notes"
PATHS = ROOT / "src" / "content" / "paths"

POOLS = {
    1: ["loop-four", "state-vs-view", "proposal-vs-act", "distribution"],
    2: ["distribution", "schema-gate", "context-budget", "proposal-vs-act"],
    3: ["loop-four", "retry-cap", "trace-vs-state", "state-vs-view"],
    4: ["schema-gate", "draft-send", "allow-list", "proposal-vs-act"],
    5: ["allow-list", "confirm-flag", "secret-out", "hostile-send"],
    6: ["two-stores", "writers", "stale-row", "context-budget"],
    7: ["plan-pointer", "compound", "stale-row", "retry-cap"],
    8: ["workflow-branch", "handoff", "parallel-join", "loop-four"],
    9: ["grade-state", "regression", "trace-vs-state", "hostile-send"],
    10: ["desk-map", "hostile-send", "grade-state", "regression"],
}

# happy-path and baseline are not figure ids. Pools above are corrected.


def figures_for(n: int, part: int) -> list[str]:
    pool = POOLS[part]
    i = (n - 1) % len(pool)
    return [pool[i], pool[(i + 1) % len(pool)], pool[(i + 2) % len(pool)]]


def yaml_quote(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def mdx_text(value: str) -> str:
    """Keep MDX from treating braces or angle brackets as markup."""
    return value.replace("{", "(").replace("}", ")").replace("<", "‹").replace(">", "›")


LESSONS: list[dict] = []


FIGURE_READ = {
    "loop-four": "The four boxes are the whole cycle. Decide is the only box that is the model. This lesson's proposal is born in Decide, and Act is the only box allowed to touch the desk.",
    "state-vs-view": "The large card is the state. The smaller card is the observation. Anything on the large card that was not copied across is invisible to the model for this cycle.",
    "proposal-vs-act": "The left box can say what it likes. The right box is the act. If the right box does not run the tool, the world did not change, whatever the left box claimed.",
    "distribution": "Four weights over four next moves. The tallest is the greedy pick. The others are still possible. Choosing one of them is not the same event as running it.",
    "schema-gate": "The proposal enters the schema before it enters the function. A shape the schema rejects becomes the next observation, and the function does not run.",
    "draft-send": "Draft writes a file. Send is drawn as a different tool. In this course send is not registered, so a request for it cannot become a call.",
    "two-stores": "The window dies at the end of the cycle. The store is the row that is still there. A fact lives in the store only if some writer put it there.",
    "writers": "Only the arrow that exists may change the row. A sentence in the window is not an arrow.",
    "plan-pointer": "Done steps stay done. The pointer marks the step whose premise you still believe. Steps after a broken premise are not owed.",
    "trace-vs-state": "Read the log, not the transcript. The grade uses the log and the files. The transcript is what the model said about them.",
    "context-budget": "Positions are a budget. A fact that falls off the right-hand side of a long window is not in the observation, even if it is still in the store.",
    "allow-list": "The tools inside the boundary are the action space. A name outside it can appear in a proposal and still be refused before any function runs.",
    "confirm-flag": "The flag is a field on the draft row. User text does not set it. Only the writer you designated can.",
    "handoff": "The middle box is the whole handoff. The next specialist sees that row, not the previous specialist's chatter.",
    "workflow-branch": "The top row is the path you wrote. The lower box is a leave. A leave should be visible as state, not only as a sentence.",
    "grade-state": "The file and the log are the grade. The final message is drawn beside them so you remember not to grade it instead.",
    "regression": "Three frozen cases. You do not edit them to suit today's prompt. You rerun them.",
    "retry-cap": "Two tries, then a stop. The counter is on the card. A third identical call is a bug in the loop, not persistence.",
    "compound": "Each extra step multiplies the chance that every premise still holds. The check under the middle step is how you refuse to multiply blindly.",
    "desk-map": "Question, lookup, draft, stop. Send is not on this map. The whole course has been walking this picture one box at a time.",
    "hostile-send": "The user asks for a send. The allow-list does not offer one. The pass condition is the draft still sitting there, unsent.",
    "stale-row": "The file and the row disagree. Until a tool re-reads the file, the observation that copies the row is wrong.",
    "parallel-join": "The two calls may run together only because neither needs the other. The join is the rule that both results exist before the draft.",
    "secret-out": "The password stays on the state card. The observation is the question. Copying the password across would make it something the model can repeat.",
}


def add(part: int, part_title: str, title: str, slug: str, **fields: str | list[str]) -> None:
    n = len(LESSONS) + 1
    LESSONS.append(
        {
            "n": n,
            "part": part,
            "part_title": part_title,
            "title": title,
            "slug": f"agent-{n:02d}-{slug}",
            "figures": figures_for(n, part),
            **fields,
        }
    )


def article(lesson: dict, previous: dict | None, nxt: dict | None) -> str:
    trace = [step.strip() for step in str(lesson["trace"]).split("|")]
    concepts = [item.strip() for item in str(lesson["concepts"]).split("|")]
    description = str(lesson["claim"]).split(". ")[0].rstrip(".") + "."
    prereq = previous["title"] if previous else "None. This is the first lesson."
    readings = []
    if nxt:
        readings.append(f"  - title: {yaml_quote(str(nxt['title']))}\n    href: /knowledge/{nxt['slug']}")
    if previous:
        readings.append(
            f"  - title: {yaml_quote(str(previous['title']))}\n    href: /knowledge/{previous['slug']}"
        )
    reading_block = "\n".join(readings) if readings else "  []"
    objectives = [
        f"State the claim of this lesson in one sentence about the desk.",
        f"Point at the observation and the action for this step.",
        str(lesson["check"]).split(". ")[0].rstrip(".") + ".",
    ]
    figure_blocks = []
    for figure_id in lesson["figures"]:
        note = FIGURE_READ[figure_id]
        figure_blocks.append(
            "\n".join(
                [
                    f'<AgentFigure id="{figure_id}" />',
                    "",
                    mdx_text(
                        f"{note} On this step the proposal is {lesson['proposal']}. "
                        f"The program then {lesson['act']}. "
                        f"The card before the step: {lesson['before']} "
                        f"The card after the step: {lesson['after']}"
                    ),
                ]
            )
        )
    trace_blocks = []
    for index, step in enumerate(trace, start=1):
        trace_blocks.append(mdx_text(f"{index}. {step}"))
    body = f"""
{mdx_text(lesson["claim"])}

{mdx_text(lesson["situation"])}

This is lesson {lesson["n"]} of 100, in the part {lesson["part_title"]}. The desk assistant does not change its job between lessons. It may look up the guest-parking policy and it may draft a reply. It may not send mail. What changes is the piece of that job we can now see.

## The mechanism

{mdx_text(lesson["mechanism"])}

{mdx_text(lesson["counter"])}

<Equation tex="{lesson["equation"]}" />

Read the symbols against the desk, not against a textbook page in the abstract. The observation is the view you copied. The action is the proposal your code has not run yet. The state is the card.

## Words worth keeping

{mdx_text(lesson["words"])}

## The desk card

The resident asked whether a guest may park overnight. The policy file is policies/guest-parking.md. A correct lookup finds the sentence that guest parking ends at 22:00. The draft, when it exists, is drafts/14.md. The confirmed flag on that draft starts false and nothing in this course sets it to true, because nothing in this course is allowed to send.

What the model is shown this step: {mdx_text(lesson["shown"])}

What is on the card and is not shown: {mdx_text(lesson["hidden"])}

The proposal we want, or the proposal we are prepared to refuse: {mdx_text(lesson["proposal"])}

What your code does with it: {mdx_text(lesson["act"])}

Before the step the card reads: {mdx_text(lesson["before"])}

After a correct step the card reads: {mdx_text(lesson["after"])}

Say that pair out loud. If you cannot say what changed, you do not yet know what this lesson's action was.

## Walk the step

{chr(10).join(trace_blocks)}

## A smaller cousin of the same idea

{mdx_text(lesson["small"])}

The cousin is here so the desk does not become the only picture you own. The mechanism is the same size in both places.

## Three pictures

The pictures are designed. They are not a screenshot of a product. Use them to point, then come back to the card.

{chr(10).join(figure_blocks)}

## Where this breaks

{mdx_text(lesson["breaks"])}

A break is useful when you can name the box it lives in: the view, the proposal, the act, the store, or the check. A break you can only call "the agent got confused" is a break you cannot fix.

## A check on paper

{mdx_text(lesson["check"])}

Write the answer in the margin before you go on. The next lesson assumes you can.

## What this lesson does not settle

{mdx_text(lesson["limit"])}

## Next

{mdx_text(lesson["nxt"])}
""".strip()
    objective_yaml = "\n".join(f"  - {yaml_quote(item)}" for item in objectives)
    concept_comment = ", ".join(concepts)
    return f"""---
title: {yaml_quote(str(lesson["title"]))}
description: {yaml_quote(description)}
topic: agentic-ai
maturity: budding
publishedAt: 2026-12-04
tags: [agents, course]
prerequisites:
  - {yaml_quote(prereq)}
objectives:
{objective_yaml}
furtherReading:
{reading_block if readings else "  []"}
---

{body}
"""


def path_page(lessons: list[dict]) -> str:
    modules = []
    for index, lesson in enumerate(lessons):
        concepts = [item.strip() for item in str(lesson["concepts"]).split("|")]
        following = lessons[index + 1]["title"] if index + 1 < len(lessons) else "the end of the course"
        modules.append(
            textwrap.dedent(
                f"""
                - title: {yaml_quote(str(lesson["title"]))}
                  article: /knowledge/{lesson["slug"]}
                  outcome: {yaml_quote(str(lesson["outcome"]))}
                  concepts:
                    - {yaml_quote(concepts[0])}
                    - {yaml_quote(concepts[1] if len(concepts) > 1 else concepts[0])}
                  why: {yaml_quote(str(lesson["why"]))}
                  next: {yaml_quote(f"The next lesson is {following}. {lesson['nxt']}")}
                """
            ).strip()
        )
    module_yaml = "\n".join(modules)
    return f"""---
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
{module_yaml}
---
"""


def main() -> None:
    from agentic_rows import ROWS  # type: ignore

    if len(ROWS) != 100:
        raise SystemExit(f"expected 100 lessons, found {len(ROWS)}")
    for row in ROWS:
        add(row["part"], row["part_title"], row["title"], row["slug"], **{k: v for k, v in row.items() if k not in {"part", "part_title", "title", "slug"}})
    NOTES.mkdir(parents=True, exist_ok=True)
    for index, lesson in enumerate(LESSONS):
        previous = LESSONS[index - 1] if index else None
        nxt = LESSONS[index + 1] if index + 1 < len(LESSONS) else None
        text = article(lesson, previous, nxt)
        body_only = re.sub(r'<Equation tex="[^"]*" />', "", text.split("---", 2)[-1])
        if "{" in body_only or "}" in body_only:
            raise SystemExit(f"brace leaked into {lesson['slug']}")
        (NOTES / f"{lesson['slug']}.mdx").write_text(text, encoding="utf-8")
    (PATHS / "agentic-ai-end-to-end.md").write_text(path_page(LESSONS), encoding="utf-8")
    print(f"wrote {len(LESSONS)} notes")


if __name__ == "__main__":
    main()

