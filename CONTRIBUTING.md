# Contributing

Bug reports, fixes, docs and new components are welcome. By taking part you
agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Before you start

- **Question or rough idea:** start a [discussion][discussions].
- **Bug:** search the [issues][issues], then open one with a reproduction.
- **New component or a change in behavior:** open an issue first, so we agree on
  the API before you write it.
- **Typo or small fix:** open a pull request directly.
- **Security problem:** follow the [security policy](SECURITY.md), not an issue.

## Setup

The repo runs on [Bun](https://bun.sh) and Node.js 24.

```sh
git clone https://github.com/<you>/labsUI.git
cd labsUI
bun install
bun dev
```

## Making a change

Branch off `main` and name the branch after the change: `feat/date-range`,
`fix/dialog-focus`, `docs/cli-update`.

- Component rules (API, motion, tokens, accessibility) are in
  [components.md](.claude/rules/components.md).
- Everything in `src/components` and `src/lib` is copied into users' projects.
  It can't import from `src/site` or `src/app`.
- Submit only code and assets you have the right to share under the
  [MIT license](LICENSE).

Run the checks before you push:

```sh
bun run format
bun run lint
bun run typecheck
bun run check-dead-code
bun test
bunx markdownlint-cli2
```

## Commits and pull requests

A pull request is squashed into one commit and its title becomes the commit
message, so the title follows
[Conventional Commits](https://www.conventionalcommits.org):

```text
fix(Dialog): return focus to the trigger on close
feat(cli): add a --dry-run flag
```

| Type                        | Use for                                |
| --------------------------- | -------------------------------------- |
| `feat`                      | New component, prop, command or option |
| `fix`                       | Bug fix                                |
| `docs`                      | Documentation only                     |
| `refactor`, `perf`, `style` | Code change without new behavior       |
| `test`                      | Tests only                             |
| `build`, `ci`, `chore`      | Tooling, dependencies, releases        |
| `revert`                    | Undoing an earlier commit              |

The scope is optional: a component name as written in code, `ui`, `cli` or
`site`. Mark a breaking change with `!`, as in `feat(Select)!: …`, and describe
the migration in the pull request.

- One change per pull request.
- Link the issue: `Closes #123`.
- For a visual change, add screenshots in light and dark mode.
- Commits inside the pull request can be named freely.

A maintainer reviews and merges. Workflows from outside contributors start after
a maintainer approves the run.

## Versions

The CLI ships the components, so both share one version, tagged `cli-v<version>`
and following [Semantic Versioning](https://semver.org). Before 1.0, a minor
release can contain breaking changes. Maintainers publish releases; leave version
numbers out of your pull request.

[discussions]: https://github.com/kznlabs/labsUI/discussions
[issues]: https://github.com/kznlabs/labsUI/issues
