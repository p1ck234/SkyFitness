# Contributing to SkyFitness

Please use a small focused branch from `main`. Before substantial work, open an issue or discuss the change with the repository owner.

1. Follow the [local setup instructions](README.md#quick-start) and use only a development Firebase project that you control.
2. Describe the issue and the expected behavior; use synthetic test data rather than private user records.
3. Run `npm run check` before opening a pull request. Add or update tests if you change calculations or pure utilities.
4. Include reproduction steps, screenshots for UI changes when helpful, and any known limitations in the PR description.
5. Do not commit credentials, `.env.local`, personal data or third-party assets without permission.

For existing ESLint findings, prefer small cleanup changes near the code you work on. The legacy lint backlog is tracked separately from the required CI checks.

By contributing, you agree that your contribution can be distributed under the project's [ISC license](LICENSE). Only submit work you have the right to license.
