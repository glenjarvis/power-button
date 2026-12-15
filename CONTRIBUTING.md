# Contributing to PowerButton

Thanks for helping. PowerButton is meant to stay small and readable, so a few
simple habits go a long way.

## Getting set up

You need Node.js 22.22 or newer.

```sh
npm install
npm start        # run the app in development
npm test         # run the tests (Vitest)
npm run lint     # report likely mistakes and style problems
npm run lint:fix # fix what can be fixed automatically
npm run make     # build an installer for the OS you are on
```

Build and test each operating system on that operating system. A Mac builds the
Mac app, Windows builds the Windows app, and so on.

To learn how the pieces fit together, read
[docs/Architecture.md](docs/Architecture.md) first. It explains main, preload
and renderer for people new to Electron.

## Guidelines

- **Keep it small and readable.** Prefer plain code over clever code.
- **Comment the Electron parts.** Many readers are new to Electron. Add a short
  comment wherever it is not obvious which part (main, preload or renderer) is
  running, or why something crosses between them.
- **ES modules everywhere in source.** Use `import` and `export`. Config files
  use the `.mts` extension.
- **Never store secrets.** PowerButton uses credentials already on the user's
  computer. Do not add code, config or tests that save or log keys. Never commit
  real credentials, even for testing.
- **Keep the page sandboxed.** The renderer talks to the main process only
  through the typed API in the preload script. Do not turn on `nodeIntegration`
  or turn off `contextIsolation`.
- **Add a test** for new logic, especially anything in `src/providers/` or
  `src/config/`.
- **Run `npm run lint` and `npm test`** before you propose a change.

## Adding a cloud provider

Providers live in `src/providers/`. Each one implements the `Provider` interface
in `src/providers/types.ts` (`start`, `stop`, `status`, `allowMyIp`,
`listProfiles`). The `mock/` folder is the smallest working example. Copy its
shape, add your folder, and register it in `src/providers/index.ts`.

## Proposing a change

1. Open an issue first for anything bigger than a small fix, so we can agree on
   the approach.
2. Keep each change focused on one thing.
3. Describe what changed and why, in plain language.

## License

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).
