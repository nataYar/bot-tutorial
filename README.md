# Bot tutorial

Phone-first training app for people who run two follower arms from the master arms on a static station.

The table and both follower arms stay on screen. The left grip (A, esc) and the right grip (B, C) pop up together from the bottom. Trainees press and hold A to start, pause, or resume, esc to cancel, B to pass, and C to fail. The scene description locks after the first episode they pass. The lists stay editable.

Repository: https://github.com/nataYar/bot-tutorial

The first screen is the phone lesson: the table, both follower arms, the scene description, three instruction lists, and the master-arm sheet. Open it with `python3 -m http.server` in this folder, then visit that local address.

Lesson rules live in `.cursor/skills/bench-training/`.
