---
title: Quick start
sidebar_position: 3
---

# Quick start

Install the CLI first if needed:

```sh
# Linux / macOS
curl -fsSL https://cdn.infishark.com/install.sh | sh
```

```powershell
# Windows (PowerShell)
irm https://cdn.infishark.com/install.ps1 | iex
```

See [Install](./install.md) for details.

## 1. Plug in and identify the Nano

```sh
infishark ports
infishark device info
infishark device status
```

If firmware is older than 1.2.0, or on-device OTA cannot run, flash over USB first:

```sh
infishark flash latest
```

See [Updating](/docs/basics/updating) if the CLI reports that an Espressif port is present but not responding.

## 2. Scan the air

```bash
infishark wifi scan
infishark wifi list          # last scan cache

infishark ble scan
infishark ble list
infishark ble show 1         # detail for row # from last scan
```

Add `--json` for scripting.

## 3. Capture a handshake

```bash
infishark wifi handshake --ssid "YourLabAP"
# writes hs_....pcap (+ .22000 unless --pcap-only)

# optional: hand off to hashcat on the host
infishark wifi handshake --ssid "YourLabAP" --crack --wordlist /path/to/list.txt
```

## 4. Stream monitor data into Wireshark

```bash
# Channel-locked sniff
infishark wifi monitor --channel 6 | wireshark -k -i -

# Join a network first, then capture on that BSS channel
infishark wifi monitor --ssid "YourLabAP" --pass 'secret' --out bss.pcap
```

## 5. Host-streamed captive portal

```bash
mkdir -p ./pages && echo '<html><body>hello</body></html>' > ./pages/index.html
infishark wifi portal --dir ./pages --ssid LabPortal --random-mac
```

Connect a phone to `LabPortal` and open a page. The CLI prints request metadata and streams HTML from disk.

## 6. BLE GATT peek

```bash
infishark ble gatt connect          # pick from scan, or pass an address
infishark ble gatt enum
infishark ble gatt read <uuid>
infishark ble gatt write <uuid> deadbeef
```

## 7. MITM sessions (Wi-Fi and BLE)

```bash
# Route clients through a SoftAP, log DNS, and save routed IP traffic to PCAP
infishark wifi mitm LabGuest --upstream-index 0 --dns-log

# Clone a BLE peripheral, relay ATT traffic, and write an HCI PCAP
infishark ble mitm 1 --pcap lab.pcap
```

## 8. Files

```bash
infishark files ls
infishark files pull hs_something.pcap --out ./hs.pcap
```

## Stopping a session

Long-running tools stop with **Ctrl-C** and send a device-side stop where needed. The OLED returns to its normal menus when the host releases the task.

Continue with [Wi-Fi](./wifi.md), [BLE](./ble.md), [Portal](./portal.md), [IR](./ir.md), [Files](./files.md), [Firmware](./flash.md), or [CTF](./ctf.md).
