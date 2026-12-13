import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const read = (name: string) =>
  JSON.parse(readFileSync(resolve(root, name), "utf8"));

interface Descriptor {
  plugin_id: string;
  id: string;
  version: number;
  effect: "read_only" | "write";
  input_schema: {
    properties: Record<string, { type: string | string[] }>;
    required?: string[];
  };
  output_schema?: SchemaNode;
}

interface SchemaNode {
  properties?: Record<string, SchemaNode>;
}

const manifest = read("manifest.json");
const contributes = manifest.lapis.contributes as Record<string, unknown>;
const actions = contributes.workflowActions as WorkflowActionContribution[];
// The generated catalog the Server embeds for its native Tasks provider.
const descriptors = read("operations.json") as Descriptor[];

interface WorkflowActionContribution {
  id: string;
  operation: string;
  title: string;
  description?: string;
  input?: Record<
    string,
    { type: "string" | "number" | "boolean"; required?: boolean }
  >;
}

const jsonTypes = (type: string | string[]) =>
  Array.isArray(type) ? type : [type];
const admits = (declared: string, schema: string[]) =>
  schema.some((t) =>
    declared === "number" ? t === "number" || t === "integer" : t === declared,
  );

describe("Tasks workflow actions (LN-TASK-107)", () => {
  it("declares exactly the get, list, complete and skip actions", () => {
    expect(actions.map((a) => [a.id, a.operation])).toEqual([
      ["tasks.get", "get"],
      ["tasks.list", "list"],
      ["tasks.complete", "complete"],
      ["tasks.skip", "skip"],
    ]);
  });

  it("keeps the contribution shape the API validator accepts", () => {
    const operationIds = (contributes.operations as { id: string }[]).map(
      (op) => op.id,
    );
    expect(actions.length).toBeLessThanOrEqual(16);
    for (const action of actions) {
      expect(action.id).toMatch(/^tasks\.[a-z0-9][a-z0-9-]*$/);
      expect(action.operation).toMatch(/^[a-z0-9][a-z0-9-]{0,63}$/);
      expect(operationIds).toContain(action.operation);
      expect(action.title.trim()).not.toBe("");
      expect(Object.keys(action).sort()).toEqual(
        ["description", "id", "input", "operation", "title"],
      );
      for (const [name, field] of Object.entries(action.input ?? {})) {
        expect(name).toMatch(/^[a-z][A-Za-z0-9_]{0,63}$/);
        expect(["string", "number", "boolean"]).toContain(field.type);
      }
    }
  });
});

describe("Tasks workflow actions against the descriptor snapshot (LN-TASK-108)", () => {
  for (const action of actions) {
    describe(action.id, () => {
      const descriptor = descriptors.find(
        (d) => d.plugin_id === "tasks" && d.id === action.operation,
      );

      it("names a descriptor the manifest also declares", () => {
        expect(descriptor).toBeDefined();
        const declared = (
          contributes.operations as { id: string; version: number }[]
        ).find((op) => op.id === action.operation);
        expect(declared?.version).toBe(descriptor?.version);
      });

      it("declares only typed inputs the schema accepts", () => {
        const properties = descriptor?.input_schema.properties ?? {};
        for (const [name, field] of Object.entries(action.input ?? {})) {
          expect(properties, `input ${name}`).toHaveProperty(name);
          expect(
            admits(field.type, jsonTypes(properties[name].type)),
            `input ${name}`,
          ).toBe(true);
        }
      });

      it("declares required exactly the schema-required inputs", () => {
        const required = Object.entries(action.input ?? {})
          .filter(([, field]) => field.required === true)
          .map(([name]) => name)
          .sort();
        expect(required).toEqual([...(descriptor?.input_schema.required ?? [])].sort());
      });
    });
  }

  it("uses read_only for reads and write for guarded actions", () => {
    const effect = (id: string) =>
      descriptors.find((d) => d.id === id)?.effect;
    expect(["get", "list"].map(effect)).toEqual(["read_only", "read_only"]);
    expect(["complete", "skip"].map(effect)).toEqual(["write", "write"]);
  });

  it("leaves every write action able to receive the guard inputs", () => {
    for (const id of ["tasks.complete", "tasks.skip"]) {
      const input = actions.find((a) => a.id === id)?.input ?? {};
      for (const name of ["path", "expected_version", "at", "localDate"])
        expect(input[name]?.required, `${id}.${name}`).toBe(true);
    }
  });

  it("names only step output paths that tasks.get actually returns (LN-TASK-109)", () => {
    const output = descriptors.find((d) => d.id === "get")?.output_schema;
    const references = actions.flatMap((action) =>
      Object.values(action.input ?? {}).flatMap((field) => {
        const text = (field as { description?: string }).description ?? "";
        return [...text.matchAll(/steps\.<id>\.output\.([A-Za-z0-9_.]+)/g)].map(
          (match) => match[1].replace(/\.$/, ""),
        );
      }),
    );
    expect(references.length).toBeGreaterThan(0);
    for (const path of references) {
      let node: SchemaNode | undefined = output;
      for (const key of path.split("."))
        node = node?.properties?.[key];
      expect(node, `steps.<id>.output.${path}`).toBeDefined();
    }
  });
});
