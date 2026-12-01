---
name: bench-training
description: >-
  Build the phone-first training app for robotic-arm bench work. Use when
  editing Bot tutorial, trainee lessons, arm poses, episode recording, scene
  setup, instruction lists, master-arm controls, or the operator GUI
  (A, esc, B, C, fail, cancel, do it by hand).
---

# Bench training app

Phone-first lessons for trainees who run two robotic arms on a tabletop bench. Operators move the follower arms with the master arms. The same grips start, pause, resume, pass, fail, and cancel episodes. The phone app teaches those controls. It does not recreate the desktop console on one screen.

Read [gui-rules.md](gui-rules.md) before writing lesson copy, key labels, scene setup, or episode logic.

## Product shape

Trainees open this on a phone. The table, both follower arms, the scene description, and the instruction lists stay on screen together. The master-arm controls rise as one sheet from the bottom: left grip and right grip, side by side, with the real buttons tappable.

A status strip says where they are: task name, list, step, arm pose, and whether the scene description is unlocked or locked.

Teach in this order:

1. Bench and arm poses. The follower arms are drawn on the table in every view. Home points straight, folds twice, and points straight again.
2. Master arms. Left grip is A over esc. Right grip is B over C. Every action is a press and hold.
3. Generated scene description. Editable and regenerable until the first passed episode, then gray and locked. The lists are not locked by this.
4. Three instruction lists. Finished steps are gray. Every step can be edited.
5. Record, pause, resume, pass, fail, and cancel from the master-arm sheet.
6. Do it by hand, only after a failed try.
7. Reset the objects when list 1 or list 2 ends.

## Master arms

Show both grips in one bottom sheet. Use the station labels. A tap in the app stands in for the press-and-hold on the real grip, and the sheet says press and hold.

- Left grip, top, A — start recording, pause recording, resume recording.
- Left grip, below A, esc — cancel the episode, or exit tracking mode.
- Right grip, top, B — pass the episode, or start tracking mode.
- Right grip, bottom, C — fail the episode.

## Scene description

The scene is generated. Setup means matching that description. The description stays on screen.

- Before any passed episode: Edit scene and Regenerate scene are available. Use those real console names.
- A fail or a cancel does not lock the description.
- After the first passed episode: the description is gray and locked. Edit scene and Regenerate scene are gone. The lists and steps stay editable.
- The table and the follower arms stay in color when the description locks.
- Finishing list 1, and finishing list 2, prompts a reset of the objects to the initial description. The reset does not unlock the description.

## Instruction lists

Show all three lists. Finished steps are gray and marked done. Edit stays available on a step, including a finished one.

## Arm poses

Draw both follower arms on the table in every screen. Names: `home`, `hanging`.

- `home`: each arm points straight, folds twice, and points straight again. Only before a list starts and after that whole list is finished.
- `hanging`: a take that runs long, and a failed episode. Do not fold the arms into home.

## When to pass an episode

Passing is B. There is no required length. Pass when any of these is true:

- after meaningful progress
- before a likely difficult subsection
- when the next action changes strategy
- around a 3 minute chunk, when that break is natural

About 3 minutes is a natural chunk, not a limit and not a target. If a take runs long, leave the follower arms hanging, press and hold A to pause, then press and hold B to pass.

## Building rules

- Phone layout first. Words and keys match the station and the console. The layout can be simpler than the desktop GUI.
- The footwear example is task `office_llm_clippi_personal_item_care_goals_singles`, title "Dry-Cleaning And Buffing Footwear".
- Keep source art as separate parts: exploded arm parts, assembled bench, alarm clock, cup, and the master-arm photo.
- Do not invent meanings for unlabeled desk buttons. Open points are listed in gui-rules.md.
