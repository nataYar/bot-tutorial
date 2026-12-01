# Operator GUI rules

Source: trainee workflow for tabletop dual-arm tasks, plus the footwear-care operator screens. Teach these rules. Do not fill gaps with guesses.

## Scene description

The scene is generated. The trainee sets the objects the way that description asks, on the real table. The phone keeps the table, both arms, and the description on screen the whole time.

- Before any passed episode, the description can be edited and regenerated.
- Failed and cancelled episodes leave the description unlocked.
- After the first passed episode, the description is grayed out and locked. It cannot be edited, because that episode was passed against it. Edit description and Regenerate are hidden.
- This lock is the description only. It does not lock or gray the instruction list.
- The table and the arms stay visible and in color while the description is locked.
- At the end of instruction list 1, and again at the end of instruction list 2, prompt a reset of the objects to the initial description so the next list starts fresh. Resetting the objects does not unlock the description.
- List 3 was not given a reset prompt.

## Arms

Both arms are on the table in every view.

- `home`: the arm points straight, is folded twice, and points straight again. Home is only before a list starts and after that whole list is finished.
- `hanging`: the pose for a take that runs long, and for a failed episode. Do not fold the arms in this case.
- `folded` is the name reserved for a folded pose. Home itself includes two folds. Do not draw a long or failed episode as home.

## Instruction lists

- A task has three instruction lists. The trainee can see that all three exist from the working screen.
- Each step in a list can contain multiple episodes.
- A finished step is grayed out and marked done.
- Edit stays available on a step, including a finished step.
- A locked scene description does not disable step editing.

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
| Saved | A save point from the table above | Stay as the step left them, unless the take ran long | A stops the recording. B saves it. The first one passed for this scene locks the description. |
| Saved, long | The take ran long past a natural chunk | `hanging`, not folded into home | A stops. B saves. Then continue this step or advance. |
| Failed | A prop is damaged, or it fell on the floor and is unreachable | `hanging` | Press C. A red circle appears at the top right. Do it by hand becomes available only after this failed try. The description stays unlocked if no episode has passed yet. |
| Cancelled | Scene setup is wrong, props are wrong, or a person entered the frame | Unspecified | Cancel is not a fail and is not a red circle. The cancel control is still unnamed. The description stays unlocked if no episode has passed yet. |

## After a save

The GUI offers:

- Continue recording the same step (A).
- Advance to the next step in the instruction list.
- Do it by hand, only if this recorded part was failed with C after a real try.

Do it by hand is unavailable at the start of a step.

## Keys seen on the operator console

Confirmed for lessons:

- A — start an episode. Also stop the recording. Also continue the same step after a save.
- B — start tracking before an episode. Save after A stops a recording.
- C — fail the episode. Red circle at the top right.
- Edit description — change the scene description while it is unlocked.
- Regenerate — ask for a new scene description while it is unlocked.
- Edit on a step — change that step. Available on finished steps too. Unaffected by the description lock.

Visible on the console, rule not yet confirmed:

- F — Expand
- Esc — Stop workflow
- H — Move home
- R — Relax arms
- Skip scene, Edit checklist, Skip task
- Impossible with robot hardware — do it by hand

`Move home` (H) is not the same teaching point as the pose rule. The pose rule is: arms are home only at the start and end of a whole instruction list. Home means pointing straight, folded twice, and pointing straight again.

## Open points

Do not write lesson answers for these until they are confirmed:

- The control that cancels an episode.
- The exact choices shown after the red fail circle, beyond do-it-by-hand.
- Whether a new list gets a new editable description, or the locked description stays locked for the whole task.
- What the blue circles next to the episode count mean.
