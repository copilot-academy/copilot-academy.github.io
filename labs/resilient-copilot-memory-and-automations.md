---
title: "Lab: Resilient Copilot — Memory and Automations"
description: Build a more resilient Copilot experience in the Copilot app — keep knowledge with Copilot Memory and keep work running with automations.
sidebar_position: 6
---

# Lab: Resilient Copilot — Memory and Automations

> **Duration:** ~20 minutes | **Level:** Beginner | **Prerequisites:** An eligible paid [GitHub Copilot subscription](https://github.com/features/copilot/plans), the [GitHub Copilot app](https://github.com/features/ai/github-app), and write access to your existing Copilot Academy repository

## Objective

A resilient Copilot experience doesn't depend on you repeating context or remembering to start routine work. In this lab, you'll use the GitHub Copilot app to:

- **Keep knowledge** with Copilot Memory: one repository fact and one user-level preference.
- **Keep work running** with an automation: a read-only check that runs on a schedule, with or without you.

:::note These features are evolving fast
If something differs from this lab, check the [Copilot Memory documentation](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory) and [Using automations in the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/using-automations).
:::

---

## What You'll Build

| Part | Time | Result |
|------|------|--------|
| Exercise 1 — Check settings | ~2 min | Memory allowed for you and your repository |
| Exercise 2 — Repository fact | ~5 min | One verified fact stored for your Academy repository |
| Exercise 3 — User preference | ~4 min | One personal preference that follows you across projects |
| Exercise 4 — Automation | ~7 min | A scheduled, read-only automation that has run once |
| Finish — Review and clean up | ~2 min | Memories verified and automation disabled or kept on purpose |

## Exercise 1 — Check Memory Settings (~2 min)

Open your existing Copilot Academy repository in the GitHub Copilot app and start a session there. Then check:

1. **Your account:** In GitHub settings, open **Copilot → Features → Copilot Memory** and enable user-level preferences. On Copilot Business or Enterprise, an administrator must allow this.
2. **Your repository:** In the repository, open **Settings → Copilot → Memory** and confirm repository facts are allowed. An organization or enterprise policy may control this.
3. **Billing:** If you have Copilot licenses from more than one organization or enterprise, select a default billing entity in your account settings.

:::note Where to manage memories
The Copilot app can create memories, but it has no screen to view or delete them. Use the repository's **Settings → Copilot → Memory** page for repository facts and [personal Copilot Memory settings](https://github.com/settings/copilot/memory) for user-level preferences. The app's per-project **Memory** setting is separate from both.
:::

### ✅ Checkpoint

Memory is allowed for your account and your Academy repository.

## Exercise 2 — Add a Repository Fact (~5 min)

### 2.1 Choose a durable fact

In your app session, look at `CONTRIBUTING.md`, `labs/index.md`, and `sidebars/labs.js`. Pick one stable fact that would help anyone working in this repository, and check it in the files yourself. Avoid temporary task details and sensitive information.

### 2.2 Ask Copilot to remember it

Replace the bracketed parts and send:

```text
In this repository, remember this durable fact for everyone contributing: [your concise, verified fact]. Cite [path/to/the/supporting/file].
```

If Copilot asks about scope, choose **repository-level**.

### 2.3 Verify it

Open the repository's **Settings → Copilot → Memory** page and confirm the fact and citation appear. A response from Copilot is not proof the memory was stored. If it is missing, check the repository Memory setting, your write access, and any organization policy.

### ✅ Checkpoint

Your repository settings show the fact you chose.

## Exercise 3 — Add a User-Level Preference (~4 min)

### 3.1 Ask Copilot to use your chosen name

In a Copilot app session, replace the placeholder and send:

```text
Across all my projects, remember to address me as [YOUR-CHOSEN-NAME]. This is a user-level preference, not a fact about this repository.
```

If Copilot asks you to approve the scope, approve it only as a **user-level preference**.

### 3.2 Verify and test it

1. Open [personal Copilot Memory settings](https://github.com/settings/copilot/memory) and confirm the preference appears.
2. Start a fresh session and ask a simple question without mentioning your name. Check whether Copilot uses the name you chose.

A correct answer doesn't prove the memory was used. If you can't tell, record the result as inconclusive.

### 3.3 Know the difference

| | Repository fact | User-level preference |
|---|---|---|
| Applies to | One repository, shared with collaborators | You, across projects |
| Manage it in | Repository **Settings → Copilot → Memory** | [Personal Copilot Memory settings](https://github.com/settings/copilot/memory) |

Memories are context Copilot retrieves when relevant, not guaranteed rules. Use custom instructions for rules Copilot must always follow. Unused memories expire after 90 days by default, and asking Copilot to "forget" a memory does not delete it — delete it in settings.

### ✅ Checkpoint

You verified a user-level preference and can explain how it differs from the repository fact.

## Exercise 4 — Keep Work Running with an Automation (~7 min)

Memory keeps knowledge between sessions. **Automations** keep routine work happening between sessions: an automation is a saved prompt with a trigger, so it runs on a schedule or on demand without you starting it.

You'll create a **local**, **read-only** automation that checks your repository for drift. Read-only and local keeps it safe to run unattended.

### 4.1 Create the automation

1. In the sidebar, click **Automations**, then **Create automation**, then **Create manually**.
2. Name it `Academy lab drift check`.
3. Leave **Run in the cloud** off.
4. Set the **Trigger** to **Weekly** and choose a day and time.
5. In the prompt box, enter:

```text
Read-only: compare the labs listed in sidebars/labs.js with the labs table in labs/index.md. Report any lab that appears in one but not the other, and any link that does not match a file in labs/. If everything matches, say so in one sentence. Do not edit files, run commands, or create branches.
```

6. Leave the model on **Auto** and choose your Copilot Academy repository as where it runs.
7. Open the dropdown next to **Create** and choose **Create and run** so you see a result now.

### 4.2 Review the run

Open the run from the **Automations** page and read the result.

- Did it stay read-only?
- Did it use the repository fact you stored in Exercise 2? It may or may not — that's fine.
- If the report is too long, edit the automation, add `Keep the report under 100 words.` to the prompt, save, and click the **play** button on its card.

:::tip What makes an automation resilient
- **Start read-only.** Add write tools only when the task needs them.
- **Make the prompt self-contained.** Each run starts a fresh session, so put everything the task needs in the prompt.
- **Run it once before you trust it.** Use **Create and run** or the **play** button.
- **Local automations run on your machine, so they need your computer to be on.** Cloud automations keep running when your computer is off, but use AI credits and require Copilot cloud agent. Their prompts and logs are visible to anyone with read access to the repository.
:::

### ✅ Checkpoint

You have a saved weekly automation that has run once and produced a read-only report.

## Finish — Review and Clean Up (~2 min)

Confirm that you:

- Stored and verified one repository fact.
- Stored and verified one user-level preference.
- Created and ran one read-only automation.

Then decide what to keep. Disable or delete the automation from the **Automations** page if you don't want it to keep running. Delete memories in repository or personal settings if you no longer want them.

### Troubleshooting

- **Repository fact not stored:** Check repository Memory settings, your write access, and organization or enterprise policy.
- **User preference not stored:** Check **Copilot → Features → Copilot Memory** and whether your administrator allows user-level preferences.
- **Automation did not run:** Confirm your computer is on and the automation is enabled. Use the **play** button to run it on demand.

## Go Further (Optional)

These extensions are not included in the 20 minutes.

- **Import memories with Copilot CLI:** Validate a JSONL file of memories with `copilot memories import <file> --dry-run` before submitting. See [Manually creating memories and importing JSONL](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory/create-memories).
- **Copilot Dreaming (public preview):** Let Copilot review recent sessions on a schedule and update memories or propose instruction changes. Every run uses AI credits. See [About GitHub Copilot Dreaming](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-dreaming).
- **Cloud automations:** Run an automation on repository events, choose only the tools it needs, and set **AI credit limits**. See [Using automations in the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/using-automations).
- **More automation practice:** Build a weekly status automation in [Getting Work Done with GitHub Copilot App](/labs/getting-work-done-with-copilot-app).

### Official documentation

- [About GitHub Copilot Memory](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory)
- [Managing Copilot Memory for your personal account](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory/manage-for-yourself)
- [Using automations in the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/using-automations)
- [Copilot automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations)
