---
name: bench-training
description: >-
  Build the phone-first training app for robotic-arm bench work. Use when
  editing Bot tutorial, trainee lessons, arm poses, episode recording, scene
  setup, instruction lists, or the operator GUI (start, save, fail, cancel,
  do it by hand).
---

# Bench training app

Phone-first lessons for trainees who run two robotic arms on a tabletop bench. The desktop operator GUI is the subject of the lessons. The phone app does not recreate that GUI on one screen.

Read [gui-rules.md](gui-rules.md) before writing lesson copy, key labels, scene setup, or episode logic.

## Product shape

Trainees open this on a phone. The table, both arms, the scene description, and the instruction lists stay on screen together. One primary action sits at the bottom. A status strip says where they are: task name, list, step, arm pose, and whether the scene description is unlocked or locked.

Teach in this order:

1. Bench and arm poses. Animate the separate parts, then the assembled bench. The arms are drawn on the table in every view.
2. Generated scene description. Before any passed episode it can be edited and regenerated. After the first passed episode the description is gray and locked. The lists are not locked by this.
3. Three instruction lists, always reachable. Finished steps are gray. Every step can be edited.
4. Record an episode and save at a save point.
5. Fail versus cancel.
6. Do it by hand, only after a failed try.
7. Reset the objects when list 1 or list 2 ends.

## Scene description

The scene is generated. Setup means matching that description. The description stays on screen.

- Before any passed episode: the description is full strength. Edit description and Regenerate are available.
- A fail or a cancel does not lock it.
- After the first passed episode: that description is gray and locked, because the episode was passed against it. Edit description and Regenerate are gone. The instruction lists and their steps stay editable.
- The table picture and the arms stay in color when the description locks.
- Finishing instruction list 1, and finishing instruction list 2, prompts a reset of the objects to the initial description so the next list starts fresh. The reset does not unlock the description.

## Instruction lists

Show all three lists. The open list shows its steps. Finished steps are gray and marked done. Edit is available on a step, including a finished one. Locking the scene description does not gray or lock a list.

## Arm poses

Draw both arms on the table in every screen. Use these names and no others: `home`, `hanging`, `folded`.

- `home`: each arm points straight, folds twice, and points straight again. This pose is used only before a list starts and after that whole list is finished.
- If a take runs long, leave the arms `hanging`. Do not fold them. Stop with A, then save with B.
- A failed episode also leaves the arms `hanging`.
- The next list starts from `home` again, after the object reset when one is required.

## When to save an episode

An episode does not have a required length. Save when any of these is true:

- after meaningful progress
- before a likely difficult subsection
- when the next action changes strategy
- around a 3 minute chunk, when that break is natural

About 3 minutes is a natural chunk, not a limit and not a target.

## Work hierarchy

```
Task
  table with both arms, always visible
  scene description
    editable and regenerable until the first passed episode
    gray and locked after that episode
  instruction lists stay editable either way
    steps (finished steps gray, each step editable)
      episode — saved | failed | cancelled
  reset objects to the initial description after list 1 and list 2
```

## Building rules

- Phone layout first. The table, the arms, the description, and the lists share the screen.
- Copy real task names and key labels from the operator GUI. The footwear example is task `office_llm_clippi_personal_item_care_goals_singles`, title "Dry-Cleaning And Buffing Footwear".
- Keep source art as separate parts so the arms and props can animate: exploded arm parts, assembled bench, alarm clock, cup.
- Do not invent the cancel control, the post-fail menu, whether the description unlocks again on a later list, or the meaning of the blue episode marks. Those are listed as open in gui-rules.md.
- B is state-dependent in the real GUI: the console labels it "Start tracking" before an episode, and operators use B to save after stopping with A. Show the label that matches the moment.
