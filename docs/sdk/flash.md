---
title: Firmware (CLI)
sidebar_position: 9
---

# Firmware (CLI)

The CLI can download firmware and flash the Nano over USB. This is separate from the on-device OTA updater.

```bash
infishark flash versions               # available channels and latest tags
infishark flash latest                 # latest main firmware
infishark device update                # same as flash latest
infishark flash latest --beta          # latest beta firmware
infishark flash install v1.5.0         # a specific release tag
infishark flash setup                  # install latest BLEShark Setup (or pass a tag)
infishark flash write app.bin          # write a local image at 0x10000
infishark flash write app.bin --offset 0x10000
infishark flash restore                # restore stock firmware (same as flash latest)
infishark update --check               # check for a newer host CLI release
infishark update                       # update the host CLI binary, not the Nano
```

The CLI checks the catalog, fetches the image on the host, and asks before flashing. Use `--yes` only after checking the target. `flash write` defaults to the application partition offset `0x10000` and accepts hex (`0x...`) or decimal values for `--offset`.

:::warning[Setup and stored data]
`infishark flash setup` verifies components against bundled SHA-256 digests and preserves storage unless you pass `--erase-storage` (or skip prompts with `--yes`). Use `--keep-storage` to explicitly skip a full erase. Back up anything you need before switching firmware, and keep the USB cable connected until flashing and reboot finish.
:::

If no flasher is installed, the CLI can use `espflash`. See `infishark flash --help` for current options. For updates without a computer, see [Updating](/docs/basics/updating).
