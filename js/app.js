const LISTS = [
  {
    title: "List 1",
    steps: [
      "Dry-brush the shoe",
      "Buff the leather",
      "Place the shoe on the towel",
    ],
  },
  { title: "List 2", steps: [] },
  { title: "List 3", steps: [] },
];

const SCENES = [
  "Polish tin on the left, lid closed.\nBrush on the right, bristles toward the back.",
  "Cloth stacked at the front left.\nTowel folded at the front right.",
];

const state = {
  list: 0,
  scene: 0,
  description: SCENES[0],
  locked: false,
  editingScene: false,
  draft: "",
  editingStep: -1,
  stepDraft: "",
  sheet: false,
  recording: "idle",
  pose: "home",
  passed: false,
  notice: "",
  noticeBad: false,
};

const app = document.querySelector("#app");

function arm(x, hanging) {
  const dark = "#3a4150";
  const light = "#efe8dc";
  if (hanging) {
    return `
      <g shape-rendering="crispEdges">
        <rect x="${x}" y="124" width="40" height="12" fill="${dark}"/>
        <rect x="${x + 6}" y="84" width="12" height="42" fill="${dark}"/>
        <rect x="${x + 16}" y="74" width="26" height="12" fill="${light}"/>
        <rect x="${x + 34}" y="50" width="12" height="28" fill="${dark}"/>
        <rect x="${x + 26}" y="42" width="10" height="14" fill="${dark}"/>
        <rect x="${x + 44}" y="42" width="10" height="14" fill="${dark}"/>
      </g>`;
  }
  return `
    <g shape-rendering="crispEdges">
      <rect x="${x}" y="122" width="52" height="12" fill="${dark}"/>
      <rect x="${x + 2}" y="58" width="12" height="66" fill="${dark}"/>
      <rect x="${x + 14}" y="58" width="12" height="12" fill="${light}"/>
      <rect x="${x + 14}" y="70" width="12" height="34" fill="${light}"/>
      <rect x="${x + 26}" y="92" width="12" height="12" fill="${dark}"/>
      <rect x="${x + 26}" y="46" width="12" height="58" fill="${dark}"/>
      <rect x="${x + 20}" y="36" width="10" height="14" fill="${dark}"/>
      <rect x="${x + 38}" y="36" width="10" height="14" fill="${dark}"/>
    </g>`;
}

function bench() {
  const hanging = state.pose === "hanging";
  return `
    <svg viewBox="0 0 360 190" role="img" aria-label="Table with both follower arms">
      <rect width="360" height="190" fill="#f7f1e6"/>
      <g shape-rendering="crispEdges">
        <rect x="36" y="108" width="288" height="16" fill="#e2a15c"/>
        <rect x="36" y="122" width="288" height="4" fill="#c4843d"/>
        <rect x="52" y="126" width="14" height="48" fill="#8e98a4"/>
        <rect x="294" y="126" width="14" height="48" fill="#8e98a4"/>
        <rect x="66" y="146" width="228" height="8" fill="#9aa3ae"/>
        <rect x="78" y="132" width="204" height="14" fill="#2f3644"/>
        <rect x="108" y="136" width="36" height="6" fill="#1f242e"/>
        <rect x="214" y="136" width="36" height="6" fill="#1f242e"/>
        <rect x="58" y="86" width="22" height="16" fill="#c9ccd2"/>
        <rect x="62" y="78" width="14" height="10" fill="#ded6cc"/>
        <rect x="286" y="78" width="28" height="8" fill="#8d6b45"/>
        <rect x="292" y="86" width="6" height="20" fill="#5c4632"/>
      </g>
      ${arm(108, hanging)}
      ${arm(200, hanging)}
    </svg>`;
}

