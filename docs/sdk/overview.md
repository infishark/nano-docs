---
title: SDK & CLI overview
slug: /sdk
sidebar_position: 1
---

# SDK & CLI

The `infishark` host SDK and CLI control the BLEShark Nano from a computer over USB. The Nano handles RF transmission, reception, and local tasks. Your computer handles enrichment, packet captures, wordlists, and scripting.

On-device menus keep working without a host. The CLI adds workflows that fit poorly on a 0.66-inch screen: Wireshark streaming, hashcat-ready captures, host-streamed multi-file portals, GATT scripting, HID bridging, and file transfer.

## Requirements

- A BLEShark Nano with firmware supporting the USB control plane.
- A USB port and data-capable cable.
- The open-source `infishark` CLI from [Install](./install.md).
- Linux and root for Wi-Fi adapter mode and BLE HID bridging. Other commands work on Windows, macOS, and Linux wherever the serial port is exposed.

## How it splits work

| On the Nano | On the host |
| --- | --- |
| RF TX and RX, SoftAP, STA, promiscuous capture | OUI enrichment, jq, Wireshark, hashcat |
| Timed deauth, PMKID, EAPOL capture | Large PCAPs, wordlists, GPUs |
| SoftAP, captive DNS, thin HTTP | Multi-file HTML, automation |
| BLE central, peripheral, HID radio | Scripting, bridges, CTF workflows |

## Command map

| Area | Entry point | Highlights |
| --- | --- | --- |
| Ports | `infishark ports` | Find connected Nanos and their modes |
| Device | `infishark device info` / `status` / `update` | Identity, heap, battery, mesh, USB update |
| Wi-Fi | `infishark wifi ...` | Scan, recon, saved networks, deauth, handshake, monitor, adapter, portal, MITM/router, raw TX |
| BLE | `infishark ble ...` | Scan, bonds, GATT central, advertise, GATT server, HID, MITM |
| IR | `infishark ir ...` | RX, TX, raw timings, `.ir` save/push, TV-B-Gone |
| Files | `infishark files ...` | List, pull, push, and remove on-device files |
| Firmware | `infishark flash ...` | List versions, install main/beta/setup firmware, write local images |
| CTF | `infishark ctf ...` | Account, challenges, box start, hints, reset, load, submit |
| Database | `infishark manage ...` | Local OUI and Bluetooth SIG company databases |
| CLI updater | `infishark update` | Update the host binary (`--check` to inspect without installing) |

## Interactive shell

Run `infishark` with no arguments to open the interactive shell. Scan results, GATT enum tables, and IR captures stay cached across commands so you can reference rows by number (`wifi show 1`, `ble gatt read 3`, `ir tx --capture 1`).

Built-in shell commands:

- `ports`: list detected Nanos.
- `select <N|port>`: switch the active device when multiple Nanos are attached.
- `clear`: clear the terminal.
- `!cmd`: run a local shell command without leaving `infishark`.
- `help` / `<command> --help`: inspect commands and flags.
- `exit`, `quit`, or `:q`: leave the shell.

Inside the shell, `ble gatt subscribe` returns to the prompt immediately and prints incoming notifications in the background while you run other commands.

## Global flags

```bash
infishark --port /dev/ttyACM0 ...   # force a serial port
infishark --json ...                # machine-readable output where supported
infishark --timeout-ms 5000 ...     # serial read timeout (default 2000)
infishark --no-banner ...           # compact wordmark instead of the large banner
```

## Local databases (`manage`)

Wi-Fi and BLE scans resolve MAC vendors and Bluetooth company IDs offline from local databases on your computer:

```bash
infishark manage oui update
infishark manage oui path
infishark manage oui lookup AA:BB:CC:DD:EE:FF

infishark manage company update
infishark manage company path
infishark manage company lookup 0x004C 76
```

Use `--oui-db <path>` or `--company-db <path>` to point `manage`, `wifi`, or `ble` at a custom file, or `--url` on `update` to pull from a custom mirror.

## Next steps

1. [Install](./install.md)
2. [Quick start](./quickstart.md)
3. [Updating](/docs/basics/updating) if the Nano is below firmware 1.2.0 or on-device OTA cannot run
4. Topic guides: [Wi-Fi](./wifi.md), [BLE](./ble.md), [Portal](./portal.md), [IR](./ir.md), [Files](./files.md), [Firmware](./flash.md), [CTF](./ctf.md), [Rust library](./library.md), [FAQ](./faq.md).

Flag-level documentation remains `infishark <command> --help` and the open SDK source.

:::warning[Authorized use only]
Use only on networks and devices you own, have written permission to test, or operate in a controlled lab.
:::
