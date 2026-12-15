# PowerButton

PowerButton is a small, open-source desktop app that lets non-technical users
start and stop a cloud virtual machine, check its status, and allow their
current IP address through its security group, all from one window.

> **Status: early development.** The app is being built in stages.

## What it does

- **Start / Stop** a virtual machine.
- **Status** shows whether it is running or stopped.
- **Allow my IP** adds your current public IP (as `/32`, on port 443 by default)
  to the VM's security group. If your IP is already allowed, nothing is added.
- Cloud-neutral by design: providers sit behind one interface. AWS comes first.

## Platforms

One app per operating system:

- macOS (Apple Silicon)
- Windows (x64)
- Linux

## How it connects to your cloud

For AWS it uses credentials already saved on
your computer (an AWS access key in `~/.aws/credentials`, or the standard AWS
environment variables). Your choices (profile, region, instance ID, security
group ID, port) are saved in a `config.json` file in the app's per-user data
folder.

## Getting started (development)

Requires Node.js 22.22 or newer.

```sh
npm install
npm start        # run the app in development
npm test         # run the tests
npm run lint     # check code style and likely mistakes
npm run lint:fix # fix style problems automatically
npm run make     # build an installer for your current OS
```

Build each OS on that OS. A Mac builds the Mac app, Windows builds the Windows
app, and so on.

## First launch warning

Builds are not code-signed yet, so macOS (Gatekeeper) and Windows (SmartScreen)
may warn that the publisher is unknown. See the user guide for the steps to open
the app anyway.

## Documentation

- [Architecture](docs/Architecture.md): how the app is put together, written for
  people new to Electron
- [User guide](docs/UserGuide.md): for the people who will click the buttons
- [Contributing](CONTRIBUTING.md): how to help

## License

[MIT](LICENSE) © Glen Jarvis
