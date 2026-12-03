---
title: "Lab: Copilot Memory"
description: Add repository and user-level memories in the Copilot app, then use them while updating and testing an API feature in your Octocat Supply copy.
sidebar_position: 6
---

# Lab: Copilot Memory

> **Duration:** ~60–90 minutes (core path) + ~20 minutes (optional Dreaming) | **Level:** Beginner → Intermediate | **Prerequisites:** An eligible paid [GitHub Copilot subscription](https://github.com/features/copilot/plans), the [GitHub Copilot app](https://github.com/features/ai/github-app) and [Copilot CLI](https://github.com/features/copilot/cli) installed, write access to your own Octocat Supply repository, and Node.js/npm with the API environment ready to run tests (Node 24 is recommended to match [the repository CI workflow](https://github.com/copilot-academy/octocat_supply/blob/0ac787d24a029e49ec97c3ca0441eec0ec85a00d/.github/workflows/ci.yml#L22-L32))

## Objective

In this lab, you'll use the GitHub Copilot app to add repository memories about your own copy of Octocat Supply, then use one in a fresh session to implement and test an API change. You'll also add a user-level preference asking Copilot to call you by a name you choose, verify each memory in GitHub settings, and learn the difference between the two scopes. Optional exercises cover CLI import and Copilot Dreaming for that same repository.

:::note Copilot Memory is evolving fast
Feature availability and settings can change. If something differs from this lab, check the [official Copilot Memory documentation](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory) and the [Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
:::

---

## What You'll Build

- A repository-level memory about how Octocat Supply calculates historical order totals
- An API response change in your own Octocat Supply copy, with a regression test for historical prices
- One user-level preference with a name you choose
- Fresh Copilot app sessions to test whether memories are useful
- Optionally, a JSONL file validated for import with Copilot CLI
- Optionally, a Copilot Dreaming configuration for the same repository

## Exercise 1 — Open Your Octocat Supply Copy and Check Memory Settings

### 1.1 Start in your existing copy

This lab assumes you've already made your own copy of the [Octocat Supply](https://github.com/copilot-academy/octocat_supply) demo application, added your copy to the GitHub Copilot app, and know where it is. Open your copy in the app and start a session there. Keep all repository-scoped memories, code changes, and Dreaming activities in your copy. Do not make changes to the `copilot-academy/octocat_supply` source repository.

You need write access to your copy to create repository-level memories and change its code. Copilot Memory is available on eligible paid plans, but account settings and organization or enterprise policies can still restrict which memory types are available.

### 1.2 Check the settings before prompting

1. In GitHub settings, open **Copilot → Features → Copilot Memory** and enable user-level preferences before Exercise 4. If an organization or enterprise policy restricts this setting, ask your administrator. This is separate from the repository-level Memory setting.
2. In your Octocat Supply copy, open **Settings → Copilot → Memory** and confirm that repository facts are allowed. An organization or enterprise policy may control this setting.
3. If you have Copilot licenses from multiple organizations or enterprises, select a default billing entity in your account settings before creating memories.

:::note The Copilot app does not have a shared-memory management screen
You can ask Copilot to create a memory in the GitHub Copilot app, but the app does not provide a separate screen for viewing or deleting shared Copilot Memory facts or user-level preferences. Use your copy's **Settings → Copilot → Memory** page to verify and manage repository facts. Viewing repository facts there also requires write access and user-level preferences enabled for your account. Verify and delete your user-level preferences in [personal Copilot Memory settings](https://github.com/settings/copilot/memory).

The Copilot app's per-project **Memory** setting is separate: it stores project preferences across tasks, not shared repository facts or user-level Copilot Memory.
:::

### ✅ Checkpoint

Your own Octocat Supply copy is open in the app, and repository-level Memory is allowed for it.

## Exercise 2 — Add and Test a Repository Memory

### 2.1 Investigate historical order totals

In the Copilot app, ask a read-only question in your Octocat Supply copy:

```text
Read-only: trace how this repository calculates an order's total value. Which source files and data fields determine that total? Compare the calculation with the product's current price, cite exact paths and line numbers, and do not edit files or run commands.
```

Verify the answer in your copy, especially in `api/src/repositories/orderDetailsRepo.ts` and the order-detail and product models. Do not store a claim until you have confirmed it in the source.

### 2.2 Ask Copilot to remember the verified fact

Use an explicit repository-scoped prompt, replacing the bracketed text with the rule you verified and a citation from your copy:

```text
In this repository, remember for future coding tasks: [your concise, verified rule for calculating historical order totals]. This is a repository-level memory for my Octocat Supply copy. Cite [path/to/file] lines [start-end].
```

Review the fact, citation, and scope before approving it. This memory should help with future order-related code; do not save temporary task details or sensitive information.

### 2.3 Verify and test the memory in a fresh session

Open your copy's **Settings → Copilot → Memory** page and confirm the fact and citation appear. If they do not, check repository Memory access, your write access, account settings, and organization or enterprise policy. Prompting Copilot does not guarantee storage.

Start a fresh Copilot app session in the same repository. Without repeating the fact, ask:

```text
Read-only: explain how this repository determines the total for an order that was placed in the past. Cite the files you used. Do not edit files or run commands.
```

Compare the response with the source code. A correct answer alone does not prove that the memory was retrieved; if you cannot tell, record the result as inconclusive. Memories provide context, not guaranteed instructions.

### ✅ Checkpoint

Your copy's repository settings show the fact you chose, and you tested a related read-only question in a fresh app session.

## Exercise 3 — Use a Repository Memory to Update the API

### 3.1 Implement a focused response change in a fresh session

Before making code changes, create or switch to a working branch in your own copy. Then start a new Copilot app session there. Do not restate the repository memory. First check whether your version already has the requested field; if it does, verify the behavior and avoid duplicate work. Otherwise, give Copilot this implementation task:

```text
In this repository, add a numeric totalAmount field to the GET /api/orders/{id} response only. Inspect the existing order route, response types, Swagger documentation, database access, and API route tests before editing. Use api/src/routes/branch.test.ts as an example of the existing API route-test pattern. Treat totalAmount as a derived response value: do not add a database migration or persist it. Do not change POST or PUT inputs, the order-list endpoint, the frontend, or external services. Preserve the existing response fields and behavior, including the 404 for a missing order. Update TypeScript response typing and Swagger so they accurately describe this GET response without requiring totalAmount on write requests. Add focused executable regression tests. Show a short plan before editing.
```

Review Copilot's plan and diff yourself. The result should change source code and tests in your copy only.

The verified Octocat Supply source snapshot behind this task has a [repository method that calculates order totals](https://github.com/copilot-academy/octocat_supply/blob/0ac787d24a029e49ec97c3ca0441eec0ec85a00d/api/src/repositories/orderDetailsRepo.ts#L151-L159), a [GET route that returns the order row unchanged](https://github.com/copilot-academy/octocat_supply/blob/0ac787d24a029e49ec97c3ca0441eec0ec85a00d/api/src/routes/order.ts#L139-L146), and an [Order Swagger schema that mentions `totalAmount` while its TypeScript interface omits it](https://github.com/copilot-academy/octocat_supply/blob/0ac787d24a029e49ec97c3ca0441eec0ec85a00d/api/src/models/order.ts#L1-L38). Treat these as evidence for the exercise, not a substitute for checking your own copy; it may have changed.

### 3.2 Check the behavior and regression tests

Use this rubric to review the implementation and tests:

- Two order lines with quantity `2` at saved unit price `10` and quantity `1` at saved unit price `5` produce `totalAmount: 25`.
- If the current product prices later change to `12` and `7`, the same historical order still totals `25`, not `31`.
- An existing order with no detail lines returns `0`.
- A missing order retains the existing `404` behavior.
- Existing response fields remain present. The Swagger response documents `totalAmount`, but POST/PUT request schemas do not require it.
- Use a response-only type instead of adding a required field to a persisted or write `Order` type. The regression tests are executable and cover the historical-price behavior and relevant edge cases.

The correct total is the historical line total, not a recalculation from today's product prices. The implementation may use the repository's existing data-access behavior, but avoid adding a persisted total or duplicating a calculation unnecessarily.

### 3.3 Run tests and commit in your copy

From the root of your Octocat Supply copy, run the API test suite once and build the API:

```bash
npm --prefix api test -- --run
npm --prefix api run build
```

If API dependencies are missing, install them once with `npm --prefix api ci` from the Octocat Supply root. Do not reinstall if the API environment is already set up. Alternatively, run `npm test -- --run` and `npm run build` from `api/`. Review the output and diff, fix any issues, and commit the finished change on your branch in your own copy. A pull request in your copy is optional. Do not push changes to the original `copilot-academy/octocat_supply` repository.

Successful tests verify the implementation, not whether Copilot retrieved a memory. If you could not observe memory use, record the retrieval result as inconclusive.

### ✅ Checkpoint

Your copy's GET `/api/orders/{id}` response includes a documented, numeric `totalAmount`, with executable regression tests for historical order prices, empty orders, and missing orders.

## Exercise 4 — Add a User-Level Preference from the Copilot App

### 4.1 Confirm user-level preferences are enabled

Before this exercise, enable user-level preferences in GitHub settings under **Copilot → Features → Copilot Memory**. On Copilot Business or Enterprise, an administrator must allow the feature. If you have Copilot licenses from multiple organizations or enterprises, select a default billing entity before creating memories.

User-level preferences apply to you across Copilot projects. This exercise adds one personal preference; it does not change the repository scope of your Octocat Supply memory or code change.

### 4.2 Ask Copilot to use the name you choose

In a Copilot app session, replace the placeholder with a name of your choosing:

```text
Across all my projects, remember to address me as [YOUR-CHOSEN-NAME]. This is a user-level preference for how you address me, not a fact about the Octocat Supply repository.
```

If Copilot asks you to clarify or approve the scope, specify and approve it only as a **user-level preference**. If it is treated as a repository fact, do not approve that scope; clarify that the preference applies to you across projects. Avoid adding sensitive information.

### 4.3 Verify the preference and test it in a fresh session

Open [personal Copilot Memory settings](https://github.com/settings/copilot/memory) and confirm that the preference appears as user-level. You can also delete it from this page. The Copilot app does not provide a separate screen for managing shared Copilot Memory preferences.

Start a fresh session in the Copilot app and ask a simple question without repeating your chosen name. Check whether Copilot addresses you as requested. The preference can apply across contexts, but a correct response alone does not prove that the memory was retrieved; if you cannot tell, record the result as inconclusive.

### 4.4 Compare memory scopes

Repository-level facts describe one repository and can be shared with collaborators who have read access and can use Copilot Memory. They do not automatically apply to other repositories or forks. User-level preferences follow you across projects. The Copilot app's per-project **Memory** setting is separate from both shared memory types.

Use Copilot Memory for useful facts and preferences Copilot can retrieve when relevant. Use custom instructions for rules that must be followed consistently. Asking Copilot to “forget” a memory may downvote it, but does not delete it: delete repository facts from repository settings and user-level preferences from personal settings.

Repository facts and user-level preferences expire after 90 days by default if Copilot does not reinforce them. An organization or enterprise can configure repository-fact retention from 7 to 180 days; that does not change the default retention for user-level preferences. Simply retrieving a memory does not extend its retention period.

### ✅ Checkpoint

You verified a user-level preference in personal settings, checked it in a fresh app session, and can distinguish it from the Octocat Supply repository memory.

## Exercise 5 — Optional: Use Copilot CLI

The Copilot app is the main path for this lab. Use the CLI for an alternate prompt workflow or to import a prepared memory file.

### 5.1 Check the CLI's local setting

In a terminal, start Copilot CLI in your existing Octocat Supply copy:

```bash
cd /path/to/your/octocat-supply-copy
copilot
```

In the interactive CLI, use:

```text
/memory show
```

This shows the CLI's local setting and a link to memory settings, not a list of stored facts. If you previously opted out locally, run `/memory on`; it clears only the CLI's local opt-out and does not override account or repository policies. Non-interactive prompts such as `copilot -p "..."` have memory disabled by default; `--enable-memory` enables it for that run.

### 5.2 Import a new fact with JSONL (optional)

Each line in a `.jsonl` file must be one versioned memory object. Save the file outside the repository so it is not committed with project files:

```bash
mkdir -p ~/copilot-memory-lab
```

Replace both repository placeholders with the exact identity of your own Octocat Supply copy. Use a new fact that you verified, and replace the citation path and line numbers with the actual location in your copy. Replace the name placeholder with the name you chose in Exercise 4. Remove either record if you do not want to import that memory:

```jsonl
{"type":"memory","version":1,"externalId":"octocat-order-fact-1","scope":{"type":"repository","repository":{"host":"github.com","owner":"YOUR-GITHUB-USERNAME","name":"YOUR-OCTOCAT-REPOSITORY-NAME"}},"subject":"historical order totals","fact":"Historical order totals use each saved order_details.unit_price multiplied by quantity, not the current product price.","reason":"This preserves the amount charged when the order was placed.","citations":[{"type":"file","path":"api/src/repositories/orderDetailsRepo.ts","lineStart":1,"lineEnd":1}]}
{"type":"memory","version":1,"scope":{"type":"user"},"subject":"addressing preference","fact":"Address me as [YOUR-CHOSEN-NAME].","reason":"This is my preferred form of address across Copilot projects.","citations":[{"type":"text","text":"User input: \"Across all my projects, remember to address me as [YOUR-CHOSEN-NAME].\""}]}
```

The citation's line numbers are placeholders: update them to the lines that support the fact in your copy. Save the records you intend to use as `~/copilot-memory-lab/memories.jsonl`. If you already stored the repository fact in Exercise 2 or the preference in Exercise 4, do not submit it again: use a new verified fact, remove the duplicate record, or run only the dry-run.

Validate the file without submitting memories:

```bash
copilot memories import ~/copilot-memory-lab/memories.jsonl --dry-run
```

The dry run checks the format, not your permissions or repository policies. To deliberately submit the file, run the command without `--dry-run`; running it counts as approval:

```bash
copilot memories import ~/copilot-memory-lab/memories.jsonl
```

You can add `--on-conflict skip` to skip conflicts or `--output json` for JSON results. `externalId` helps identify an input record in results but is not a permanent memory identifier. Skipping conflicts does not make an import idempotent or prevent duplicate facts. Check every record's result, retry only failures, then verify repository facts in your copy's repository settings and user-level preferences in [personal Copilot Memory settings](https://github.com/settings/copilot/memory).

### ✅ Checkpoint

If you chose the import path, the file passed `--dry-run`. You submitted it only if you deliberately ran the import without that flag.

## Exercise 6 — Optional: Explore Copilot Dreaming

:::warning Dreaming changes context and uses AI credits
Copilot Dreaming can automatically add, update, or remove memories. Every run uses AI credits, including runs that make no changes. Proposed changes to repository instruction or skill files arrive as pull requests and do not change files unless you merge them. Turning Dreaming off does not undo changes already made. Review repository coverage and spending controls before enabling it.
:::

:::important Prerequisites
Copilot Dreaming is in public preview. The current preview requires an eligible paid Copilot plan (not Copilot Pro), access to GPT-6.1 Sol under applicable policies, and does not support GitHub Enterprise Cloud with data residency. Repository customization requires repository Memory, repository Dreaming, and eligible session syncing.

For managed Copilot access, the **Store local sessions in the Cloud** policy must allow at least **View from cloud**. If `remoteExport` is `false` in `~/.copilot/settings.json`, remove that setting or change it to `true`. If you complete prerequisites after enabling Dreaming, turn Dreaming off and on again.
:::

### 6.1 Check the right enablement path

Use the path that matches your account and repository:

- **Personally owned repository and an eligible individual Copilot subscription, with no Copilot access from an organization or enterprise:** You must be a repository administrator, and the repository cannot be archived. Follow the [personal-account Dreaming setup](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory/manage-for-yourself#enabling-copilot-dreaming-for-a-personally-owned-repository).
- **Organization-owned repository or Copilot access managed by an organization or enterprise:** An administrator must allow Dreaming. Organization-level enablement can cover every repository in the organization's Copilot Memory access selection, not just this repository; review the selection before enabling it. Follow the [administrator setup](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory/manage-as-administrator#enabling-copilot-dreaming).

In either case, repository Memory must be allowed for your own Octocat Supply copy. Personal Dreaming is configured separately and is not required for this repository exercise.

### 6.2 Prepare a repository session and review runs

Your copy should already be added to the Copilot app. Start a read-only session there and ask:

```text
Read-only: compare .github/copilot-instructions.md's npm workspace build guidance with the package scripts in api/package.json and frontend/package.json. If the guidance is stale, explain a small correction that would help contributors run builds from the right directory. Cite the files; do not edit files or run commands.
```

This conversation may help a scheduled Dreaming run identify an instruction-file improvement, but no change or pull request is guaranteed.

Open **Automations → Dreaming → Repository Dream runs**. Dreaming runs on a schedule managed by GitHub; you cannot start a run manually, so results may not appear during this lab. Refreshing the list only reloads results. Record the outcome:

- **Pending:** no run is visible yet. A future scheduled run may use the session; pending is a valid result.
- **Completed, no updates:** the run made no memory changes or opened no pull request.
- **Completed, updates available:** review the memory changes and any proposed pull request.

Memory changes are applied automatically. Instruction and skill-file changes require pull-request review and merge. Do not assume a run changed anything; completion of this lab does not depend on Dreaming results appearing.

### ✅ Checkpoint

You know which settings path applies, how Dreaming results are reviewed, and that a pending run is a valid outcome.

## Finish — Completion Checklist and Troubleshooting

Before you finish, confirm that you:

- Added and verified a repository memory for your own Octocat Supply copy.
- Updated GET `/api/orders/{id}` in your copy with a documented, numeric `totalAmount` and passing regression tests for historical prices, empty orders, and missing orders.
- Committed the code change on a branch in your copy; any optional pull request is in your copy, not the original demo repository.
- Added a user-level preference using a name you chose, then checked it in personal settings.
- Tested the repository memory and user-level preference in fresh Copilot app sessions; marked retrieval inconclusive if it was not observable.
- Used only `--dry-run` unless you deliberately chose to submit an import.
- If you tried Dreaming, recorded whether the result was pending, completed with no updates, or completed with updates.

If a repository fact was not stored, check Memory access for your copy, your write access, and any organization or enterprise policy. If a user-level preference was not stored, check **Copilot → Features → Copilot Memory** and whether your administrator allows user-level preferences. Also check your CLI's local setting if using the CLI. If API tests hang, stop the watch-mode run and repeat with `npm --prefix api test -- --run` from the Octocat Supply root. For Dreaming, check plan/model eligibility, session syncing, and the applicable personal or administrator policy; a successful setup does not trigger an immediate run.

### Official documentation

- [Manually creating memories and importing JSONL](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory/create-memories)
- [Managing Copilot Memory for your personal account](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory/manage-for-yourself)
- [Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)
- [About GitHub Copilot Memory](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory)
- [About GitHub Copilot Dreaming](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-dreaming)
- [Managing Copilot Memory and Dreaming as an administrator](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/copilot-memory/manage-as-administrator)
