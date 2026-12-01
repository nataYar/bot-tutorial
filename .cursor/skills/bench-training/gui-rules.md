# Operator GUI rules

Source: trainee workflow for tabletop dual-arm tasks, plus the footwear-care operator screens. Teach these rules. Do not fill gaps with guesses.

## Episode outcomes

| Outcome | When | Arms | What the trainee does |
| --- | --- | --- | --- |
| Saved, in time | Step finished within about 3 minutes | Stay as the step left them, then follow the next choice | A stops the recording. B saves it. |
| Saved, long | Episode reaches about 3 minutes | `hanging`, not `folded` | A stops. B saves. Then continue this step or advance. |
| Failed | A prop is damaged, or it fell on the floor and is unreachable | `hanging`, not `folded` | Press C. A red circle appears at the top right. Do it by hand becomes available only after this failed try. |
| Cancelled | Scene setup is wrong, props are wrong, or a person entered the frame | Unspecified | Cancel is not a fail and is not a red circle. The cancel control is still unnamed. |

## After a save

The GUI offers:

- Continue recording the same step (A).
- Advance to the next step in the instruction list.
- Do it by hand, only if this recorded part was failed with C after a real try.

Do it by hand is unavailable at the start of a step.

## Keys seen on the operator console

Teach only the ones whose meaning is confirmed, and show the others as reference until their lesson rules exist.

Confirmed for lessons:

- A — start an episode. Also stop the recording. Also continue the same step after a save.
- B — start tracking before an episode. Save after A stops a recording.
- C — fail the episode. Red circle at the top right.

Visible on the console, rule not yet confirmed:

- F — Expand
- Esc — Stop workflow
- H — Move home
- R — Relax arms
- Skip scene, Edit scene, Edit checklist, Regenerate scene
- Impossible with robot hardware — do it by hand, Skip task, Edit task

`Move home` (H) is not the same teaching point as the pose rule. The pose rule is: arms are home only at the start and end of a whole instruction list.

## Scene and lists

- The task name stays at the top.
- Scene setup is completed before episodes. Wrong scene, wrong props, or a person in frame is a cancel.
- A task shows three instruction lists. Each step in a list can contain multiple episodes.
- Collected / requested counts (example: 29 collected, 500 requested) are progress, not a grade.

## Open points

Do not write lesson answers for these until they are confirmed:

- The control that cancels an episode.
- The exact choices shown after the red fail circle, beyond do-it-by-hand.
- Whether folded is a third pose the art must draw, or only a forbidden action during a long or failed episode.
- What the blue circles next to the episode count mean.
