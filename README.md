# D&D Ability Calculator

A point-buy calculator for Dungeons & Dragons ability scores. Pick a base score
(6–20) and racial bonus for each ability to see the final score, its modifier,
and the total points spent against your budget.

Deployed on [Vercel](https://vercel.com).

Built with [React 19](https://react.dev) and [Vite](https://vite.dev), tested with
[Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com).

## Requirements

- Node.js 26 (see `.nvmrc`; run `nvm use` to switch)

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Start the dev server with hot reload (alias: `start`) |
| `npm test`         | Run tests in watch mode                             |
| `npm run test:run` | Run tests once (used in CI)                         |
| `npm run lint`     | Lint the project with ESLint                        |
| `npm run build`    | Create a production build in `dist/`                |
| `npm run preview`  | Serve the production build locally                  |

## Project layout

- `src/abilities.js`: scoring rules (modifiers, point-buy costs), unit-tested
  in `src/abilities.test.js`
- `src/App.jsx`: the calculator UI (React Bootstrap)

## Deployment

The app is hosted on Vercel, connected to this GitHub repository. Vercel
detects Vite automatically (build command `npm run build`, output `dist/`):
pushes to `master` deploy to production, and every pull request gets a
preview URL.

## Continuous integration

GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests, build and
`npm audit` on Node 26 for every push and pull request. Dependabot
(`.github/dependabot.yml`) opens weekly grouped dependency updates.
Dependabot PRs that aren't major-version updates are set to auto-merge
(squash) by `.github/workflows/dependabot-automerge.yml`; GitHub merges them
only after the required CI checks pass.
