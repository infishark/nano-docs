---
title: FAQ
sidebar_position: 12
---

# FAQ

## Does the CLI replace the OLED UI?

No. Handheld workflows, including the Shiver mesh, remain first-class. The CLI covers host-driven research and automation.

## Why is firmware closed?

The product firmware stays closed. The host SDK and CLI are open so you can script the radio without reverse-engineering flash images.

## Which features require Linux?

Wi-Fi adapter and BLE HID bridge expect Linux (tun, evdev, hidraw, and root). Other commands use serial and work wherever the OS exposes the CDC port.

## Associated monitor vs channel monitor

- **Channel monitor** does not join a network. Pick a channel and sniff RF traffic.
- **Associated monitor** joins with `--ssid`/`--pass` or `--index`, then sniffs on the AP channel. Other clients' unicast traffic stays encrypted.

## Can I decrypt everyone's Wi-Fi after joining?

No. Association gives the Nano its own keys and group keys for that BSS. Other stations' pairwise traffic remains protected. For password auditing, use `wifi handshake` and hashcat on the host.

## How do I update firmware from a computer?

Install the CLI ([Install](./install.md)), plug the Nano in over USB-C, and run `infishark flash latest`. Leave the cable connected until the flash finishes. If the CLI reports `Espressif port(s) present but not responding`, hold the left button while plugging the Nano in, then run `infishark flash setup`. See [Updating](/docs/basics/updating) for the full procedure.

## Where is the full flag list?

```bash
infishark --help
infishark wifi --help
infishark wifi monitor --help
```

Guides here prioritize workflows over copying every flag.

## What is the CTF feature?

`infishark ctf` works with the hardware CTF service at `ctf.infishark.com` to manage accounts, flash challenge boxes, read hints, reset a box, and submit flags. See [CTF (CLI)](./ctf.md) for the full command set. A community app catalog (`infishark app list|install`) is planned for a future release.
