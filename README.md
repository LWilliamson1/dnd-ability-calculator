# D&D Ability Calculator

A React app for calculating Dungeons & Dragons ability scores.

Built with [React 19](https://react.dev) and [Vite](https://vite.dev), tested with
[Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com).

## Requirements

- Node.js 22.22+ or 24.15+ (see `.nvmrc`; run `nvm use` to switch)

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
| `npm run build`    | Create a production build in `build/`               |
| `npm run preview`  | Serve the production build locally                  |

## Continuous integration

GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests, build and
`npm audit` on Node 22 and 24 for every push and pull request. Dependabot
(`.github/dependabot.yml`) opens weekly grouped dependency updates.
