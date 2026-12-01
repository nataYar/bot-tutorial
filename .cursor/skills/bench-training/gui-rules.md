# Operator GUI rules

Source: trainee workflow for tabletop dual-arm tasks, plus the footwear-care operator screens. Teach these rules. Do not fill gaps with guesses.

## Scene setup

The scene is generated. The trainee sets the objects the way that scene asks, on the real table. The phone keeps that scene on screen the whole time.

- Before any passed episode, the scene is full color and unlocked. Edit scene and Regenerate are both available.
- Failed and cancelled episodes leave it unlocked.
- After the first passed episode, the scene is grayed out and locked through the end of instruction list 1. Edit scene and Regenerate are hidden.
- At the end of instruction list 1, and again at the end of instruction list 2, prompt a reset to the initial generated setup so the next list starts fresh. Resetting the objects does not restore Edit and Regenerate.
- List 3 was not given a reset prompt.

## Instruction lists

- A task has three instruction lists. The trainee can see that all three exist from the working screen.
- Each step in a list can contain multiple episodes.
- A finished step is grayed out and marked done.
- Edit stays available on a step, including a finished step.

## When to save

Save an episode at a save point. There is no required duration.

| Save point | Meaning |
| --- | --- |
| Meaningful progress | A real bit of the step is done. |
| Before a likely difficult subsection | Split the hard part into the next episode. |
| Strategy change | The next action is a different kind of move. |
| Natural chunk of about 3 minutes | A comfortable break. Not a maximum and not a quota. |

If a take runs long: leave the arms `hanging`, do not fold them, press A to stop, then B to save.

## Episode outcomes

| Outcome | When | Arms | What the trainee does |
| --- | --- | --- | --- |
| Saved | A save point from the table above | Stay as the step left them, unless the take ran long | A stops the recording. B saves it. Passing the first one for this scene grays and locks the scene for the rest of list 1. |
| Saved, long | The take ran long past a natural chunk | `hanging`, not `folded` | A stops. B saves. Then continue this step or advance. |
| Failed | A prop is damaged, or it fell on the floor and is unreachable | `hanging`, not `folded` | Press C. A red circle appears at the top right. Do it by hand becomes available only after this failed try. Scene stays unlocked if no episode has passed yet. |
| Cancelled | Scene setup is wrong, props are wrong, or a person entered the frame | Unspecified | Cancel is not a fail and is not a red circle. The cancel control is still unnamed. Scene stays unlocked if no episode has passed yet. |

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
- Edit scene — change the setup while the scene is unlocked.
- Regenerate — ask for a new scene while the scene is unlocked.
- Edit on a step — change that step. Available on finished steps too.

Visible on the console, rule not yet confirmed:

- F — Expand
- Esc — Stop workflow
- H — Move home
- R — Relax arms
- Skip scene, Edit checklist, Skip task
- Impossible with robot hardware — do it by hand

`Move home` (H) is not the same teaching point as the pose rule. The pose rule is: arms are home only at the start and end of a whole instruction list.

## Scene and lists

- The task name stays at the top.
- Wrong scene, wrong props, or a person in frame is a cancel.
- Collected / requested counts (example: 29 collected, 500 requested) are progress, not a grade.

## Open points

Do not write lesson answers for these until they are confirmed:

- The control that cancels an episode.
- The exact choices shown after the red fail circle, beyond do-it-by-hand.
- Whether the scene locks again inside list 2 and list 3 after a passed episode, or only during list 1.
- Whether folded is a third pose the art must draw, or only a forbidden action during a long or failed episode.
- What the blue circles next to the episode count mean.
