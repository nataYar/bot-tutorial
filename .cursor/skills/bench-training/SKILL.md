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

Trainees open this on a phone. The scene and the instruction lists stay on screen together. One primary action sits at the bottom. A status strip says where they are: task name, list, step, arm pose, and whether the scene is unlocked or locked.

Teach in this order:

1. Bench and arm poses. Animate the separate parts, then the assembled bench. Props (alarm clock, cup, and task objects) sit on the table and are what an episode moves.
2. Generated scene, always visible. Before any passed episode it is full color, with Edit scene and Regenerate. After the first passed episode it is gray and locked.
3. Three instruction lists, always reachable. Finished steps are gray. Every step can be edited.
4. Record an episode and save at a save point.
5. Fail versus cancel.
6. Do it by hand, only after a failed try.
7. Reset the scene when list 1 or list 2 ends.

## Scene in the app

The scene is generated. Setup means matching that generated layout. The scene panel never leaves the screen.

- Before any passed episode: the panel is full color and unlocked. The trainee can edit the setup and regenerate the scene.
- A fail or a cancel does not lock it.
- After the first passed episode: the same panel is grayed out and locked. Edit scene and Regenerate are unavailable. This lock lasts through the end of instruction list 1.
- Finishing instruction list 1, and finishing instruction list 2, prompts a reset: put every object back to the initial generated setup so the next list starts fresh. The reset does not, by itself, turn Edit and Regenerate back on.

## Instruction lists

Show all three lists. The open list shows its steps. Finished steps are gray and marked done. Edit is available on a step, including a finished one.

## Arm poses

Use these names and no others: `home`, `hanging`, `folded`.

- Arms are `home` only before a list starts and after that whole list is finished.
- If a take runs long, leave the arms `hanging`. Do not fold them. Stop with A, then save with B.
- A failed episode also leaves the arms `hanging`.
- The next list starts from `home` again, after the scene reset when one is required.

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
  generated scene (always visible)
    unlocked, editable, regenerable until the first passed episode
    gray and locked after that, through the end of list 1
  instruction list 1
    steps (finished steps gray, each step editable)
      episode — saved | failed | cancelled
  reset scene to the initial setup
  instruction list 2
  reset scene to the initial setup
  instruction list 3
```

## Building rules

- Phone layout first. The scene panel and the lists share the screen. The desktop console is a reference lesson, not the app shell.
- Copy real task names and key labels from the operator GUI. The footwear example is task `office_llm_clippi_personal_item_care_goals_singles`, title "Dry-Cleaning And Buffing Footwear".
- Keep source art as separate parts so the arms and props can animate: exploded arm parts, assembled bench, alarm clock, cup.
- Do not invent the cancel control, the post-fail menu, the lock rule for lists 2 and 3, or the meaning of the blue episode marks. Those are listed as open in gui-rules.md.
- B is state-dependent in the real GUI: the console labels it "Start tracking" before an episode, and operators use B to save after stopping with A. Show the label that matches the moment.
