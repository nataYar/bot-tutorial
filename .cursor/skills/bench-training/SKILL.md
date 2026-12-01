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

Read [gui-rules.md](gui-rules.md) before writing lesson copy, key labels, or episode logic.

## Product shape

Trainees open this on a phone. One screen teaches one decision. A status strip stays visible: task name, list number, step number, arm pose, episode timer, and the fail mark.

Teach in this order:

1. Bench and arm poses. Animate the separate parts, then the assembled bench. Props (alarm clock, cup, and task objects) sit on the table and are what an episode moves.
2. Enter a task, then set the scene.
3. Three instruction lists. Show one list at a time. Each list contains steps. Each step contains one or more episodes.
4. Record an episode: stop, save, continue the same step, or advance.
5. Fail versus cancel versus an episode that runs long.
6. Do it by hand, only after a failed try.
7. Operator-key reference, one key per card.

## Arm poses

Use these names and no others: `home`, `hanging`, `folded`.

- Arms are `home` only before a list starts and after that whole list is finished.
- When an episode runs past about 3 minutes, leave the arms `hanging`. Do not fold them. Stop with A, then save with B.
- A failed episode also leaves the arms `hanging`.
- The next list starts from `home` again.

## Work hierarchy

```
Task
  scene setup
  instruction list (3)
    step
      episode (1 or more, each about 3 minutes or less)
        saved | failed | cancelled
```

## Building rules

- Phone layout first. The desktop console is a reference lesson, not the app shell.
- Copy real task names and key labels from the operator GUI. The footwear example is task `office_llm_clippi_personal_item_care_goals_singles`, title "Dry-Cleaning And Buffing Footwear".
- Keep source art as separate parts so the arms can animate: exploded arm parts, assembled bench, alarm clock, cup.
- Do not invent the cancel control, the post-fail menu, or the meaning of the blue episode marks. Those are listed as open in gui-rules.md.
- B is state-dependent in the real GUI: the console labels it "Start tracking" before an episode, and operators use B to save after stopping with A. Show the label that matches the moment.
