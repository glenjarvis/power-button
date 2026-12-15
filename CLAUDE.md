# PowerButton

Open-source, cloud-neutral desktop app (Electron + TypeScript) that lets
non-technical users start/stop a virtual machine, check its status, and allow
their current IP in the security group. AWS first. See
`docs/Architecture.md` for how it fits together.

## Status

Early. The Forge scaffold (Electron + Vite + TypeScript) is in the repo as the
template's default "Hello World", with the main process converted to an ES
module. The planned `src/` layout (`main/`, `preload/`, `renderer/`, ...) is not
built yet; files are still flat in `src/`. See "Next steps" below before
assuming a file exists.

## Commands

See the `scripts` in `package.json`, explained in README.md ("Getting started").

## Architecture rules

How the app fits together lives in `docs/Architecture.md`.

- Keep `contextIsolation` on and `nodeIntegration` off.
- Cloud work happens only in the main process, behind the `Provider` interface.
  The AWS provider uses the EC2 client only (no other AWS clients).
- The main process builds to `main.mjs` (an ES module). Keep the `build.lib` and
  `createRequire` banner in `vite.main.config.mts` and the `__dirname` rebuild in
  `main.ts`; they exist because `electron-squirrel-startup` is a CommonJS
  package. The preload stays CommonJS (`preload.cjs`).

## Conventions

- ES modules in source (`import`/`export`). Config files use `.mts`.
- Never store or log secrets. Credentials come from the user's existing setup
  (For example, for AWS, profiles in `~/.aws/credentials` or the AWS environment variables).
- Comment the non-obvious Electron concepts (main vs preload vs renderer). Many
  readers are new to Electron.
- `allowMyIp()` never removes old rules; stale rules piling up is an accepted
  situation. The rest is in `docs/Architecture.md`.
- Keep code small and readable. No extra features beyond the plan.

## Decided: do not add

CI, code of conduct, issue or PR templates, SSO sign-in (deferred), instance or
security group lookup in settings, deb/rpm/zip changes (keep the Forge default
makers).

## Next steps

Not built yet, roughly in this order:

1. Decide the `src/` layout: move main, preload and renderer into folders, or
   keep the template's flat files and add folders only for `providers/`,
   `config/` and `shared/`.
2. Provider interface and the mock provider.
3. Config load/save (`config.json` in `userData`).
4. Tests: Vitest is installed, configured in `vitest.config.mts` (tests live
   next to the code as `src/**/*.test.ts`), and `npm test` runs `vitest run`.
   Only a placeholder test exists (`src/sanity.test.ts`). Delete it once the
   first real test, for the mock provider (item 2), is in.
5. AWS provider (EC2 client), including a plain-language message when
   credentials are missing or wrong.
6. Settings screen: provider, profile (dropdown), region (dropdown), instance ID,
   security group ID, port (default 443). The CIDR suffix is always /32 and is
   not a setting. Save and "Test connection" buttons, plain-language labels,
   inline validation.

Verification: `npm start` runs; `npm test` passes; `npm run make` builds an
installer on each OS (build each OS natively). So far only `npm run package`
has been tried, on macOS.

## Still open

- Test the ES module main process on Windows (Squirrel install and uninstall
  events); it could only be tested on macOS so far.
- When the first real preload is written, check whether a sandboxed preload can
  be an ES module.
- `npm audit` still reports 11 moderate `glob` findings. They come from
  `electron-winstaller` and `electron-installer-common` (the squirrel, deb and rpm
  makers), which are on their latest releases and still use glob 7. Forcing newer
  glob or rimraf versions would likely break those makers. Treat
  `npm audit --audit-level=high` as the passing check, and re-check when Forge
  or those packages release updates.
- `package.json` overrides `node-gyp` to `^13.2.0` so the build tools pick up the
  patched `tar` 8. This needs Node 22.22 or newer. Remove the override once
  `@electron/rebuild` depends on node-gyp 13 itself.
