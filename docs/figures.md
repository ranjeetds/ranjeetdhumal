# Figures in a knowledge note

These components are available in every file under `src/content/notes` when the file is `.mdx`. No import. A `.md` file cannot contain the tags.

## Step through

`<StepFigure>` takes one `<Step caption="one line">` per frame. The frame is SVG or other markup. The server render is the first frame.

Previous, Next, and Play sit under the caption, with a step count. Arrow keys work while focus is inside the figure. A sideways swipe moves one step. Play does not start on its own. If the reader has asked for reduced motion, Play stays off and each step changes with no transition.

```mdx
<StepFigure title="Note, figure, path">
  <Step caption="A note is one claim.">
    <svg viewBox="0 0 320 72" class="h-16 w-full text-ink">
      <rect x="110" y="12" width="100" height="48" rx="6" fill="var(--surface)" stroke="var(--line-strong)"></rect>
      <text x="160" y="42" text-anchor="middle" fill="currentColor" font-size="16">Note</text>
    </svg>
  </Step>
</StepFigure>
```

Keep captions to one line. Twelve frames is the limit the stylesheet reveals.

## A static figure

`<Figure>` wraps an SVG or a Mermaid fence with a caption and an optional source. It ships no JavaScript. Leave a blank line around a fence inside the tag.

````mdx
<Figure caption="A note points at a figure." source="This notebook">

```mermaid
flowchart LR
  Note --> Figure --> Path
```

</Figure>
````

## Pilots

`<AttentionFill />` fills an attention heatmap one query row at a time, then shows softmax on one row.

`<ToolLoop />` walks a tool call from proposal to observation, then a second call that fails the allow-list and is refused.

`<LeakageSplit />` fits a scaler on every row, then only on the training rows. The scores `0.845` and `0.495` are marked “from the guide's run”.
