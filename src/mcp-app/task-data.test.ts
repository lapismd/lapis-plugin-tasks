import { describe, expect, it } from "vitest";
import {
  listedTaskDetail,
  savedTask,
  sidebarTask,
  type ListedTask,
} from "./task-data";

describe("Tasks MCP detail", () => {
  it.each([
    [{ kind: "anytime" }, "anytime"],
    [{ kind: "someday" }, "someday"],
    [{ kind: "date", date: "2026-08-21" }, "2026-08-21"],
  ])("uses the native start record %j", (start, expected) => {
    const saved = savedTask.parse({
      snapshot: { path: "Tasks/Example.md", version: "saved-version" },
      task: {
        id: "example",
        path: "Tasks/Example.md",
        kind: "task",
        title: "Example",
        tags: [],
        body: "",
        task: {
          status: "open",
          start,
          plan: { date: "2026-08-22", at: "time", time: "09:00" },
        },
      },
    });
    expect(sidebarTask(saved)).toMatchObject({
      start: expected,
      planDate: "2026-08-22",
      planAt: "09:00",
    });
  });
});

describe("Read-only Tasks MCP detail", () => {
  const row: ListedTask = {
    kind: "task",
    documentId: "doc-1",
    documentPath: "Tasks/Example.md",
    title: "Example",
    status: "open",
    deadline: "2026-12-18",
    priority: "high",
    planDate: "2026-12-09",
    planKind: "time",
    planTime: "13:00",
  };

  it("builds a detail from the listed row without a saved read", () => {
    const detail = listedTaskDetail(row);
    expect(savedTask.safeParse(detail).success).toBe(true);
    expect(detail.snapshot.path).toBe("Tasks/Example.md");
    expect(sidebarTask(detail)).toMatchObject({
      title: "Example",
      status: "open",
      deadline: "2026-12-18",
      priority: "high",
      planDate: "2026-12-09",
      planAt: "13:00",
      notes: "",
    });
  });

  it("omits the plan when the row has none", () => {
    const detail = listedTaskDetail({
      ...row,
      planDate: null,
      planKind: null,
      planTime: null,
    });
    expect(sidebarTask(detail).planDate).toBeUndefined();
  });
});
