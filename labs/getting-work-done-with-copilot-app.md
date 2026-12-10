---
title: "Lab: Getting Work Done with GitHub Copilot App"
description: Assess product launch readiness as a project manager — build a launch brief, trackers, a live dashboard, and recurring status automation with the GitHub Copilot app.
sidebar_position: 3
---

# Lab: Getting Work Done with GitHub Copilot App

> **Duration:** ~75–90 minutes (core path) | **Level:** Beginner — no coding or terminal required | **Prerequisites:** Active [GitHub Copilot subscription](https://github.com/features/copilot/plans) and the [GitHub Copilot app](https://github.com/features/ai/github-app) installed and signed in

## Objective

In this lab, you are the project manager responsible for determining whether a fictional product called **Pulse Analytics** is ready to launch. Using the **GitHub Copilot app**, you'll turn scattered cross-functional updates into a launch-readiness brief, an action tracker, a risk register, a stakeholder update, an executive go/no-go presentation, a live readiness dashboard, and a recurring weekly status report.

You are not expected to write code, open a terminal, or know what a repository is before you start. Where a term like "branch" or "pull request" matters, this lab explains it in plain language the first time it comes up.

:::note The GitHub Copilot app is evolving fast
Menu labels, panel names, and feature availability change frequently. If something on your screen looks different from what's described here, use the closest matching option — the underlying workflow stays the same. Check the [official docs](https://docs.github.com/en/copilot/how-tos/github-copilot-app) if you get stuck.
:::

---

## What You'll Create

By the end of this lab, your fictional project will have:

- A one-page **launch-readiness brief** turned into a shareable artifact
- A **living plan** with parallel workstreams and to-do items
- An **action tracker** and a **risk register**
- A **stakeholder update** and an **executive presentation**
- An optional **issue backlog** (if you connect a GitHub repository)
- An interactive **launch-readiness dashboard canvas** you design yourself
- A **recurring weekly status automation** that runs on its own

## Starter Launch-Readiness Notes

Every exercise builds on the same starting point: rough, unstructured notes from a cross-functional launch-readiness meeting. Copy the block below — you'll paste it into the app in Exercise 2.

```text
Product: Pulse Analytics
Project manager: Maya Patel
Executive sponsor: Elena Rodriguez (VP, Product)
Target launch: T+0 (dates below are relative to T+0, the production launch date;
negative numbers are days before launch, positive numbers are days after)

Launch goal:
- Release Pulse Analytics to all Business and Enterprise customers
- Give customer teams a real-time view of adoption, usage trends, and risk signals
- Reach 40% activation among eligible accounts within 60 days
- Keep launch-week support volume below 150 product-related tickets

Current status by team:
- Product says the core experience is complete, but two launch requirements are
  still marked "needs decision"
- Engineering has three open defects: one severity 1 dashboard-loading issue and
  two severity 2 export issues
- Marketing drafted the announcement, landing page, and customer email, but final
  screenshots are blocked on the release candidate
- Sales enablement has a draft pitch deck; training for account teams is not scheduled
- Support has named launch coverage, but troubleshooting guidance is incomplete
- Legal approved the product name but has not approved the data-retention language
- Security review is complete with one medium-severity follow-up due before launch
- Finance approved pricing, but the billing-system configuration is not validated

Readiness milestones:
- Release candidate available: T-20
- Internal dogfood complete: T-15
- Sales and support training: T-12 to T-8
- Go/no-go review: T-5
- Production launch: T+0
- Executive launch review: T+7

Known risks and open questions:
- Can the severity 1 loading defect be fixed and retested before go/no-go?
- Who owns final approval of the data-retention language?
- Billing validation has no confirmed owner
- Support needs the troubleshooting guide at least five business days before launch
- Customer email timing conflicts with another major product announcement
- No rollback communication template exists yet

Notes from the readiness meeting:
- Elena wants a simple red/yellow/green view, not a 20-page status deck
- Engineering believes T+0 is achievable if scope does not change
- Marketing needs a firm screenshot date by Friday
- Sales leadership wants confirmation that demo accounts will be ready for training
- The team has not agreed on the exact go/no-go criteria
```

:::tip Make it your own
Feel free to substitute your own real (or realistic) project notes instead. Every exercise below still applies — just swap in your project's names, dates, and risks.
:::

## Exercise 1 — Install, Sign In, and Connect a Local Folder

### 1.1 Install and sign in

:::tip Start with the onboarding guide
If you need setup help, open the [Copilot onboarding guide](/onboarding) and complete the GitHub Copilot app installation and sign-in step. The GitHub CLI and Copilot CLI steps are optional for this lab.
:::

1. Visit the [GitHub Copilot app download page](https://github.com/features/ai/github-app) and install the app for your platform.
2. Open the app and click **Sign in to GitHub**.
3. If prompted, choose a Copilot plan (or configure your own model provider) and complete onboarding.

### 1.2 Connect a local folder from a new session

All work in this lab happens in **sessions**. A session starts in a connected GitHub repository, a cloned repository, or simply a local folder on your computer — you do not need an existing codebase to follow this lab.

1. Click the **+** button in the sidebar next to **Sessions**.
2. Under **Start session in**, choose **Open local folder**.
3. In the folder picker, create a new empty folder:
   - **macOS:** Navigate to Documents, click **New Folder**, name it `product-launch-readiness`, and click **Open**.
   - **Windows:** Navigate to Documents, click **New folder**, name it `product-launch-readiness`, select it, and click **Select Folder**.
4. Confirm that `product-launch-readiness` is selected under **Start session in**. Leave the new-session page open — you'll send your first prompt from it in Exercise 2.

:::note What about Projects?
The sidebar also has a **Projects** section, a preview feature that lets Copilot coordinate a broader goal across several sessions and repositories. This lab doesn't use Projects — every exercise runs in a session started in the `product-launch-readiness` folder.
:::

:::note Repository, in plain language
A **repository** is just a tracked folder — GitHub remembers every version of every file inside it, plus who changed what and when. You don't need one to complete the core exercises in this lab; a plain local folder works fine.
:::

### ✅ Checkpoint

You're signed in and the `product-launch-readiness` folder is connected — a local folder is enough to continue.

## Exercise 2 — Kick Off Your First Session, Then Tour the App

The fastest way to learn this app is to start an agent working immediately, then explore the interface while it's busy — you are never just staring at a blank screen.

### 2.1 Start a launch-readiness brief session

1. On the new-session page from Exercise 1 (or click **+** next to **Sessions** again), make sure **Start session in** is set to `product-launch-readiness`.
2. Below the prompt box, set **Environment** to **This computer**. If a **Workspace** dropdown appears, choose **Current checkout**. This is the **local setup** used throughout the lab: every session works directly in the `product-launch-readiness` folder so each artifact remains available to later sessions.
3. From the mode dropdown below the prompt box, choose **Interactive**. You'll compare all three modes in Exercise 3.
4. In the model picker, choose **Copilot Fusion** with **Standard** effort. This is a routine summarization task, so Fusion can route it to a single efficient model.
5. Paste the following prompt, followed by the full launch-readiness notes block from above. Paste both together as one message; use **Shift+Enter** for a new line and **Enter** to send.

```text
Act as a project manager preparing for a go/no-go review. Turn these rough
launch notes into a concise, one-page readiness brief with sections for Launch
Goal, Success Measures, Readiness by Team, Milestones, Open Decisions, and Top
Risks. Include an overall Red, Yellow, or Green status with a short rationale.
Save it as launch-readiness-brief.md in this folder, then open the brief in the
session side panel so I can review it.

<paste your launch-readiness notes here>
```

6. Send the prompt. The agent starts working right away — leave it running. If it proposes a plan instead, approve the plan so it can create the file.

### 2.2 Tour the interface while it works

While the session runs in the background, explore the sidebar:

- **Sessions** — every active or past agent session, grouped by repository or folder. A session can work in your local folder, in a separate worktree, or in a cloud sandbox, depending on the **Environment** and **Workspace** you choose.
- **Chats** — a conversation-only mode with no dedicated workspace behind it. Good for brainstorming or asking quick questions before you commit to a task.
- **Issues** and **Pull requests** — browse tracked tasks and proposed changes in your GitHub repositories. You can also ask the agent to open a relevant list beside your session.
- **Automations** — recurring or scheduled tasks you set up once and run again and again (you'll build one in Exercise 10).
- **Customize** — where you manage skills, MCP servers, plugins, custom agents, and canvases (you'll tour this in Exercise 9).

Click back into your running session and open the side panel. Ask the agent to open `launch-readiness-brief.md` there; if it doesn't open the file automatically, use the side panel's **file tree** to open it. Depending on the task, you may also see the **plan**, a running **to-do list**, and a summary of **changes** the agent is making — all live, updating as the agent works.

:::note What's a worktree?
When an agent works inside a connected GitHub repository, it can use an isolated copy called a **worktree**, tied to its own **branch** (a parallel line of changes). That is useful for independent work you want to review before combining. For the core path in this lab, you selected **This computer** and **Current checkout** so each session keeps using the same files in `product-launch-readiness`.
:::

:::warning Can't find a file from an earlier exercise?
Check the session's **Environment** and **Workspace**. If the agent says it cannot find `launch-readiness-brief.md`, start a new session in `product-launch-readiness` with **This computer** and **Current checkout** rather than a new worktree or the cloud.
:::

### ✅ Checkpoint

Your first session produced a `launch-readiness-brief.md` file, and you've located Sessions, Chats, Issues, Pull requests, Automations, and Customize in the sidebar.

## Exercise 3 — Chat vs. Session, and Session Modes

### 3.1 Compare Chat and Session

Open **Chats** and start a new chat with this self-contained prompt:

```text
Pulse Analytics targets a T+0 launch. A severity 1 defect is still open,
legal language is awaiting approval, billing validation has no owner, and
support documentation is incomplete. What's the single biggest threat to a
successful launch? Talk it through with me without creating files.
```

Notice that a chat is conversational — no plan, no file changes, and no dedicated workspace containing `launch-readiness-brief.md`. That is why the prompt includes the facts it needs. Use a session when the agent must read or update files.

### 3.2 Choose a session mode

Every session runs in one of three modes, selectable from a dropdown near the prompt box:

| Mode | What happens |
|------|---------------|
| **Interactive** | You and the agent work together — it proposes changes and waits for your input before proceeding. |
| **Plan** | The agent drafts a plan first. You review and approve it before any work happens. |
| **Autopilot** | The agent works fully on its own — including running tools and iterating — without waiting for your input at each step. |

For project-coordination work like this lab, **Plan** mode is usually the sweet spot: you stay in control of direction without approving every small step.

### 3.3 Choose a Copilot Fusion effort level

The model picker is separate from the session mode. This lab uses [**Copilot Fusion**](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/models/copilot-fusion) for every task. Instead of picking a specific model, you pick Copilot Fusion and an **effort level**; Fusion then selects the models, reasoning effort, and execution pattern (single model, cascade, or critique) for each prompt.

| Task | Recommended effort level |
|------|--------------------------|
| Summaries, trackers, short updates, and issue drafts | **Fusion Standard** |
| Complex planning, custom canvas creation, or several connected deliverables | **Fusion High** |
| Tasks needing the deepest possible reasoning (not required in this lab) | **Fusion Max** |

Use **Standard** unless the task clearly needs deeper reasoning. Higher effort levels may add review steps, which take longer and use more AI credits. When a response finishes, hover over the effort level name below it to see which models were used.

:::note Model availability
Copilot Fusion and its effort levels depend on your Copilot plan and organization policy. If **Fusion Max** is missing, one of the models it needs may be disabled. If Copilot Fusion isn't listed at all, choose any available model and continue.
:::

### ✅ Checkpoint

You can explain the difference between a chat and a session, what each session mode does, and when to use Fusion Standard versus Fusion High.

## Exercise 4 — Plan the Launch as Parallel Workstreams

### 4.1 Start a Plan-mode session

Start a **new session** in the `product-launch-readiness` folder:

1. Use the local setup (**This computer**, **Current checkout**) so it can read `launch-readiness-brief.md`.
2. Set the mode to **Plan**.
3. Select **Copilot Fusion** with **High** effort.
4. Use this prompt:

```text
Using launch-readiness-brief.md, organize the work required before the go/no-go
review into parallel readiness workstreams. Include Product and Engineering,
Marketing and Sales, Support and Enablement, and Legal, Security, and Billing.
For each workstream, list the owner, exit criteria, unresolved decisions, and
concrete deliverable. Propose a plan before doing anything else.
```

### 4.2 Review the living plan

The agent proposes a plan with steps and, usually, a running to-do list. This list is **live** — as work happens, items update from pending to in-progress to done, right in the side panel.

Review the proposed workstreams (for example: action tracker, risk register, stakeholder update, executive summary), or ask the agent to adjust the plan:

```text
Combine "stakeholder communication" into a single workstream instead of two
separate ones, then show me the updated plan.
```

For this lab, the Plan session produces a reusable handoff instead of implementing the work itself:

1. Choose the option to exit Plan mode without implementation.
2. Switch the same session to **Interactive**.
3. Use this prompt:

```text
Save the reviewed plan as launch-readiness-plan.md. Preserve the workstreams,
owners, exit criteria, dependencies, open decisions, and deliverables.
Do not create the deliverables yet.
```

:::note Why separate planning from execution?
You could continue in the same session in your own work. This lab starts a new session in Exercise 5 to demonstrate a common project-manager handoff: one session creates an agreed plan, and another executes from the saved brief and plan without losing context.
:::

### ✅ Checkpoint

You have a reviewed plan saved as `launch-readiness-plan.md`. The planning session also remains available in the sidebar for reference.

## Exercise 5 — Produce Your First Artifacts

Different pieces of a launch call for different formats. Ask for documents, spreadsheets, or slide-style outputs directly — if your app version includes built-in document, spreadsheet, or presentation work surfaces, the agent opens the artifact right there for you to review and edit alongside it.

### 5.1 Start a new Interactive session

Start a **new session** in `product-launch-readiness`, use the local setup (**This computer**, **Current checkout**), set the mode to **Interactive**, and select **Copilot Fusion** with **Standard** effort. This session can read both `launch-readiness-brief.md` and `launch-readiness-plan.md`, demonstrating a clean handoff from planning to execution.

### 5.2 Create an action tracker

```text
Create a launch-readiness action tracker with columns: Readiness Area, Action,
Owner, Due Date, Status, Blocker, and Go/No-Go Impact. Populate it from
launch-readiness-brief.md and launch-readiness-plan.md, then save the reusable
source as action-tracker.csv. If an editable spreadsheet surface is available
in the app, open the same tracker there too.
```

:::tip Spreadsheet not available?
If your app doesn't yet support an in-app spreadsheet surface, a plain `.csv` file opens fine in any spreadsheet program and works just as well for this lab.
:::

### 5.3 Create an executive presentation

```text
Draft a five-slide executive go/no-go presentation for Pulse Analytics:
launch goal and success measures, readiness by team, critical path, top risks,
and decisions or asks for the executive sponsor. Save the reusable source as
executive-summary.md with one heading per slide. If an editable presentation
surface is available in the app, open the same content there too.
```

Use the side panel's **file tree** to open either file. You can also open the `product-launch-readiness` folder directly in Finder or File Explorer.

### ✅ Checkpoint

You have an action tracker and an executive summary, in whichever format your app supports — spreadsheet and slides if available, CSV and markdown if not.

## Exercise 6 — Build a Custom Launch Dashboard Canvas

A **canvas** is a shared, interactive surface both you and the agent can work in — not just a chat reply. Canvases can represent a plan, a kanban board, a markdown document, a spreadsheet, a dashboard, and more. Once created, a canvas opens in the app's side panel and stays there for you to keep using.

### 6.1 Create the canvas

1. Start a **new Interactive session** in `product-launch-readiness`.
2. Use the local setup (**This computer**, **Current checkout**).
3. Select **Copilot Fusion** with **High** effort. Building a canvas is a larger task because the agent creates an interface and its actions.
4. Use the `/create-canvas` skill:

```text
/create-canvas Create a Pulse Analytics launch-readiness dashboard for a
project manager. Show an overall Red, Yellow, or Green status at the top and
readiness cards for Product and Engineering, Marketing and Sales, Support and
Enablement, and Legal, Security, and Billing. Each card should show its owner,
status, exit criteria, and blockers. Add sections for top risks and open
go/no-go decisions. Give me controls to change a readiness status, add a risk,
and record a decision, plus matching agent actions so you can update the same
data when I ask you to.
```

5. When prompted, choose a scope for the canvas:
   - **Repository scope** (`.github/extensions`) — shared with your team, saved in the folder or repository.
   - **User scope** (`~/.copilot/extensions`) — personal, stored only on your machine.

   For a solo run of this lab, user scope is simplest.

:::note If canvas creation is unavailable
Ask the agent to create `launch-readiness-dashboard.md` with the same overall status, readiness-area table, risks, and open decisions. Continue the lab with that file, and omit references to the dashboard canvas from later prompts.
:::

### 6.2 Iterate on the canvas

Once the canvas opens, try a control directly (for example, change **Support and Enablement** to Yellow), then ask the agent to react to your change:

```text
I changed "Support and Enablement" to Yellow on the dashboard. Update
action-tracker.csv with the missing troubleshooting-guide action, and add a
high-impact risk for support documentation not being ready five business days
before launch.
```

Ask for one more revision to see how canvases evolve over time:

```text
Add a count showing how many readiness areas are Green, Yellow, and Red, and
make the unresolved go/no-go decisions visually prominent.
```

:::note Canvases are bidirectional
You can click controls on the canvas and the agent picks up the change; the agent can update the canvas while it works and you'll see it happen live. That's what makes a canvas different from a static document — it's a shared surface, not a one-way report.
:::

### ✅ Checkpoint

You have either a working launch-readiness dashboard canvas with human and agent controls, or a `launch-readiness-dashboard.md` fallback that keeps the rest of the lab unblocked.

## Exercise 7 — Produce the Remaining Artifacts (and Try Fleet)

Real launches need several documents moving at once. Complete the reliable local path first, then try Fleet if your app and repository support it.

### 7.1 Complete the local-first path

Start a **new session** in `product-launch-readiness`, use the local setup (**This computer**, **Current checkout**), and set the mode to **Autopilot**. Select **Copilot Fusion** with **High** effort, because this task coordinates several connected artifacts. Then use:

```text
Using launch-readiness-brief.md, launch-readiness-plan.md, and the files already
in this folder:
1. Create risk-register.csv with Risk, Likelihood, Impact, Owner, Mitigation,
   Trigger, and Go/No-Go Impact.
2. Create stakeholder-update.md addressed to Elena Rodriguez, covering the
   overall readiness status, progress since the readiness meeting, decisions
   needed, and risks requiring executive attention.
3. Refresh executive-summary.md with a clear current recommendation: Go,
   Conditional Go, or No-Go.
4. Update the dashboard canvas, or launch-readiness-dashboard.md if the canvas
   was unavailable.

Keep every reusable source file in the root of the product-launch-readiness folder.
```

Open the new files from the side panel's file tree and review them.

### 7.2 Optional: see parallel execution with Fleet

Fleet creates multiple agent sessions for separate workstreams. It is easiest to demonstrate with a Git repository containing copies of the launch-readiness files because each session can use its own working tree and branch while still seeing the source artifacts.

1. Check **Settings > Experimental Flags** for **Agent tools / Fleet mode**, if your app still places Fleet behind a flag.
2. Start a session in a Git repository that contains copies of `launch-readiness-brief.md`, `launch-readiness-plan.md`, `action-tracker.csv`, and `executive-summary.md`. Do not use an unrelated empty practice repository. If you do not have a Git repository with these files, skip this optional exercise.
3. In that session, confirm the files appear in the side panel's file tree.
4. Select **Copilot Fusion** with **High** effort for the orchestrating session.
5. In Plan mode, approve the plan with **Approve and implement with Fleet** if that option appears. You can also type `/fleet` inside the active session:

```text
/fleet Review the launch materials and produce independent drafts for:
an action-tracker quality review, a risk challenge, a stakeholder-message
critique, and an executive-summary critique.
```

Watch the sessions appear in the sidebar and switch between them to inspect progress. These drafts are an optional demonstration; the canonical files used by the rest of the lab remain in your local folder from Exercise 7.1.

### ✅ Checkpoint

You have a risk register, a stakeholder update, and a refreshed executive summary in the local folder. If Fleet was available, you also observed several isolated agents working in parallel.

## Exercise 8 — Review Outputs and Connect to GitHub (Optional)

### 8.1 Review the launch materials in the side panel

Return to your `product-launch-readiness` session and open the side panel's **file tree**. Open `action-tracker.csv`, `risk-register.csv`, and `executive-summary.md` to review the launch actions, risks, and go/no-go recommendation. If you created a dashboard canvas, open it too.

These materials are available in your local folder; you don't need a GitHub repository for this review.

### 8.2 Optional: connect a GitHub repository for issues and pull requests

:::important Prerequisites for this step
This part requires a GitHub repository that you have write access to and that contains `action-tracker.csv`. If your repository does not contain the launch artifacts, copy them from the local `product-launch-readiness` folder into the repository folder with Finder or File Explorer, then confirm they appear in the app's file tree. If you don't have a suitable repository, skip to the fallback below — it produces an equivalent artifact without GitHub.
:::

If you do have a repository connected:

Start a new **Interactive session** in that repository, select **Copilot Fusion** with **Standard** effort, then use:

```text
Create one GitHub issue per launch-readiness action that is blocked or does
not have an owner assigned, using the repository's default issue template if
one exists. Include the readiness area and go/no-go impact in each issue.
```

After the agent creates the issues, ask it to open the relevant list beside your session. Replace the placeholder with your repository's owner and name:

```text
Open the issues for <owner>/<repository> in the side panel so I can review
the launch-readiness issues we just created.
```

Find an issue in the list and open it to review its details. To work on it in a separate session, choose **New session** from the issue detail view.

**Local fallback (no GitHub repository required):**

Start a new **Interactive session** in `product-launch-readiness`, use the local setup (**This computer**, **Current checkout**), select **Copilot Fusion** with **Standard** effort, then use:

```text
Create an issue-backlog.md file listing every blocked or unowned
launch-readiness action as a checklist item. Include a title, readiness area,
short description, go/no-go impact, and suggested owner.
```

### ✅ Checkpoint

You've reviewed the launch materials in the side panel and have either a set of GitHub issues or a local `issue-backlog.md` — both represent the same underlying idea.

## Exercise 9 — Tour Customize

Click **Customize** in the sidebar. This is where you discover and manage everything that extends the app:

- **Skills** — folders of instructions and resources the agent loads for specialized tasks (like `/create-canvas`, which you already used).
- **MCP servers** — connections to external tools and data sources (for example, a project-tracking or calendar tool).
- **Plugins** — bundles that can include skills, MCP servers, and canvases together.
- **Custom agents** — specialized agent configurations tailored to specific kinds of work, selectable from the agent picker or with `/agent`.
- **Canvas** — featured canvases you can install, plus an **Installed** view showing the dashboard canvas you built in Exercise 6.

Click through each tab briefly. You don't need to install anything new to finish this lab — this exercise is about knowing where to come back when you need a specialized tool later.

### ✅ Checkpoint

You've located Skills, MCP servers, Plugins, Custom agents, and your installed canvas under Customize.

## Exercise 10 — Automate a Weekly Launch Status

**Automations** let you save a recurring agent task and have it run on a schedule or on demand, without you starting it by hand each time. They're separate from your folder's actual files and separate from GitHub Actions or other CI-style workflows — an automation is simply a saved prompt with a trigger attached.

### 10.1 Create the automation

1. Open **Automations** in the sidebar and click **New automation**.
2. Name it `Weekly Pulse Analytics Launch Readiness`.
3. Set the trigger to **Weekly** and choose a day and time.
4. Select **Copilot Fusion** with **Standard** effort. The recurring report is focused and doesn't need extra review steps.
5. In the prompt box, enter:

```text
Review the launch-readiness brief, action tracker, risk register, executive
summary, stakeholder update, and readiness dashboard in this folder, whatever
formats they use. Write a project-manager weekly update with: overall Red,
Yellow, or Green status; changes since the last update; readiness by team;
critical risks; decisions needed; and actions due before the go/no-go review.
Save it as weekly-status.md in the root of the product-launch-readiness folder,
overwriting the previous version.
```

6. Leave **Run in the cloud** off for the core path and select the same local `product-launch-readiness` folder used in the earlier exercises.
7. Open the dropdown next to **Create** and choose **Create and run** so you see a result immediately instead of waiting for next week.

### 10.2 Inspect and refine the output

Open `weekly-status.md` from the side panel's file tree, or reveal the `product-launch-readiness` folder in Finder or File Explorer. If the tone or structure isn't right, open the saved automation for editing and append these constraints to its prompt:

```text
Make the weekly status shorter — no more than 150 words — and always start
with the overall readiness status: Green, Yellow, or Red. End with the most
important decision required before the go/no-go review.
```

Save the automation, then click the **play** button on its card to confirm the refined version.

### ✅ Checkpoint

You have a saved weekly automation that has already produced one `weekly-status.md`, and you've refined its prompt at least once.

## Exercise 11 — Optional: Cloud Automation for a Connected Repository

:::important Prerequisites
Cloud automations require: a private or internal GitHub repository (not a plain local folder), write access to that repository, the Copilot cloud agent enabled for it, and your organization allowing cloud agent automations. If any of these aren't in place, stay with the local automation from Exercise 10 — it covers the same core skill.
:::

If you have a connected repository that meets the prerequisites above, you can let the same kind of automation run in the cloud instead of on your machine:

1. Open your automation (or create a new one) and enable **Run in the cloud**.
2. Choose only the tools the task actually needs, following least privilege — for a status report, read access is usually enough; avoid granting write or pull-request tools unless the automation needs to create something.
3. Save and run it once to confirm the result.

:::warning Know what you're turning on
A cloud automation keeps running even when your computer is off, and each run consumes **Actions minutes** and **AI credits** billed to you or your organization. Session logs are visible to other collaborators with access to the repository. Review these costs and visibility implications with your team before enabling cloud automations broadly.
:::

### ✅ Checkpoint (optional)

If you completed this exercise, you have a cloud-run version of your weekly status automation. If you skipped it, your local automation from Exercise 10 already satisfies the core lab.

## Exercise 12 — Safety, Approvals, and Session Management

A few habits keep multi-session, multi-artifact work under control:

- **Review before you approve.** In Plan mode, read the proposed plan before approving it — this is your main safety checkpoint before an agent starts making changes.
- **Scope automations narrowly.** Grant only the tools an automation needs, especially for cloud automations that can run unattended.
- **Use Manage sessions.** Search, filter, and archive sessions and chats you're done with, so your sidebar stays readable as your work grows.
- **Archive, don't delete, when in doubt.** Archiving a chat or session keeps its history available if you need to reference it later.
- **Understand what is shared.** A repository-scoped canvas can be committed with the repository. An automation is private to its creator, but cloud automation sessions and logs are visible to collaborators who can access the repository.

### ✅ Final Checkpoint

You've run an entire product launch-readiness workflow as a project manager — scattered team updates to a readiness brief, coordinated plan, decision artifacts, dashboard, GitHub-aware follow-up, and recurring executive status automation — without writing code.

---

## Quick Reference

### Sidebar Areas

| Area | What it's for |
|------|----------------|
| Sessions | Persistent agent workspaces; choose local, working-tree, or cloud execution |
| Chats | Conversation-only, no dedicated workspace |
| Issues / Pull requests | Browse GitHub issues and proposed changes; ask the agent to open a relevant list beside your session |
| Automations | Saved recurring or on-demand agent tasks |
| Customize | Skills, MCP servers, plugins, custom agents, canvases |

### Session Modes

| Mode | Autonomy |
|------|----------|
| Interactive | Agent proposes, waits for your input at each step |
| Plan | Agent proposes a full plan first; you approve before it runs |
| Autopilot | Agent works fully on its own until done |

### Copilot Fusion Effort Levels

| Task size | Effort level |
|-----------|--------------|
| Routine, focused task | Fusion Standard |
| Complex plan, canvas, or multi-artifact task | Fusion High |

### Canvas Scopes

| Scope | Location | Visibility |
|-------|----------|------------|
| Repository | `.github/extensions` | Shared with your team, saved in the repository |
| User | `~/.copilot/extensions` | Personal, this machine only |

### Automation Triggers

| Trigger | Runs when |
|---------|-----------|
| Manual | You start it yourself |
| Hourly / Daily / Weekly | On a schedule you choose |
| CRON (local only) | A custom schedule expression |
| Issue / Pull request (cloud only) | A matching repository event occurs |

### Useful Prompts

| Goal | Prompt starter |
|------|-----------------|
| Turn updates into a readiness brief | "Turn these team updates into a one-page launch-readiness brief with..." |
| Build a readiness dashboard | `/create-canvas Create a launch-readiness dashboard for...` |
| Parallelize work | `/fleet Review these materials and produce ... in parallel` |
| Recurring report | "Review [files] and write a short weekly status update..." |

## Related Resources

- [About the GitHub Copilot app](https://docs.github.com/en/copilot/concepts/agents/github-copilot-app)
- [Getting started with the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/getting-started)
- [Working with agent sessions in the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions)
- [Working with canvas extensions in the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-canvas-extensions)
- [Managing issues and pull requests with the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/managing-issues-and-pull-requests)
- [Using automations in the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/using-automations)
- [Customizing the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app)
