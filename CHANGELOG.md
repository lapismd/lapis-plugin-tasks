# @lapis-notes/lapis-plugin-tasks

## 0.5.0

### Minor Changes

- 14378f8: Declare `workflowActions` in the manifest so workflows can run `tasks.get`, `tasks.list`, `tasks.complete` and `tasks.skip` as `plugin-action` steps through the Server's native Tasks operations.

## 0.4.1

### Patch Changes

- d854f51: Package the Tasks agent skill for discovery and installation from the enabled vault plugin.

## 0.4.0

### Minor Changes

- f002127: Package an opt-in daily overdue task digest using native background jobs and the existing recurrence-aware Review rules.

## 0.3.0

### Minor Changes

- 16c7d03: Ship a Tasks MCP App contribution using the planner and Task detail components. The packaged manifest declares the list resource and its supported operations. The responsive canvas, inline expansion, detail sidebar and Mira Properties use the native components and keep edits within their MCP grants.

## 0.2.2

### Patch Changes

- dd34841: Include the Tasks stylesheet and role tokens in the installable runtime bundle,
  remove redundant planner sidebar controls, and render the representative Lapis
  workspace shell in the desktop, mobile, and app-shell Storybook stories.

## 0.2.1

### Patch Changes

- 7e25dc5: Admit API 0.6 hosts alongside the retained API 0.2 and 0.4 peers, and qualify the current published development host cohort. Establish the inherited Markdown palette on Tasks document surfaces so nested List guides match the workspace accent.

## 0.2.0

### Minor Changes

- f4900bf: Contribute native Tasks operation definitions and shared CLI help for scoped HTTP, MCP and CLI access.

## 0.1.5

### Patch Changes

- bd54563: Improve task detail Markdown spacing, title alignment, and comments with the shared Markdown composer, section disclosure controls, and an illustrated empty state. Use the shared navigation panel toggle and require Design Core 0.13.2 for the public composer. Declare the public composer host module in registry archives and keep external imports limited to declared shared modules.

## 0.1.4

### Patch Changes

- 3b26466: Refresh first-party Lapis dependencies to the published versions recorded in this pull request.

## 0.1.3

### Patch Changes

- 2a9e762: Refresh the task-details registry product imagery to match the governed current catalog capture.

## 0.1.2

### Patch Changes

- b280b97: Admit Design Core 0.8/0.9 alongside 0.7.4 and qualify the public Tasks planner and shell against the refreshed host cohort.
- 1190368: Add signed installable archives, automatic registry submissions, and light/dark plugin screenshots.

## 0.1.1

### Patch Changes

- 77ee718: Publish the standalone Tasks planner and runtime against published Design Core ^0.7.4 and development Mira ~0.1.4, with runtime metadata and a verified Changesets release workflow. Qualify the explicit temporary Bits UI root patch and document the same patch requirement for consuming application roots until the upstream repairs are released.
