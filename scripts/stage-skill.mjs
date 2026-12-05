import { copyFile, mkdir } from "node:fs/promises";

await mkdir("dist/skills/lapis-tasks", { recursive: true });
await copyFile(
  "skills/lapis-tasks/SKILL.md",
  "dist/skills/lapis-tasks/SKILL.md",
);
