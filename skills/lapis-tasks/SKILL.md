---
name: lapis-tasks
description: Plan, track, and complete vault tasks with Lapis Tasks.
---

# Lapis Tasks

Use the selected vault. Discover its live commands with `lapis help tasks`
or MCP tool discovery. Add `--vault <uuid>` when your CLI context has no
default vault.

1. Use `tasks list` for the planner's filtered projection. Use `tasks get`
   for the current saved task and its strong version before making a change.
2. For a user-requested change, use the specific Tasks command with
   `--if-version` from the saved task. For recurring tasks, follow the
   command's occurrence and local date requirements.
3. Keep the invocation ID for completion and skip. If the outcome is
   uncertain, use `tasks inspect` with the original ID before considering
   `tasks retry`. A conflict calls for a fresh read.

Use `lapis help tasks <action>` for the arguments and examples for that
action. The Tasks MCP App presents a list and, when authorized, editable fields.
