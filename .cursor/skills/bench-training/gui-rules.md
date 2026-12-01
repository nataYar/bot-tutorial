# Operator GUI rules

Source: trainee workflow, the footwear-care console, and the static-station controller card. Teach these rules. Do not fill gaps with guesses.

## Master arms

Operators move the follower arms with the master arms. The same grips control the episode. The phone shows both grips in one sheet that pops up from the bottom. Trainees tap the button they would press and hold on the station.

| Grip | Button | Press and hold |
| --- | --- | --- |
| Left, top | A | Start recording, pause recording, resume recording |
| Left, below A | esc | Cancel the episode, or exit tracking mode |
| Right, top | B | Pass the episode, or start tracking mode |
| Right, bottom | C | Fail the episode |

The sheet is labeled Press and hold. A tap in the app is the stand-in for that hold.

## Scene description

The scene is generated. The trainee sets the objects the way that description asks. The phone keeps the table, both follower arms, and the description on screen.

- Before any passed episode, Edit scene and Regenerate scene are available.
- Failed and cancelled episodes leave the description unlocked.
- After the first passed episode, the description is gray and locked. The episode was passed against it. The instruction list is not locked.
- The table and the follower arms stay visible and in color.
- At the end of list 1, and again at the end of list 2, prompt a reset of the objects to the initial description. Resetting does not unlock the description.
- List 3 was not given a reset prompt.

## Arms

Both follower arms are on the table in every view.

- `home`: the arm points straight, is folded twice, and points straight again. Home is only before a list starts and after that whole list is finished.
- `hanging`: the pose for a take that runs long, and for a failed episode.

## Instruction lists

- A task has three instruction lists. All three are reachable from the working screen.
- Each step can contain multiple episodes.
- A finished step is gray and marked done.
- Edit stays available on a step, including a finished step.
- A locked scene description does not disable step editing.

## When to pass

Pass with B at a save point. There is no required duration.

| Save point | Meaning |
| --- | --- |
| Meaningful progress | A real bit of the step is done. |
| Before a likely difficult subsection | Split the hard part into the next episode. |
| Strategy change | The next action is a different kind of move. |
| Natural chunk of about 3 minutes | A comfortable break. Not a maximum and not a quota. |

If a take runs long: leave the follower arms hanging, press and hold A, then press and hold B.

## Episode outcomes

| Outcome | When | Follower arms | Control |
| --- | --- | --- | --- |
| Passed | A save point from the table above | As the step left them, unless the take ran long | Press and hold B. The first pass for this scene locks the description. |
| Passed, long | The take ran long past a natural chunk | `hanging` | Press and hold A, then B. |
| Failed | A prop is damaged, or it fell and is unreachable | `hanging` | Press and hold C. A red circle appears at the top right. Do it by hand becomes available only after this failed try. The description stays unlocked if no episode has passed yet. |
| Cancelled | Scene setup is wrong, props are wrong, or a person entered the frame | Unspecified | Press and hold esc. This also exits tracking mode. Cancel is not a fail and is not the red circle. The description stays unlocked if no episode has passed yet. |

## After a pass

The console then offers:

- Continue recording the same step.
- Advance to the next step in the instruction list.
- Do it by hand, only if this recorded part was failed with C after a real try.

Do it by hand is unavailable at the start of a step.

## Console names to keep

Use these words in the app when the lesson points at the desktop GUI: Edit scene, Regenerate scene, Start episode, Start tracking, Move home, Relax arms, Stop workflow, Expand.

Visible on the console, lesson rule not yet confirmed:

- F — Expand
- Esc on the console — Stop workflow. This is a different control from esc on the left master arm.
- H — Move home
- R — Relax arms
- Skip scene, Edit checklist, Skip task
- Impossible with robot hardware — do it by hand

`Move home` (H) is not the same teaching point as the pose rule.

## Open points

Do not write lesson answers for these until they are confirmed:

- The exact choices shown after the red fail circle, beyond do-it-by-hand.
- Whether a new list gets a new editable description, or the locked description stays locked for the whole task.
- What the blue circles next to the episode count mean.
- What the unlabeled red and green desk buttons do.
