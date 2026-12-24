# krishnatejnk.com

Krishna Tej's portfolio: working pieces of three projects, a design system page, and work history.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Radix with shadcn-style components, react-hook-form, zod.

## Run it

```bash
pnpm install
pnpm dev
```

| Command | Does |
|---|---|
| `pnpm lint`, `pnpm typecheck` | Static checks |
| `pnpm test` | Unit tests, including colour contrast in both themes |
| `pnpm build && pnpm e2e` | Browser tests on desktop and phone sizes, including axe accessibility checks |

To run the browser tests with a Chrome you already have, set `CHROME_PATH` to it. Otherwise run `pnpm exec playwright install chromium` once.

## Where things are

| Path | What's there |
|---|---|
| `app/globals.css` | Every colour, type size and duration |
| `components/ui` | Shared components: button, badge, dialog, fields, slider |
| `components/demos` | The interactive pieces |
| `components/charts` | Charts, drawn as SVG and CSS |
| `app/api/replay` | Streams a recorded answer to the product advisor demo |
| `lib/work.ts` | The text of the three project pages |
| `lib/puppets` | Drawing code from [shadow-puppets](https://github.com/krishnatejnk/shadow-puppets) |

## What's real in the demos

- **Product advisor:** real answers from the project's test run on 27 November 2026, replayed. Waits over 2.2 seconds are shortened.
- **Agent run:** a sample written by hand. The agents, their order and the retry rule match the project.
- **Shadow puppets:** real recorded hand positions, drawn by the app's own code. No camera is used.

## No animation library

Everything moves with CSS. The career line uses a scroll timeline and is simply already drawn in browsers without one. Durations are tokens, so the reduced-motion setting changes them all in one place.
