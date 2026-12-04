---
title: "Lab: Building Copilot App Canvases for Badger/Home"
description: Build an interactive badge-app lab board in the GitHub Copilot app, then pair it with the Badger/Home simulator canvas.
---

# Lab: Building Copilot App Canvases for Badger/Home

> **Duration:** ~75-90 minutes | **Level:** Intermediate | **Prerequisites:** Git, access to GitHub Copilot, and the [GitHub Copilot app](https://github.com/features/copilot) installed and signed in

## Objective

Build a custom canvas for [badger/home](https://github.com/badger/home), the public repository for the GitHub Universe 2026 badge. A **canvas** is an interactive surface in the Copilot app's side panel: you can change its state through controls, and the agent can read and update that same state through exposed actions.

Your canvas will be a **Badge Lab Board** for choosing badge apps, recording simulator checks, and tracking follow-up work. You will build this companion canvas from scratch, then use the repository's existing **Badge Simulator** canvas to gather evidence for the board. You are building a Copilot app extension, not adding a screen to the badge firmware or creating another simulator.

No physical badge is required. This lab does not deploy to hardware.

:::note Before you start
The Copilot app and Badger/Home evolve independently. Confirm `/create-canvas` is available in your session and read the repository's current instructions before generating anything. If canvas creation is unavailable, update or enable it according to your organization's guidance before continuing; a static dashboard is not a substitute for this lab's shared-state exercises.
:::

## What You'll Build

- An app picker populated from the current `badge/apps/` directory.
- A checklist and notes for each app, with matching human controls and agent actions.
- State that survives closing and reopening the canvas.
- A visible distinction between simulator observations and hardware validation.
- A repository-scoped extension that can be reviewed and shared with a team.

The board must not deploy apps, execute arbitrary commands, or modify badge source files. Keep those activities outside its actions.

## Exercise 1 - Set Up and Explore (~10 minutes)

1. Make your own fork of [badger/home](https://github.com/badger/home), clone it, and add your local copy to the Copilot app. See the [onboarding guide](/onboarding) if you need app setup help.
2. Start a local **Interactive** session in an isolated worktree. Keep the remaining exercises in that session and worktree so the generated extension and its data use a consistent location.
3. Ask Copilot to inspect the project:

```text
Read this repository's instructions before making changes. Explain how
Universe 2026 apps under badge/apps are structured, and inspect the existing
.github/extensions/badge-simulator documentation as an example of a Copilot
app canvas. Do not edit files yet.

Identify the current 2026 app references and the simulator's limitations.
Do not use badge25 or its simulator as the basis for new work.
```

4. Open the files Copilot cites. In particular, review the root `README.md`, `.github/copilot-instructions.md`, `badge/AGENTS.md`, and the existing simulator extension's `README.md`.
5. Find the `hydrate` app under `badge/apps/` and read its README. If it has moved or been removed, select another small app from the current 2026 examples.

:::tip Two different interfaces
The Badge Simulator renders a badge app. The Badge Lab Board you will create records what you tried and what happened. Keeping these responsibilities separate lets you reuse the existing simulator rather than rebuilding it.
:::

**Checkpoint:** You can distinguish 2026 app source, archived 2025 content, and the existing Copilot app extension.

## Exercise 2 - Create the Badge Lab Board (~20 minutes)

Enter this prompt in the same session:

```text
/create-canvas Build a Badge Lab Board companion canvas for this badger/home
worktree. Follow current repository instructions and use the supported canvas
authoring guide and scaffolding tools available in this app.

Create a new repository-scoped extension, separate from badge-simulator.
Do not modify the existing simulator, badge apps, firmware, or badge25.

Read the current badge/apps directory to populate an app picker. Use each
folder name as a stable app ID. Display its README summary when available;
if a README cannot be read, show a visible error instead of inventing one.

For each app, track these checks: opens in simulator, input exercised,
output reviewed, and hardware checked. A check has a state of not run,
pass, or fail, plus a note. All checks start as not run. Make it clear that
simulator success is not hardware validation.

Give people controls to select an app, change a check, and edit its note.
Expose agent actions to list apps, read board state, select an app, and
update one check and its note by app ID. Both paths must use the same state.
Reject unknown app IDs and invalid check states with visible errors.

Persist check results and notes in a worktree-local file. Tell me the exact
path and keep personal results out of version control. Do not store absolute
machine paths, credentials, or copies of badge source in the results.
Show loading, empty, and error states. Do not add deployment, shell execution,
or external-service actions. Open the finished canvas and summarize the
files created and the actions available.
```

When asked about scope, choose **Repository** (`.github/extensions`). This makes the extension code shareable with your fork. **User** scope (`~/.copilot/extensions`) is better for personal tools, but is not the scope used in this lab.

Review the generated files before accepting them. Extension implementations vary; let the app's current authoring tools define the structure rather than copying the simulator's runtime or relying on a fixed SDK snippet.

Ask Copilot to explain the data boundary:

```text
Show me which files contain extension code and which contain local results.
Explain how UI controls and agent actions read and update the same state,
how writes are persisted, and how validation errors reach the user.
Confirm local results are ignored by Git without hiding extension source.
```

**Checkpoint:** The board opens, lists real apps, and shows all checks as **not run**. You know where its code and local data live.

## Exercise 3 - Prove Shared State Works (~15 minutes)

1. In the board, select `hydrate` (or your replacement app).
2. Use the controls to mark **input exercised** as **fail** with the note `Practice entry: input behavior not yet verified.` This is synthetic lab data, not a simulator finding.
3. Ask the agent to read the board, without telling it the values you entered:

```text
Use the board's read action to report the selected app, its check states,
and its notes. Do not infer the result from our chat or change anything.
```

4. Compare the response to the canvas. Then ask:

```text
Use the board's update action to reset input exercised for the selected app
to not run, with the note "Practice entry cleared; awaiting simulator check."
Leave every other check unchanged.
```

5. Watch for the change in the canvas. If the read or update action is missing, ask Copilot to add it and repeat the exercise.
6. Ask the agent to attempt an update with an app ID that does not exist. Confirm it returns an explicit validation error and leaves the board unchanged.

**Checkpoint:** Human edits are readable by the agent, agent edits are visible to the human, and invalid input does not silently succeed.

## Exercise 4 - Pair Your Board with the Badge Simulator (~15 minutes)

The repository already includes a [Badge Simulator extension](https://github.com/badger/home/tree/main/.github/extensions/badge-simulator). Use it as a separate canvas, not as code to duplicate.

```text
Read the current Badge Simulator extension README and open its canvas for
hydrate, or the replacement app we selected. Use its supported actions.
Do not install anything on hardware or use Deploy.
```

The simulator exposes actions such as `load_app`, `press`, `get_output`, and `screenshot`. Keep its canvas visible while you test; a hidden panel pauses the simulator. On first open it downloads its runtime (about 6 MB) to a cache outside the repository; review any approval request before allowing it. If it cannot load, record the error as a blocker rather than marking an app check as passed. Resolve the blocker before completing this exercise.

1. Observe the app's initial screen.
2. Use an input described in that app's README or source. Inspect the simulator output for errors.
3. Ask Copilot to inspect output and capture a screenshot using the simulator's supported capabilities.
4. Update your board from the observed evidence:

```text
Use the Badge Lab Board actions to record only what we actually observed
for this app: whether it opened, the input we exercised and the visible
result, and whether the simulator output contained errors. Include a short
evidence note for each check you update. Leave untested checks as not run.
Leave hardware checked as not run.
```

Review each result yourself. If an input was pressed but its expected behavior was not verified, keep that check **not run** and explain the gap in its note.

:::caution Simulator coverage is limited
The simulator approximates the badge firmware, and the project's contributing guide notes that simulators may not reproduce hardware features such as the onboard accelerometer. A clean simulator run is not proof that an app works on a physical badge.
:::

**Checkpoint:** Two canvases serve distinct purposes: one exercises an app, and the other records evidence without overstating what was tested.

## Exercise 5 - Iterate and Verify Persistence (~15 minutes)

Ask for a focused improvement:

```text
Add a "Needs attention" filter for apps with at least one failed check.
Show pass, fail, and not-run counts for the selected app. Display hardware
status separately so simulator results cannot imply hardware readiness.
Preserve all existing results and keep the agent read action consistent
with what the UI displays. Do not add new integrations.
```

Then verify the behavior:

| Try this | Expected result |
|----------|-----------------|
| Mark one check as fail with a clearly labeled practice note | The app appears in Needs attention |
| Switch to another app, then switch back | Each app retains its own results |
| Reset the practice check to not run | The app leaves the filter if no other checks fail |
| Read state through the agent | Counts and notes agree with the controls |
| Close and reopen the board | Results and notes remain |
| Start a fresh session against the same worktree and reopen the board | Persisted results load without relying on chat history |

If reopening loses data, ask Copilot to diagnose the persistence path and loading behavior. Repeat the failing case after the fix; do not treat an in-memory update as proof of persistence.

Finally, ask Copilot to run the extension's relevant checks, if present, and add focused tests for state updates, invalid IDs, and persistence where appropriate. Have it explain any validation it could not run. If the extension fails to load, use `/create-canvas` to troubleshoot it and request the actual diagnostic rather than replacing it with a static page.

**Checkpoint:** Filtering works, results stay isolated by app, and reopening the canvas preserves state.

## Exercise 6 - Review and Share (~10 minutes)

1. Open the worktree diff in the Copilot app.
2. Confirm changes are limited to the new extension, its documentation, and any narrowly scoped ignore rule for local results. The original simulator and badge apps should be unchanged.
3. Check that results, screenshots, runtime downloads, caches, credentials, and machine-specific paths are not staged.
4. Ask Copilot to document how to open the board, its exposed actions, the local state path, how to reset local results deliberately, and the difference between simulator and hardware checks.
5. Commit only the reviewed extension code and documentation to your fork. Repository scope makes the code shareable; it does not make your uncommitted local results available to teammates.

For a stronger handoff check, open a clean checkout of your committed branch in the Copilot app and ask it to open the board. Follow any trust or dependency prompts deliberately. Confirm the extension works with fresh **not run** results rather than depending on files or absolute paths from your original worktree.

**Checkpoint:** A teammate can discover and use the extension without receiving your personal lab results.

## Completion Checklist

- You created a new canvas, not just used the existing simulator.
- Human controls and agent actions operate on the same validated state.
- Results survive reopening, while unknown app IDs produce explicit errors.
- Simulator observations are grounded in evidence; hardware checks remain untested.
- The extension is reviewable and shareable without committing local results.

## Resources

- [Badger/Home project and current setup](https://github.com/badger/home)
- [Badge Simulator extension](https://github.com/badger/home/tree/main/.github/extensions/badge-simulator)
- [Working with canvas extensions](https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-canvas-extensions)
- [Built-in Copilot app skills](https://docs.github.com/en/copilot/reference/github-copilot-app-reference/built-in-skills)
- [Customizing the Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app)
- [Getting Work Done with GitHub Copilot App](/labs/getting-work-done-with-copilot-app)
