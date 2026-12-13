---
"@lapis-notes/lapis-plugin-tasks": patch
---

Correct the `expected_version` input description of the `tasks.complete` and `tasks.skip` workflow actions. The version returned by `tasks.get` is `steps.<id>.output.snapshot.version`; the previously documented `steps.<id>.output.version` is null at run time.
