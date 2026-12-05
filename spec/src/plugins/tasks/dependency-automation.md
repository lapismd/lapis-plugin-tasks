# Dependency automation

The source contract admits compatible registry patches across all active first-party
importers. Workspace links and repository-owned packages remain outside registry
preparation. Public peer contracts, frozen installation, audits and normal CI
remain independent gates. Historical Core-only fixtures retain their original
policy and complete negative regressions.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json` (devDependencies) | `@lapis-notes/api` | `^0.6.15` | `0.6.15` |
| `package.json` (devDependencies) | `@lapis-notes/file-explorer` | `^0.2.8` | `0.2.8` |
| `package.json` (devDependencies) | `@lapis-notes/markdown` | `^0.3.2` | `0.3.3` |
| `package.json` (devDependencies) | `@lapis-notes/search` | `^0.1.12` | `0.1.15` |
| `package.json` (devDependencies) | `@lapis-notes/ui` | `^0.2.1` | `0.2.8` |
| `package.json` (devDependencies) | `@lapis-notes/workspace` | `^0.4.11` | `0.4.11` |
| `package.json` (devDependencies) | `@lapismd/design-core` | `0.13.7` | `0.13.7` |
| `package.json` (devDependencies) | `@lapismd/mira` | `~0.2.0` | `0.2.0` |
| `package.json` (devDependencies) | `@lapismd/spec-validator` | `^0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapismd/storybook-addon-visual-delta` | `0.1.5` | `0.1.5` |
| `package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.4 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `package.json` (peerDependencies) | `@lapismd/design-core` | `^0.13.2` | Peer support |

Manifest, peer and integrity facts SHA256: `1621622b050fa13ef41e3096024eef4fc4283c4d5291106075d70590c703a881`.

<!-- dependency-intake:framework-registry:end -->
