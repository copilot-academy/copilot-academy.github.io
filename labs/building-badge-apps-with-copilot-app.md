---
title: "Lab: Building Badge Apps with GitHub Copilot App"
description: Build, test, and polish MicroPython apps for the GitHub Universe 2026 badge using the GitHub Copilot app and the Badger/Home Badge Simulator.
---

# Lab: Building Badge Apps with GitHub Copilot App

> **Duration:** ~75-90 minutes | **Level:** Intermediate | **Prerequisites:** Git, the [GitHub CLI](https://cli.github.com/) signed in to your account, access to GitHub Copilot, and the [GitHub Copilot app](https://github.com/features/copilot) installed and signed in. A Universe 2026 badge and a data-capable USB-C cable are optional.

## Objective

Use the GitHub Copilot app to build your own app for the GitHub Universe 2026 badge from [badger/home](https://github.com/badger/home). The badge is a hackable MicroPython device with a color display, capacitive controls, a motion sensor, case lights, an ambient light sensor, and a wireless link to nearby badges.

You will describe an idea and let Copilot write a 2026-compatible app with the **HYB26 skill** that ships with the repository. Then you'll run it in the repository's **Badge Simulator** canvas, and iterate until it is fun, polished, and ready to share. If you have a badge, you can finish by deploying to real hardware.

:::note Before you start
Badger/Home evolves quickly. Treat the repository's `README.md`, `.github/copilot-instructions.md`, and `badge/AGENTS.md` as the source of truth if anything in this lab differs.
:::

## What You'll Build

- A brand-new app under `badge/apps/<your_app>/` with `__init__.py`, an icon, and a README.
- At least one feature that uses a badge capability beyond the screen.
- Saved state that survives restarting the app.
- Evidence from the simulator: a screenshot or GIF, plus a clean `check_app` run.
- *(Optional)* The same app running on a physical badge.

Along the way, you'll learn to **invoke a repository skill on purpose** and confirm Copilot actually used it.

## Meet the HYB26 Skill

A **skill** is a folder of instructions, reference docs, and scripts that Copilot loads when a task matches it. Badger/Home includes [`hyb26-skill`](https://github.com/badger/home/tree/main/.github/skills/hyb26-skill) in `.github/skills/`. Copilot discovers it automatically in any checkout of the repository, so you don't need to install the skill separately.

The skill requires Python 3.10+ and, for hardware deployment, `mpremote`. The prompts below ask Copilot to check and install missing dependencies automatically, using an isolated virtual environment for Python packages. Approve any required installation prompts; if setup fails, Copilot should report the blocker before continuing.

When Copilot uses the skill, it:

- Follows the 2026 firmware API and the app contract: `__init__.py`, `icon.png`, and a README that passes the repository's check.
- Opens the **Badge Simulator** canvas before it implements or changes an app, then tests there first.
- Reports which checks actually ran and never calls an app hardware-verified from simulator results alone.

It also runs these bundled scripts:

| Script | What it does |
|--------|--------------|
| `scaffold_app.py` | Creates a starter app with an icon and README |
| `validate_app.py` | Runs static checks on syntax, imports, lifecycle, assets, icon, and README |
| `badge_serial.py` | Finds the badge, shows its info, and switches it into USB Disk Mode |
| `deploy_app.py` | Copies one app to the badge. It previews by default and writes only with `--write` |
| `patch_menu_icons.py` | Lets the stock badge menu show your app's icon. It previews by default |

### How to call the skill

Copilot *may* pick up the skill on its own when you mention the badge, but you'll get more consistent results by naming it in your prompt:

```text
Use hyb26-skill to ...
```

If `hyb26-skill` appears when you type `/` in the prompt box, you can also choose it there. This lab marks every prompt that should call the skill with **🧩 Skill call**.

:::tip Confirm the skill was called
After you send a skill prompt, look in the session timeline for the skill being loaded, before any files are edited. You should also see Copilot run scripts from `.github/skills/hyb26-skill/scripts/`. If neither happens, Copilot is working from general knowledge. Stop it and resend the prompt with `Use hyb26-skill` at the start.
:::

## Badge Capabilities at a Glance

These are the features you can build with. Each row lists a current app worth reading as an example.

| Capability | API (2026 firmware) | Reference app |
|------------|---------------------|---------------|
| Display (160x120, or 320x240 with `HIRES`) | `screen`, `shape`, `color`, `font`, `image` | `demos`, `gallery` |
| Capacitive controls (D-pad, Select, Back, Menu, Home) | `badge.pressed()`, `badge.held()`, `badge.released()`, `badge.touched()` | `input_test` |
| Motion sensor (accelerometer and gyroscope) | `badge.imu()`, `badge.direction()`, `badge.upside_down()` | `mona_paint`, `merge_conflict` |
| Four white case lights | `badge.caselights(...)` | `pong`, `merge_conflict` |
| Battery status | `badge.battery_level()`, `badge.is_charging()` | `settings` |
| Saved state | `from badgeware import State` | `hydrate`, `flappy_mona` |
| Badge-to-badge link | `from badgeware import link` | `pong`, `contacts` |
| Wi-Fi, using values from `secrets.py` | per-app networking | `clock`, `iss` |
| Frame timing | `badge.ticks`, `badge.ticks_delta` | `flappy_mona` |

:::caution The simulator is an approximation
The Badge Simulator runs the badge's MicroPython runtime, but it does not reproduce every hardware feature. Treat motion, case lights, the badge link, and Wi-Fi as **confirm on hardware**. Design each app so you can still try it with buttons in the simulator.
:::

## Fun App Ideas

Pick one idea for this lab, or invent your own. Ideas marked ⭐ work well in the simulator alone.

| Idea | What it does | Capabilities |
|------|--------------|--------------|
| ⭐ **Commit Streak Pet** | A pixel Mona that grows happier each day you press Select to log a commit | Saved state, sprites, frame timing |
| ⭐ **Standup Timer** | A 15-minute ring timer that pulses red in the last minute | Shapes, timing, fonts |
| ⭐ **Reaction Duel** | Wait for "GO!", then hit Select as fast as possible; keeps a best time | Input timing, saved state |
| ⭐ **Name Badge Remix** | Your handle with animated themes that cycle with Left and Right | Fonts, brushes, transforms |
| **Shake-to-Merge 8-Ball** | Shake the badge for a fortune like "LGTM" or "Needs rebase" | Motion sensor; Select as fallback |
| **Marble Maze** | Tilt to roll a marble through a maze | Motion sensor; D-pad as fallback |
| **Flip-to-Focus** | Turn the badge upside down to start a focus session, and flip it back to pause | `upside_down()`, timing, saved state |
| **Hallway Light Show** | Make the case lights pulse in patterns to the beat | Case lights, timing |
| **Badge Rock-Paper-Scissors** | Play best-of-three with a nearby badge | Badge link |
| **Low-Battery Mona** | Mona gets sleepier as the battery drops | Battery status, sprites |

## Exercise 1 - Set Up and Explore (~10 minutes)

1. Make a personal copy of [badger/home](https://github.com/badger/home) in your own GitHub account. Don't commit to or open pull requests against `badger/home`; your lab work stays in your repository.

   ```bash
   gh repo clone badger/home my-badge-apps
   cd my-badge-apps
   git remote rename origin upstream
   gh repo create my-badge-apps --private --source . --remote origin --push
   ```

   This creates `my-badge-apps` under your account and makes it the default push target. The `upstream` remote is only for pulling future updates from Badger/Home.

   Add the `my-badge-apps` folder to the Copilot app. See the [onboarding guide](/onboarding) if you need help with app setup.
2. Start a local **Interactive** session in a new worktree.
3. Confirm the skill is available, then ask it to orient you.

   **🧩 Skill call**

   ```text
   Use hyb26-skill. Check for Python 3.10+ and automatically install it using
   the platform's tools if needed. Install any missing Python dependencies in
   an isolated virtual environment that is not committed. Verify them and use
   that environment's Python and PATH for the skill's scripts. Only install
   mpremote if I deploy to hardware. Stop and report any setup failure.

   Explain what the skill does, which scripts it bundles, and its simulator-first
   workflow. Then use badge/AGENTS.md to list the reference apps I should read
   for input, motion, case lights, saved state, and the badge link. Do not use
   badge25 as a reference. Do not edit app files yet.
   ```

   Check the session timeline for the skill being loaded. If Copilot answers without loading it, see [How to call the skill](#how-to-call-the-skill).

4. Ask Copilot to open the Badge Simulator for `hydrate`. Click the badge controls, or ask Copilot to press Up and Select and capture a screenshot.

:::tip Keep the simulator visible
A hidden simulator panel pauses the app. On first open, the canvas downloads a runtime of about 6 MB. Review any approval prompt before you allow it.
:::

**Checkpoint:** You've seen the skill load, the simulator is running a real app, and you know where the reference apps are.

## Exercise 2 - Scaffold Your App (~15 minutes)

Choose an idea from the table. The examples below use **Reaction Duel**; adapt them to your idea.

**🧩 Skill call**

```text
Use hyb26-skill to build a new app called reaction_duel. Automatically check
and install any missing dependencies, using an isolated virtual environment
for Python packages and running the skill's scripts in that environment.
Verify the setup and stop if it fails. Scaffold the app with the skill's
scaffold_app.py, open it in the Badge Simulator right away, and then implement
it.

Gameplay: show "Get ready...", wait a random 1-4 seconds, then show "GO!".
Measure how many milliseconds pass before Select is pressed. Pressing early
counts as a false start. Show the result and press Select to play again.

Use the 2026 API only: set APP_DIR and chdir as documented, use run(update),
badge.pressed(BUTTON_SELECT), badge.ticks, and screen.width/height instead of
fixed sizes. Load assets once, not every frame.
```

Watch the skill's workflow in the timeline. You should see these steps in order:

1. `scaffold_app.py` creates `badge/apps/reaction_duel/` with `__init__.py`, `icon.png`, and `README.md`.
2. The Badge Simulator canvas opens for `reaction_duel` *before* the gameplay is written.
3. Copilot edits `__init__.py`, and the simulator reloads.
4. Copilot finishes by saying whether the app is running in the simulator.

If the simulator didn't open before implementation, the skill's workflow was skipped. Ask: `Follow hyb26-skill's simulator-first workflow for reaction_duel.`

Review the generated `__init__.py` before you continue. Confirm that it:

- Uses `badge.ticks` or `badge.ticks_delta` for timing rather than counting frames.
- Avoids 2025 APIs such as `io.pressed` or `screen.brush`.
- Doesn't change any other apps or `badge/secrets.py`.

**Checkpoint:** Your app appears in the simulator, and the core loop works with buttons.

## Exercise 3 - Test and Debug in the Simulator (~15 minutes)

The simulator reloads every time you save. Ask Copilot to use its actions to test your app:

```text
In the Badge Simulator, run a short script that waits for "GO!", presses
Select, and then reads the output. Report the measured time and any errors.
Then press Select early on a fresh round and confirm the false start appears.
```

Now break something on purpose. Ask Copilot to introduce a typo in a function name, or make one yourself. Then ask:

```text
Use get_output to find the last error and its badge/apps file and line.
Explain the cause and fix it. Then confirm the simulator is running again.
```

Finally, run both pre-flight checks.

**🧩 Skill call**

```text
Use hyb26-skill to validate reaction_duel: run validate_app.py with
--target emulator, then run the simulator's check_app. Fix any issues and
report which checks ran and which still need hardware.
```

`validate_app.py` runs static checks on your files, and `check_app` runs in the simulator. The skill's report should list both separately.

**Checkpoint:** You've watched an error get traced to a file and line, then fixed. `validate_app.py` and `check_app` both pass.

## Exercise 4 - Add a Badge Capability (~20 minutes)

Make your app feel like it belongs on a badge. Choose **one** of these upgrades. Start each prompt with `Use hyb26-skill to` so Copilot reads the skill's capability and hardware references before it writes code.

### Option A - Save a high score ⭐

```text
Use hyb26-skill to save the best reaction time with badgeware State under a unique key. Load it
at startup, show it on screen, and only save when a new record is set.
```

Test it by restarting the app in the simulator and checking that the best time is still there.

### Option B - Celebrate with the case lights

```text
Use hyb26-skill. When the player beats their best time, flash the four case lights for half a
second using badge.caselights, timed with badge.ticks. Turn the lights off
when the effect ends and when the app exits.
```

### Option C - Shake to start

```text
Use hyb26-skill to let the player start a new round by shaking the badge, detected with
badge.imu(), following the pattern in mona_paint or merge_conflict. Keep
Select as a fallback so the app is still playable in the simulator.
```

### Option D - Challenge a nearby badge

```text
Use hyb26-skill. Study how pong and contacts use badgeware link for pairing and messages.
Propose a minimal two-badge Reaction Duel in which both badges see "GO!"
together and compare times. Explain the design before you write code.
```

:::caution Hardware-only features
Options B, C, and D depend on hardware the simulator may not model. Confirm that the app still runs without errors in the simulator, and save the final check for real hardware.
:::

**Checkpoint:** Your app uses at least one capability beyond the screen and buttons, with a sensible fallback.

## Exercise 5 - Polish and Show It Off (~10 minutes)

```text
Polish reaction_duel: add a short title screen, choose a readable font from
the font namespace, center text using screen.measure_text, and add a simple
animation driven by badge.ticks_delta. Keep it within the RAM guidance in
badge/AGENTS.md.
```

Then capture your work:

```text
Record a few seconds of gameplay in the Badge Simulator as a GIF, and save a
screenshot. Add the screenshot to the app README after the description.
```

Check the app in the upside-down orientation as well. Ask Copilot to rotate the simulator and confirm the layout still works.

**Checkpoint:** You have a GIF of your app and a README a teammate can follow.

## Exercise 6 - Deploy and Share (~10 minutes)

### Optional: run it on a real badge

If you have a Universe 2026 badge, connect it with a data-capable USB-C cable and close any other serial tools. Only one process can use the badge's port at a time.

Ask Copilot to prepare any missing dependencies and deploy:

**🧩 Skill call**

```text
Use hyb26-skill to deploy reaction_duel to my connected badge. Check for Python
3.10+ and mpremote, and automatically install any missing dependencies. Use
an isolated virtual environment for Python packages and run the skill's tools
with that environment's Python and PATH. Verify the setup and stop with details
if it fails.

Show me the deploy_app.py dry run first and wait for my approval before using
--write. Check that the menu shows custom icons, and tell me which checks ran.
```

Once dependencies are ready, you can also use **Deploy** in the Badge Simulator for later deployments. The skill uses `badge_serial.py` to put the badge into USB Disk Mode, then previews the copy with `deploy_app.py`. It writes only after you approve, then ejects the badge so it restarts. Review the dry-run output before you approve. `secrets.py` is never copied.

On the badge, test the hardware-only features from Exercise 4, then try the app in both orientations.

### Share it

1. Review the worktree diff. Changes should be limited to `badge/apps/<your_app>/`.
2. Make sure `badge/secrets.py` is still empty and that no saved state, credentials, or recordings are staged.
3. Commit and push to your personal repository. Confirm the target first. `git remote -v` should show `origin` pointing to your account, not `badger/home`.

   ```bash
   git remote -v
   git push -u origin HEAD
   ```

4. Share your repository link or your simulator GIF to show off the app. Don't open pull requests against `badger/home` as part of this lab.

**Checkpoint:** Your app is pushed to your personal repository, contains no secrets, and is ready to demo.

## Stretch Challenges

- Build a second idea from the list, this time without help from the reference prompts.
- Ask Copilot to port a small app from `badge25/apps` to the 2026 API, using the porting table in `badge/AGENTS.md`.
- Use `run_script` and `record` to create a repeatable "demo reel" of your app.
- Use `HIRES` mode for a 320x240 version and compare its performance.

## Completion Checklist

- You invoked `hyb26-skill` explicitly and confirmed it loaded in the session timeline.
- Your app follows the 2026 structure and passes `validate_app.py` and `check_app`.
- You traced and fixed an error from the simulator output.
- Your app uses at least one badge capability, with a simulator-friendly fallback.
- You captured a screenshot or GIF and documented the app in its README.
- Your work is in your personal repository, with no secrets or runtime state committed.

## Resources

- [Badger/Home repository](https://github.com/badger/home)
- [HYB26 skill](https://github.com/badger/home/tree/main/.github/skills/hyb26-skill)
- [Badge app guide (`badge/AGENTS.md`)](https://github.com/badger/home/blob/main/badge/AGENTS.md)
- [Badge Simulator canvas](https://github.com/badger/home/tree/main/.github/extensions/badge-simulator)
- [USB serial and installation guide](https://github.com/badger/home/blob/main/hardware/USB_SERIAL.md)
- [Working with canvas extensions in the Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-canvas-extensions)
- [Getting Work Done with GitHub Copilot App](/labs/getting-work-done-with-copilot-app)
