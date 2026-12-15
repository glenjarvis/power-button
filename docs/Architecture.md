# Architecture

This page explains how PowerButton is put together. It is written for people who
are new to Electron, so it starts with the one idea everything else depends on.

> Some of this describes the planned layout. Folders and files marked
> _(planned)_ do not exist yet.

## The big idea: three separate worlds

An Electron app is really three programs that talk to each other:

| Part         | What it is                                                       | Can it touch your computer?             | In this repo      |
| ------------ | ---------------------------------------------------------------- | --------------------------------------- | ----------------- |
| **Main**     | A Node.js program. It creates the window and does the real work. | Yes. Files, network, cloud credentials. | `src/main.ts`     |
| **Preload**  | A tiny script that runs before the page loads.                   | Limited. It is a controlled doorway.    | `src/preload.ts`  |
| **Renderer** | The web page you see: HTML, CSS and TypeScript.                  | No. It is sandboxed like a website.     | `src/renderer.ts` |

Why split it up? Safety. The page shows buttons and text, and should never hold
cloud credentials or call the cloud itself. Only the main process does that. The
page can only ask the main process to do something, through the preload doorway.

## What happens when you click "Start"

```text
 Renderer (the page)      Preload (the doorway)         Main (does the work)
 -------------------      ---------------------         --------------------
 click "Start"
   window.api.start()  -> ipcRenderer.invoke(           ipcMain.handle(
                            'host:start')  ----------->   'host:start') runs
                                                           provider.start()
                                                           (talks to the cloud)
 status panel updates <-  result comes back  <-----------  returns the new status
```

1. The renderer calls a function on `window.api`. That object exists only
   because the preload script put it there.
2. The preload forwards the call to the main process over a named channel.
3. The main process runs the real code and sends the answer back.
4. The renderer shows the result.

The page never gets direct access to Node.js, the file system, or Electron
itself. It gets a short list of named functions. This is what `contextIsolation`
(on) and `nodeIntegration` (off) enforce.

## Channels

Every message between the page and the main process has a name. They all live in
one file, `src/shared/types.ts` _(planned)_, so the three parts cannot disagree.

| Channel                          | Does                                                              |
| -------------------------------- | ----------------------------------------------------------------- |
| `host:start`                     | Start the virtual machine                                         |
| `host:stop`                      | Stop it                                                           |
| `host:status`                    | Report whether it is running                                      |
| `host:public-ip`                 | Look up this computer's public IP                                 |
| `host:allow-ip`                  | Allow this IP in the security group (only if not already allowed) |
| `settings:get` / `settings:save` | Read and save the user's settings                                 |
| `settings:list-profiles`         | List the AWS profiles found on this computer                      |

_(The names after `host:public-ip` are proposed and may change.)_

## Providers: one interface, many clouds

The main process never talks to AWS directly. It talks to a **provider**, an
object with the same few methods for every cloud:

- `start()`, `stop()`, `status()`
- `allowMyIp()`
- `listProfiles()` (for the settings dropdown)

`src/providers/` _(planned)_ holds one folder per provider: `aws/` is the real
one and `mock/` is a fake one that answers instantly, with no network. Adding
another cloud later means writing another folder that implements the same
interface.

### Mocks

Everything fake is tagged with a `// MOCK:` comment so it is easy to find with a
search. The mock provider appears in development builds only. Setting
`POWER_BUTTON_PROVIDER=mock` forces it on in a built app, which is useful for
testing.

## Settings and secrets

- Settings (provider, profile name, region, instance ID, security group ID, port)
  are saved in one `config.json` inside Electron's per-user data folder. Each
  operating system puts that folder in its usual place.
- **Secrets are never saved by PowerButton.** For AWS the main process uses the
  credentials already on the computer, through the standard AWS lookup order
  (`~/.aws/credentials` or the AWS environment variables).

## Allowing your IP

1. The main process asks `https://checkip.amazonaws.com` for this computer's
   public IP.
2. It adds `/32` (just that one address) and uses the configured port (443 by
   default).
3. It reads the security group first. If the rule already exists, it does
   nothing.
4. Otherwise it adds the rule. Old rules are never removed.

## Folder map _(planned)_

```text
src/
  main/        window creation and the channel handlers
  preload/     the doorway: exposes window.api to the page
  renderer/    index.html, renderer.ts, styles.css
  shared/      channel names and types used by all three parts
  providers/   the Provider interface, aws/, mock/
  config/      load and save config.json
```

## Build tooling

The app is built with Electron Forge and Vite, with TypeScript throughout.
`npm start` runs it in development and `npm run make` builds an installer for
the OS you are on.
