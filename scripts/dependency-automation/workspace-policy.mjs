export const expectedPolicy = {
  schemaVersion: 2,
  kind: "workspace-dependency-intake",
  repository: "lapismd/lapis-plugin-tasks",
  slot: "framework-registry",
  dependencies: [
    "@lapis-notes/api",
    "@lapis-notes/file-explorer",
    "@lapis-notes/markdown",
    "@lapis-notes/search",
    "@lapis-notes/ui",
    "@lapis-notes/workspace",
    "@lapismd/design-core",
    "@lapismd/mira",
    "@lapismd/spec-validator",
    "@lapismd/storybook-addon-visual-delta",
  ],
  manifests: ["package.json"],
  chapters: [
    "spec/src/plugins/index.md",
    "spec/src/plugins/tasks/dependency-automation.md",
  ],
  lockClosure: "registry-transitives",
};
