---
title: CTF (CLI)
sidebar_position: 10
---

# CTF (CLI)

`infishark ctf` connects to the BLEShark hardware CTF platform (`https://ctf.infishark.com`) to manage accounts, download and verify challenge firmware, flash a box to the Nano, load RAM-only flags, and submit solves.

```bash
infishark ctf <command> ...
```

## Account management

```bash
infishark ctf account register you@example.com yourhandle
infishark ctf account verify
infishark ctf account resend you@example.com
infishark ctf account login you@example.com
infishark ctf account status
infishark ctf account tokens
infishark ctf account revoke <token-id>
infishark ctf account logout
infishark ctf account forgot-password you@example.com
infishark ctf account reset-password
```

`register` emails a verification code and `verify` lets you set your password. `login` saves a 30-day per-user token bound to the API endpoint. Pass `--all` to `logout` to revoke every active token.

## Playing a challenge

```bash
infishark ctf challenges               # list challenges from the server
infishark ctf stats                    # show issued and solved challenges
infishark ctf start <slug>             # download, verify, flash, and load RAM flag
infishark ctf hint <slug> 1            # read hint level 1 (increments from 1)
infishark ctf reset                    # restart the box while keeping its loaded flag
infishark ctf load                     # reload the flag for the connected challenge firmware
infishark ctf submit <slug> "flag{...}"
```

- `ctf start` downloads and verifies the challenge image, flashes it to the Nano, and provisions a RAM-only flag. Pass `--yes` to skip confirmation, or pass a local `.bin` path as a second argument to override the downloaded image.
- `ctf load [slug]` auto-detects the connected challenge firmware after a power cycle and reloads a fresh RAM flag. Passing `slug` verifies the connected box matches before loading.
- `ctf reset` restarts the box like the left+right button chord without clearing the loaded flag.

## Local box testing

For challenge authors or offline testing, `--local` skips the CTF server, flashes a local `.bin`, generates a local flag, and waits at the `flag>` prompt:

```bash
infishark ctf start ./box.bin --local
```

## API and token overrides

Every CTF command accepts `--url <base>` to target another server and `--token <token>` (or `INFISHARK_CTF_TOKEN` / `CTF_TOKEN` in the environment) to override the saved account credential.

When you finish a challenge and want stock firmware back on the Nano, run `infishark flash restore` (or `infishark flash latest`).