function grip(side) {
  if (side === "left") {
    return `
      <svg viewBox="0 0 140 170" role="img" aria-label="Left master arm. A is above the stick. Esc is below it.">
        <g shape-rendering="crispEdges">
          <rect x="48" y="78" width="44" height="84" fill="#2a2e33"/>
          <rect x="40" y="28" width="60" height="58" fill="#3a4048"/>
          <rect x="46" y="40" width="22" height="22" fill="#1b1e22"/>
          <rect x="50" y="44" width="14" height="14" fill="#4d5560"/>
          <rect x="74" y="36" width="16" height="14" fill="#2f6fed"/>
        </g>
        <text x="77" y="47" fill="white" font-size="10" font-family="monospace">A</text>
        <text x="58" y="78" fill="white" font-size="11" font-family="monospace">esc</text>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 140 170" role="img" aria-label="Right master arm. B is above C. The round stick is beside them.">
      <g shape-rendering="crispEdges">
        <rect x="48" y="78" width="44" height="84" fill="#2a2e33"/>
        <rect x="34" y="28" width="72" height="58" fill="#3a4048"/>
        <rect x="42" y="36" width="16" height="14" fill="#2f6fed"/>
        <rect x="42" y="54" width="16" height="14" fill="#2f6fed"/>
        <rect x="70" y="38" width="24" height="24" fill="#1b1e22"/>
        <rect x="75" y="43" width="14" height="14" fill="#4d5560"/>
      </g>
      <text x="46" y="47" fill="white" font-size="10" font-family="monospace">B</text>
      <text x="46" y="65" fill="white" font-size="10" font-family="monospace">C</text>
    </svg>`;
}

function sceneBlock() {
  if (state.editingScene) {
    return `
      <div class="description">
        <textarea id="scene-draft" rows="3">${escapeText(state.draft)}</textarea>
      </div>
      <div class="row">
        <button type="button" id="save-scene">Save description</button>
      </div>`;
  }
  const locked = state.locked ? " locked" : "";
  const actions = state.locked
    ? `<p class="hint">Description locks after the first episode you pass.</p>`
    : `<div class="row">
        <button type="button" id="edit-scene">Edit scene</button>
        <button type="button" id="regenerate">Regenerate scene</button>
      </div>`;
  return `
    <p class="description${locked}">${escapeText(state.description)}</p>
    ${actions}`;
}

function stepsBlock() {
  const steps = LISTS[state.list].steps;
  if (!steps.length) {
    return `<p class="empty">This list's steps are not in the lesson yet.</p>`;
  }
  return `<div class="steps">${steps
    .map((text, index) => {
      if (state.editingStep === index) {
        return `<div class="step">
          <span class="n">${index + 1}</span>
          <input id="step-draft" value="${escapeAttr(state.stepDraft)}" />
          <button type="button" id="save-step">Save</button>
        </div>`;
      }
      return `<div class="step">
        <span class="n">${index + 1}</span>
        <span class="label">${escapeText(text)}</span>
        <button type="button" class="edit" data-edit-step="${index}">Edit</button>
      </div>`;
    })
    .join("")}</div>`;
}

function sheet() {
  if (!state.sheet) return "";
  return `
    <div class="scrim" id="scrim">
      <div class="sheet" role="dialog" aria-label="Master arms">
        <div class="handle"></div>
        <h2>Master arms</h2>
        <div class="hold">Press and hold</div>
        <div class="grips">
          <div>
            <h3>LEFT</h3>
            ${grip("left")}
          </div>
          <div>
            <h3>RIGHT</h3>
            ${grip("right")}
          </div>
        </div>
        <p class="keyline">A starts, pauses, or resumes. Esc cancels.</p>
        <p class="keyline">B passes. C fails. The round stick moves the arms.</p>
        <div class="row">
          <button type="button" id="press-a">A</button>
          <button type="button" id="press-esc">esc</button>
          <button type="button" id="press-b">B</button>
          <button type="button" id="press-c">C</button>
        </div>
      </div>
    </div>`;
}

function render() {
  const poseLabel = state.pose === "hanging" ? "Arms: hanging" : "Arms: home";
  const lockLabel = state.locked ? "Description locked" : "Description unlocked";
  app.innerHTML = `
    <main class="phone">
      <header class="top">Footwear care</header>
      <div class="status"><span>${poseLabel}</span><span>${lockLabel}</span></div>
      <section class="bench">${bench()}</section>
      <span class="pill ${state.locked ? "off" : "on"}">${state.locked ? "Locked" : "Unlocked"}</span>
      ${sceneBlock()}
      <div class="tabs" role="tablist">
        ${LISTS.map(
          (list, index) =>
            `<button type="button" role="tab" aria-selected="${index === state.list}" data-list="${index}">${list.title}</button>`
        ).join("")}
      </div>
      ${stepsBlock()}
      <p class="notice${state.noticeBad ? " bad" : ""}">${escapeText(state.notice)}</p>
      <div class="dock">
        <button type="button" class="primary" id="open-sheet">Master arms</button>
      </div>
      ${sheet()}
    </main>`;
  bind();
}

function bind() {
  document.querySelectorAll("[data-list]").forEach((button) => {
    button.addEventListener("click", () => {
      state.list = Number(button.dataset.list);
      state.editingStep = -1;
      render();
    });
  });

  const editScene = document.querySelector("#edit-scene");
  if (editScene) {
    editScene.addEventListener("click", () => {
      state.editingScene = true;
      state.draft = state.description;
      render();
    });
  }

  const regenerate = document.querySelector("#regenerate");
  if (regenerate) {
    regenerate.addEventListener("click", () => {
      state.scene = (state.scene + 1) % SCENES.length;
      state.description = SCENES[state.scene];
      say("Scene regenerated.");
    });
  }

  const saveScene = document.querySelector("#save-scene");
  if (saveScene) {
    saveScene.addEventListener("click", () => {
      const value = document.querySelector("#scene-draft").value.trim();
      if (value) state.description = value;
      state.editingScene = false;
      say("Description saved.");
    });
  }

  document.querySelectorAll("[data-edit-step]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.editStep);
      state.editingStep = index;
      state.stepDraft = LISTS[state.list].steps[index];
      render();
    });
  });

  const saveStep = document.querySelector("#save-step");
  if (saveStep) {
    saveStep.addEventListener("click", () => {
      const value = document.querySelector("#step-draft").value.trim();
      if (value) LISTS[state.list].steps[state.editingStep] = value;
      state.editingStep = -1;
      say("Step saved.");
    });
  }

  document.querySelector("#open-sheet").addEventListener("click", () => {
    state.sheet = true;
    render();
  });

  const scrim = document.querySelector("#scrim");
  if (scrim) {
    scrim.addEventListener("click", (event) => {
      if (event.target.id === "scrim") {
        state.sheet = false;
        render();
      }
    });
  }

  const press = {
    "#press-a": onA,
    "#press-esc": onEsc,
    "#press-b": onB,
    "#press-c": onC,
  };
  Object.entries(press).forEach(([selector, handler]) => {
    const button = document.querySelector(selector);
    if (button) button.addEventListener("click", handler);
  });
}

