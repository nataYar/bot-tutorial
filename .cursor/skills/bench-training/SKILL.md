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

Trainees open this on a phone. One screen teaches one decision. A status strip stays visible: task name, list number, step number, arm pose, episode timer, scene lock, and the fail mark.

Teach in this order:

1. Bench and arm poses. Animate the separate parts, then the assembled bench. Props (alarm clock, cup, and task objects) sit on the table and are what an episode moves.
2. Generated scene. The app shows the scene it generated and the trainee places each object to match, on the real table and on the table in the app.
3. Three instruction lists. Show one list at a time. Each list contains steps. Each step contains one or more episodes.
4. Record an episode and save at a save point.
5. Fail versus cancel.
6. Do it by hand, only after a failed try.
7. Reset the scene when a list ends, then the operator-key reference.

## Scene in the app

The scene is generated. Setup means matching that generated layout.

- Show the generated ask, then let the trainee place each object on the table graphic until the layout matches.
- The scene stays unlocked until they pass the first recorded episode for this scene. A fail or a cancel does not lock it.
- After that first passed episode, scene setup locks for editing through the end of the first instruction list.
- Finishing instruction list 1, and finishing instruction list 2, prompts a reset: put every object back to the initial generated setup so the next list starts fresh. The same prompt happens in the app and on the real table.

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
  generated scene (unlocked until the first passed episode)
  instruction list 1 (scene locked after that episode, until the list ends)
    step
      episode — saved | failed | cancelled
  reset scene to the initial setup
  instruction list 2
  reset scene to the initial setup
  instruction list 3
```

## Building rules

- Phone layout first. The desktop console is a reference lesson, not the app shell.
- Copy real task names and key labels from the operator GUI. The footwear example is task `office_llm_clippi_personal_item_care_goals_singles`, title "Dry-Cleaning And Buffing Footwear".
- Keep source art as separate parts so the arms and props can animate: exploded arm parts, assembled bench, alarm clock, cup.
- Do not invent the cancel control, the post-fail menu, the lock rule for lists 2 and 3, or the meaning of the blue episode marks. Those are listed as open in gui-rules.md.
- B is state-dependent in the real GUI: the console labels it "Start tracking" before an episode, and operators use B to save after stopping with A. Show the label that matches the moment.
