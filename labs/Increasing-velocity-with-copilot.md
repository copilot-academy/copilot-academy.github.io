---
title: "Lab: Increasing velocity with Copilot — Memory, Automations, and Cloud Sandboxes"
description: Build a more resilient Copilot experience in the Copilot app — keep knowledge with Copilot Memory, keep work running with automations, and run sessions in cloud sandboxes.
sidebar_position: 6
---

# Lab: Increasing velocity with Copilot — Memory, Automations, and Cloud Sandboxes

> **Duration:** \~30 minutes | **Level:** Intermediate | **Prerequisites:** An eligible paid [GitHub Copilot subscription](https://github.com/features/copilot/plans), the [GitHub Copilot app](https://github.com/features/ai/github-app), and write access to your copy of [Octocat Supply](https://github.com/copilot-academy/octocat_supply)

## Objective

A resilient Copilot experience doesn't depend on you repeating context or remembering to start routine work. In this lab, you'll use the GitHub Copilot app to:

- **Keep knowledge** with Copilot Memory: one repository fact and one user-level preference.
- **Keep work moving** with an issue-triage automation that reviews new issues and suggests next steps.
- **Reuse an existing workflow** by adapting the daily repository activity summary into a shared automation.
- **Run work off your machine** in a Copilot cloud sandbox, then check on it and steer it from github.com.

:::note These features are evolving fast
If something differs from this lab, check the [Copilot Memory documentation](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory), [Using automations in the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/using-automations), and [About cloud sandboxes](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/about-cloud-sandboxes).
:::

---

## What You'll Build

| Part | Time | Result |
|------|------|--------|
| Exercise 1 — Check settings | ~2 min | Memory allowed for you and your repository |
| Exercise 2 — Repository fact | ~4 min | One verified fact and a fresh-session check |
| Exercise 3 — User preference | ~3 min | One workflow preference and a fresh-session check |
| Exercise 4 — Issue triage | ~5 min | An issue-opened automation that suggests triage without changing the issue |
| Exercise 5 — Workflow conversion | \~5 min | A daily activity-summary automation adapted from an agentic workflow |
| Exercise 6 — Cloud sandbox | ~8 min | Issue #4 test work running in a cloud sandbox, steered from github.com |
| Finish — Review and clean up | ~2 min | Memories verified, automations and cloud sessions kept or removed on purpose |

These are hands-on estimates; cloud runs may take longer to finish.

Before starting, use an existing **disposable private or internal copy** of [copilot-academy/octocat_supply](https://github.com/copilot-academy/octocat_supply) with write access. The source repository is public and cloud automations are unavailable there. If you need a copy, see [Duplicating a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/duplicating-a-repository); setup is not included in the 30 minutes.

For Exercises 4 and 5, your copy must also have issues and Copilot cloud agent enabled, and any applicable organization policy must allow cloud automations. For Exercise 6, the **Copilot in the cloud** policy must allow cloud sessions, and you need repository admin access to view its internet access settings. If you don't have access to an eligible copy, review the exercises without creating automations or issues.

## Exercise 1 — Check Memory Settings (~2 min)

Open your Octocat Supply copy in the GitHub Copilot app and start a session there. Use this copy throughout the lab, not the public source repository. Then check:

1. **Your account:** In GitHub settings, open **Copilot → Features → Copilot Memory** and enable user-level preferences. On Copilot Business or Enterprise, an administrator must allow this.
2. **Your repository:** In the repository, open **Settings → Copilot → Memory** and confirm repository facts are allowed. An organization or enterprise policy may control this.
3. **Billing:** If you have Copilot licenses from more than one organization or enterprise, select a default billing entity in your account settings.

:::note Where to manage memories
The Copilot app can create memories, but it has no screen to view or delete them. Use the repository's **Settings → Copilot → Memory** page for repository facts and [personal Copilot Memory settings](https://github.com/settings/copilot/memory) for user-level preferences. The app's per-project **Memory** setting is separate from both.
:::

### ✅ Checkpoint

Memory is allowed for your account and your Octocat Supply copy.

## Exercise 2 — Add a Repository Fact (~4 min)

### 2.1 Choose a durable fact

In your app session, look at `api/src/repositories/suppliersRepo.ts`, `api/src/repositories/suppliersRepo.test.ts`, and `api/package.json`. The test sits beside its source, and the API uses Vitest. Verify these details in your copy before saving the fact. Check repository Memory settings first so you don't add a duplicate; avoid temporary task details and sensitive information.

### 2.2 Ask Copilot to remember it

Send this prompt:

```text
Remember for this repository: API tests live next to the source they cover (`api/src/repositories/suppliersRepo.test.ts` is the example), and we use `vitest run` for a single, non-watch test run. Verify and cite `api/src/repositories/suppliersRepo.test.ts` and `api/package.json` before saving; if they are missing or contradict the fact, stop and explain. Confirm whether it was saved. Do not edit repository files or use CLI imports.
```

If Copilot asks about scope, choose **repository-level**.

### 2.3 Verify and test it

1. Open the repository's **Settings → Copilot → Memory** page and confirm the fact and citations appear. A response from Copilot is not proof the memory was stored.
2. Start a fresh session in the same repository and ask:

```text
I am adding tests for `api/src/repositories/productsRepo.ts`. Where should the test file go, and what command runs it once? Cite your sources and say whether you used Copilot Memory. Afterwards, run a test following the instructions.
```

Check that the proposed test is `productsRepo.test.ts` beside `productsRepo.ts` and that the command runs Vitest once from `api/`. If the fact wasn't stored, check the repository Memory setting, your write access, and any organization policy.

### ✅ Checkpoint

Your repository settings show the fact you chose, and you tried a related question in a fresh session.

## Exercise 3 — Add a User-Level Preference (~3 min)

### 3.1 Choose a workflow preference

Now let's add a memory that will cover all your work being done with GitHub Copilot. For example, you might want code-change summaries to list changed files before explaining the changes. Check [personal Copilot Memory settings](https://github.com/settings/copilot/memory) first so you don't add a duplicate.

In a Copilot app session, replace run this prompt:

```text
Across all my projects, remember this workflow preference: when summarizing code changes, list the changed files before explaining the changes. Save it as a user-level memory, not a repository fact. Confirm whether it was saved. Do not edit repository files or use CLI imports.
```

If Copilot asks you to approve the scope, approve it only as a **user-level preference**.

### 3.2 Verify and test it

1. Open [personal Copilot Memory settings](https://github.com/settings/copilot/memory) and confirm the preference appears.
2. Start a fresh session and ask without repeating the preference:

```text
What is my preferred workflow for code-change summaries? Say whether you used Copilot Memory. Do not edit files or run commands.
```


### 3.3 Know the difference

| | Repository fact | User-level preference |
|---|---|---|
| Applies to | One repository, shared with collaborators | You, across projects |
| Manage it in | Repository **Settings → Copilot → Memory** | [Personal Copilot Memory settings](https://github.com/settings/copilot/memory) |

Memories are context Copilot retrieves when relevant, not guaranteed rules. Use custom instructions for guidance you want applied consistently. Unused memories expire after 90 days by default, and asking Copilot to "forget" a memory does not delete it — delete it in settings.

### ✅ Checkpoint

You verified a user-level preference and can explain how it differs from the repository fact.

## Exercise 4 — Triage New Issues with an Automation (~5 min)

Memory keeps knowledge between sessions. **Automations** run a saved task on a schedule or in response to a repository event. You'll prompt Copilot to create a **shared cloud automation** owned by the repository, then check its configuration in the app. It will review new issues and suggest a type, labels, and severity without changing the issue.

:::important Before you create it
Use a private or internal repository that meets the prerequisites above. Shared automations belong to the repository, use Copilot's identity for GitHub actions, and charge AI credits to the repository owner. GitHub Actions minutes are also billed to the repository owner. In an organization-owned repository, the organization must allow cloud-agent usage billed to the organization. Everyone with read access can see the automation and its runs. Don't include secrets. If you can't use shared cloud automations, read through the steps and skip creation.
:::

### 4.1 Ask Copilot to create the automation

Open a Copilot app session for your disposable Octocat Supply copy and enter:

```text
Create a shared cloud Copilot Automation named "Issue Triage Assistant" in
this repository. It must belong to the repository, not be a personal automation.

Trigger it when an issue is opened by a person with write access. Each run
should review the new issue against any repository triage guidance and suggest
an issue type, available labels, and severity, with brief reasoning. If guidance,
issue types, or labels are missing, say so. Report suggestions only.

Grant only the tools needed to read the issue and repository guidance. Do not
grant tools that change issues or repository files, or external MCP tools.
Do not edit files or issues during setup, and do not run the automation.

Show me the proposed trigger, tools, ownership, and enabled state, and ask for
approval before creating or enabling it. Explain anything you cannot configure.
Once saved, confirm its name, repository, Shared type, trigger, tools, and
enabled state, and link to it.
```

Review the proposal before approving creation. Do not approve a personal automation as a substitute. Copilot's response alone is not proof that the automation was saved.

### 4.2 Check the saved automation in the app

Open **Automations** in the app and select `Issue Triage Assistant`. Confirm:

- **Repository and type:** Your disposable repository and **Shared**, not Personal.
- **Trigger:** **Issue opened**, with **Only people** and **Require write access to trigger**.
- **Tools and prompt:** Read access only, suggestions rather than issue updates, and no external MCP tools.
- **Run controls:** The enabled state matches what you approved. Review the available **AI credit limits** before enabling it.

If anything differs, correct it before enabling or testing. If you cannot configure shared ownership or read-only tools, stop and record the blocker.

### 4.3 Test and review the run

1. On GitHub, open your Octocat Supply copy, select **Issues**, and choose **New issue**.
2. Enter this title:

   ```text
   Checkout button does not respond on mobile
   ```

3. Enter this body and submit the issue:

   ```markdown
   ## Problem

   On mobile, tapping 'Place order' on the React checkout page does not
   submit the order or show a confirmation.

   ## Reproduction

   1. Open the frontend at a 390px viewport.
   2. Add a product to the cart.
   3. Open checkout and tap 'Place order'.

   ## Expected

   The order is submitted and a confirmation appears.
   ```

The new issue should trigger the automation; a run can take a minute to start. This is a sample issue for the exercise, not a claim that you reproduced the problem.

Open **Automations**, select the run, and inspect its output and log. Compare the suggested type, labels, and severity with the issue and repository guidance. Confirm that the issue was not changed. If the run is pending or fails, inspect its status, error, and tool access rather than treating it as a completed triage.

The prompt asks for suggestions only; the selected tools limit what it can do. Reopening an issue does not fire the issue-opened trigger. Review the output before applying any suggestions yourself.

### ✅ Checkpoint

You prompted Copilot to create a shared issue-triage automation, checked its saved configuration in the app, and reviewed a test run, or identified which prerequisite blocked you.

## Exercise 5 — Turn an Agentic Workflow into an Automation (\~5 min)

Octocat Supply includes a [Daily Repo Activity Summary agentic workflow](https://github.com/copilot-academy/octocat_supply/blob/main/.github/workflows/daily-repo-activity-summary.md). It runs daily and creates one issue summarizing repository activity from the last 24 hours, even when there is no activity. You'll reuse its instructions in a shared cloud automation instead of rewriting the task.

### 5.1 Prompt the conversion

In a Copilot app session for your Octocat Supply copy, enter:

```text
Read .github/workflows/daily-repo-activity-summary.md. If it is missing, stop
and explain. Adapt it into a shared cloud Copilot Automation named
"Daily Repo Activity Summary" owned by this repository, not a personal automation.

Preserve the daily cadence and reporting requirements for both evaluating issues and outputs.

Explain which fields cannot be moved over to an automation.
```

The workflow's `permissions` and `safe-outputs` settings do not automatically become automation controls. Review the proposed tools separately: unlike the read-only triage exercise, this automation needs permission to create issues. A prompt asking for one issue is not the same as the workflow's enforced output limit.

### 5.2 Check the conversion in the app

Open **Automations → Daily Repo Activity Summary** and compare it with the source workflow:

- **Ownership and trigger:** **Shared**, in your repository, with a daily schedule at the time and timezone you approved.
- **Report:** A rolling 24-hour window covering issues opened or closed, pull requests opened, closed, or merged, and high-comment threads or reopened items. It should include links and counts, and still report when there is no activity.
- **Output and tools:** One new issue with the `[daily activity] ` prefix, level-three-or-lower headings, and collapsible issue and pull-request lists. Only the necessary read and issue-creation tools should be selected.

Check any differences Copilot reported before proceeding. If the original agentic workflow is enabled in your copy, disable that workflow in **GitHub Actions** before leaving the replacement's daily schedule enabled, so both don't publish scheduled reports. Don't disable unrelated workflows.

### 5.3 Run once and review the issue

After checking the configuration and approving a test run, use the **play** button on the automation's card. Open the run and its resulting summary issue. Check the title, formatting, reporting window, and linked activity. Confirm that it created only one issue and made no unrelated changes. No activity is a valid report; a pending or failed run is not a completed conversion.

Keep the triage automation's **Only people** trigger setting from Exercise 4: a summary issue created by Copilot should not trigger another triage run.

### ✅ Checkpoint

You adapted the agentic workflow into a shared automation, checked the saved configuration, and reviewed its summary issue, or recorded a blocker or pending run.

## Exercise 6 — Hand off an Issue to a Cloud Sandbox (\~8 min)

Automations keep work running without you. A **cloud sandbox** keeps an interactive session running without your machine. GitHub creates an isolated Linux environment, clones your repository, and runs Copilot's commands there. Because the session lives on GitHub, you can start it in the Copilot app, then check on it and steer it from github.com.

:::note Cloud sandboxes are not Actions setup steps
You don't create or provision a cloud sandbox yourself. Octocat Supply's `.github/workflows/copilot-setup-steps.yml` applies only to sessions that run on **Actions**, not to **Cloud** sessions. Cloud sandboxes are separate from local sandboxing, and cloud sandbox usage is billed for compute, memory, and snapshot storage.
:::

### 6.1 Check repository internet access

In your Octocat Supply copy, open **Settings → Copilot → Internet access** and find the **Copilot in the cloud** section. Confirm that **Enable firewall** and **Recommended allowlist** are on, and note any custom allowlist rules. Some settings may be locked by your organization.

Don't disable the firewall or add broad rules to make setup work.

### 6.2 Start a Cloud session for issue #4

Open issue **#4 Improve test coverage for API** in your copy. It lists route files in `api/src/routes/` that have no tests. This is a good task to hand off: it takes a while, and you can check the result by running the tests.

In the Copilot app, start a new session for your copy. Below the prompt box, open **Environment** (it shows **This computer** by default) and select **Cloud**. You can't change the environment after the session starts.

![The Environment selector below the Copilot app prompt box, showing This computer](/img/labs/copilot-app-environment-selector.png)

Then enter:

```text
Implement issue #4, starting with tests for the delivery route.
Follow the issue and existing instructions. Add tests only. Don't change application code or dependencies and don't open a pull request.
```

Wait until the session reports the starting coverage. If a required host is blocked, add a narrow rule to the repository's custom allowlist, then **start a new session**. Running sessions don't pick up allowlist changes.

### 6.3 Check in and steer from github.com

Leave the session running and close the app or switch to another session.

1. In your browser, go to [github.com/copilot](https://github.com/copilot). Find your session under **Pick up where you left off**, or click **View all**.
2. Open the session and read its log. Check which test files it has added and the coverage it reported.
3. Steer the session with a follow-up prompt:

   ```
   After you finish the current test file, start reporting test coverage as you create tests in the form of a progress bar.
   ```
   Watch the log until the session picks up your prompt.

Back in the Copilot app, open the same session. Confirm that it shows your follow-up from github.com and the work that followed. Review the summary against the tool output; the coverage numbers should come from a real `npm run test:coverage` run.

### ✅ Checkpoint

You handed issue #4 to a cloud session, checked on it and steered it from github.com, and saw the same session in the Copilot app, or recorded which prerequisite blocked you.

## Finish — Review and Clean Up (~2 min)

Confirm that you:

- Stored and verified one repository fact.
- Stored and verified one user-level preference.
- Created and tested an issue-triage automation, or noted the prerequisite that blocked it.
- Converted the daily activity workflow into a shared automation and reviewed its output, or recorded a blocker or pending run.
- Handed issue #4 to a cloud session and steered it from github.com.

Then decide what to keep. Disable or delete any automations you don't want to keep running from the **Automations** page. Delete only the memories you created for this lab that you don't want to keep around.

### Troubleshooting

- **Repository fact not stored:** Check repository Memory settings, your write access, and organization or enterprise policy.
- **User preference not stored:** Check **Copilot → Features → Copilot Memory** and whether your administrator allows user-level preferences.
- **Automation did not run:** Confirm the issue was newly opened by a user with write access, then check cloud-agent and automation access, the automation's enabled state, credit limits, and the run's error. The issue-opened trigger does not run again when an issue is reopened.
- **Cloud session can't start or install:** Check the **Copilot in the cloud** policy, then review blocked hosts against the repository's **Internet access** settings and start a new session after changes.
- **Session not listed on github.com:** Make sure you started it with the **Cloud** environment and are signed in to the same account.

## Additional Reading

- [About GitHub Copilot Memory](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory)
- [Managing Copilot Memory for your personal account](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory/manage-for-yourself)
- [Using automations in the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/using-automations)
- [Copilot automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations)
- [About cloud sandboxes](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/about-cloud-sandboxes)
- [Customizing the firewall for Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-the-firewall)
- [Working with agent sessions in the Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions)
- [Managing agent sessions](https://docs.github.com/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents)
- [Octocat Supply](https://github.com/copilot-academy/octocat_supply)
- [Daily Repo Activity Summary workflow](https://github.com/copilot-academy/octocat_supply/blob/main/.github/workflows/daily-repo-activity-summary.md)
- [Copilot Memory demo walkthrough](https://github.com/octodemo-framework/demo_octocat_supply/blob/main/demo/walkthroughs/copilot/copilot-memory.md)
- [Copilot Automations demo walkthrough](https://github.com/octodemo-framework/demo_octocat_supply/blob/main/demo/walkthroughs/copilot/copilot-automations.md)
