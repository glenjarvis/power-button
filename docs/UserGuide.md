# PowerButton user guide

PowerButton lets you turn a cloud computer on and off, see whether it is running,
and let your current location connect to it. This guide assumes no technical
background.

## Before you start

You need two things from whoever manages your cloud computer:

1. **Your AWS access key**, already saved on this computer. PowerButton uses it
   but never stores or shows it.
2. **Three details**: the _region_, the _instance ID_, and the _security group
   ID_. They look like `us-east-1`, `i-0abc123...`, and `sg-0abc123...`.

If you are missing either one, ask that person. PowerButton cannot work without
them.

## Installing

**macOS (Apple Silicon):** open the `.zip`, then drag **PowerButton** into your
**Applications** folder.

**Windows:** run **Setup.exe** and wait a few seconds. PowerButton appears in
your Start menu.

**Linux:** install the `.deb` (Ubuntu, Debian) or the `.rpm` (Fedora).

## Opening it the first time

PowerButton is not yet signed by a registered publisher, so your computer may
warn you the first time. That is expected. It does not mean something is wrong.

- **macOS:** if it says it cannot be opened, open **System Settings > Privacy &
  Security**, scroll down, and click **Open Anyway**.
- **Windows:** if a blue "Windows protected your PC" window appears, click
  **More info**, then **Run anyway**.

You only need to do this once.

## Setting it up

The first time, open **Settings** and fill in:

| Setting           | What to enter                                          |
| ----------------- | ------------------------------------------------------ |
| Provider          | Your cloud (AWS)                                       |
| Profile           | The name of your saved access key (pick from the list) |
| Region            | Where your computer lives, such as `us-east-1`         |
| Instance ID       | The computer you want to control                       |
| Security group ID | The "door" that decides who may connect                |
| Port              | Leave as **443** unless told otherwise                 |

Click **Test connection**. If it says it worked, click **Save**.

## Using it

The main window has a status line and four buttons:

- **Start**: turns the computer on. It can take a minute or two.
- **Stop**: turns it off.
- **Status**: checks whether it is running right now.
- **Allow my IP**: lets this computer connect. Use it when you are somewhere new,
  such as a different office or café.

At the bottom you will see your current public IP address. That is the address
**Allow my IP** will let in.

Clicking **Allow my IP** more than once from the same place is harmless. If your
address is already allowed, PowerButton tells you and changes nothing.

## If something goes wrong

| What you see                                   | What to do                                                          |
| ---------------------------------------------- | ------------------------------------------------------------------- |
| "No AWS credentials found" for your profile    | The access key is missing. Ask whoever manages your cloud computer. |
| "Not allowed" or "access denied"               | Your key does not have permission. Ask them to check it.            |
| The instance or security group cannot be found | Check the IDs and the region in Settings.                           |
| It hangs or times out                          | Check your internet connection and try again.                       |
| The warning on first open                      | See "Opening it the first time" above.                              |

_(The messages in this table are placeholders. They will be updated to match what
the app actually shows.)_

## Your information

PowerButton saves your settings on this computer only. It never saves your access
key or sends it anywhere. It does contact AWS to do what you ask, and
`checkip.amazonaws.com` to find your public IP.
