"""Lesson rows for the agentic course. Imported by write-agentic-course.py."""

from __future__ import annotations


def R(
    part: int,
    part_title: str,
    title: str,
    slug: str,
    claim: str,
    mechanism: str,
    situation: str,
    shown: str,
    hidden: str,
    proposal: str,
    act: str,
    before: str,
    after: str,
    trace: str,
    breaks: str,
    check: str,
    limit: str,
    counter: str,
    small: str,
    words: str,
    concepts: str,
    outcome: str,
    why: str,
    nxt: str,
    equation: str = r"s' = \mathrm{act}(s, a)",
) -> dict:
    return {
        "part": part,
        "part_title": part_title,
        "title": title,
        "slug": slug,
        "claim": claim,
        "mechanism": mechanism,
        "situation": situation,
        "shown": shown,
        "hidden": hidden,
        "proposal": proposal,
        "act": act,
        "before": before,
        "after": after,
        "trace": trace,
        "breaks": breaks,
        "check": check,
        "limit": limit,
        "counter": counter,
        "small": small,
        "words": words,
        "concepts": concepts,
        "outcome": outcome,
        "why": why,
        "nxt": nxt,
        "equation": equation,
    }


P1 = "What an agent is"
P2 = "The model inside the loop"
P3 = "One cycle, slowly"
P4 = "Tools"
P5 = "Permission"
P6 = "Memory"
P7 = "Planning"
P8 = "More than one worker"
P9 = "Tests"
P10 = "The desk, built"

ROWS = [
    R(1, P1, "An agent is a map from observations to actions", "a-map-from-observations",
      claim="An agent is a map. It takes the view it is given and returns an action. The desk assistant is that map with a narrow range: lookup the parking policy, or draft a reply, and nothing else.",
      mechanism="Write the map as a function from a view to an action. The view is not the world. The action is not yet a change in the world. Between them sits your program, which may refuse the action. If you skip that sentence you will later treat a paragraph as a deed. The thermostat on the wall is the same map in a smaller alphabet: temperature in, on or off out. The desk's alphabet is a question in, and one of two tool names out. Larger alphabets do not change the type of the function.",
      situation="The resident asks whether a guest may park overnight. The assistant has not looked anything up. The card is almost empty. The only honest action is to ask for the policy, not to invent a closing time.",
      shown="The question, exactly as typed, and the names of the two tools that exist.",
      hidden="The policy file, the draft folder, and every other resident's mail.",
      proposal="lookup_policy with the path policies/guest-parking.md.",
      act="runs that lookup and writes the returned sentence onto the card, or writes the error if the file is missing.",
      before="Question stored. Policy row empty. Draft missing. Log empty.",
      after="Question stored. Policy row holds the sentence from the file, writer tool:lookup_policy. Draft still missing. Log has one lookup.",
      trace="Read the question and refuse to answer the parking time from memory.|List the tools that exist and notice send is not among them.|Choose lookup_policy because the card has no policy sentence yet.|Pass the path of the policy file as the only argument.|Run the lookup in your code, not inside the model.|Copy the returned sentence onto the policy row and name the writer.|Leave the draft missing, because nothing has been written to drafts/14.md.|Stop the cycle. The next lesson will ask what the lookup changed.",
      breaks="If the map is allowed to answer 22:00 before any lookup, the card can hold a time that never came from the file. That failure looks like competence. It is a map whose range includes inventions.",
      check="Cover the policy file. From the question alone, write the only action this lesson permits. It should be the lookup, with the path, and not a closing time.",
      limit="A correct map on an empty card does not yet tell you whether the lookup will find the file. The next lessons are about the world the action lands in.",
      counter="Change the question to a complaint about noise and the same map should still refuse to invent a rule. The action may still be a lookup, pointed at a different file, or a stop if no file is in the allow-list of paths. The type of the map did not become a new kind of thing.",
      small="A light switch maps a finger to on or off. You do not praise the switch for understanding darkness. You check that the lamp changed. Keep that standard when the map is a language model.",
      words="Observation: the view passed into the map. Action: the value the map returns. Map: the whole agent, not the model alone. Range: the actions you listed, not the actions someone might wish for.",
      concepts="Observation|Action",
      outcome="You can point at the view, the action, and the program that may refuse the action.",
      why="Every later piece is a refinement of this map. A tool, a memory, and a test are ways of saying what the view contains and what the action is allowed to change.",
      nxt="The action has to land somewhere. The next lesson names the environment as the thing the action changes.",
      equation=r"a = \pi(o)"),
]

from agentic_rest import REST

ROWS.extend(REST)
