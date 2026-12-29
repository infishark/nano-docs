---
title: IR (CLI)
sidebar_position: 7
---

# IR (CLI)

```bash
infishark ir <command> ...
```

## Receive and save

```bash
infishark ir rx                        # listen until Ctrl-C
infishark ir rx --once --verbose       # stop after first capture with raw timings
infishark ir rx --out captured.ir      # save session directly to a .ir file on stop
infishark ir show 1                    # detail from last session (omit # to re-list)
infishark ir save remote.ir            # save all captures from last rx session
infishark ir save remote.ir 1,3        # save specific capture numbers
```

Captures include decoded protocol fields or raw timings depending on what was heard.

## Transmit

```bash
infishark ir tx nec 20DF10EF --bits 32 --repeats 2
infishark ir tx remote.ir              # default or first button
infishark ir tx remote.ir Power        # named button or button #
infishark ir tx --capture 1            # resend from the last rx session
infishark ir raw --khz 38 --timings 9000,4500,560
infishark ir tvbgone
```

## Upload remotes to the device

```bash
infishark ir push remote.ir --slot 1
```

`--slot` selects which on-device remote slot (1 to 5) to overwrite. Host-side `.ir` parsing and writing support Flipper-style signals files for editing and export. On-device remotes can also be uploaded through the transfer portal.