function episodeOpen() {
  return state.recording === "recording" || state.recording === "paused";
}

function onA() {
  if (state.recording === "idle") {
    state.recording = "recording";
    if (state.pose !== "hanging") state.pose = "home";
    say("Recording.");
    return;
  }
  if (state.recording === "recording") {
    state.recording = "paused";
    say("Recording paused.");
    return;
  }
  state.recording = "recording";
  say("Recording resumed.");
}

function onEsc() {
  if (!episodeOpen()) {
    say("Hold A to start recording before you cancel.", true);
    return;
  }
  state.recording = "idle";
  say("Episode cancelled.");
}

function onB() {
  if (!episodeOpen()) {
    say("Hold A to start recording before you pass.", true);
    return;
  }
  state.recording = "idle";
  state.passed = true;
  state.locked = true;
  state.editingScene = false;
  say("Episode passed. The description is locked.");
}

function onC() {
  if (!episodeOpen()) {
    say("Hold A to start recording before you fail.", true);
    return;
  }
  state.recording = "idle";
  state.pose = "hanging";
  say("Episode failed. Leave the arms hanging.", true);
}

function say(message, bad) {
  state.notice = message;
  state.noticeBad = Boolean(bad);
  render();
}

function escapeText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeText(value).replaceAll('"', "&quot;");
}

render();
