---
title: Wi-Fi (CLI)
sidebar_position: 4
---

# Wi-Fi (CLI)

```bash
infishark wifi <command> ...
```

Run `infishark wifi <command> --help` for every flag.

## Scan

```bash
infishark wifi scan
infishark wifi scan --active --channel 6
infishark wifi list
```

Host-side OUI enrichment uses the local database installed by `infishark manage oui update`, or a custom file via `--oui-db`. Pass `--no-hidden`, `--dwell`, `--ssid`, or `--bssid` to narrow a scan.

## Details and recon

```bash
infishark wifi scan --verbose
infishark wifi show 1
infishark wifi recon 1 --seconds 30
infishark wifi recon --ssid LabAP
```

`wifi show` opens detail for one AP from the last scan. `wifi recon` locks onto its channel and tracks stations, probes, and airtime while listening. Without a time limit, stop it with Ctrl-C. A shared SSID picks the strongest BSSID; use `--bssid` to pick a specific AP.

## Saved networks

Saved networks are used by on-device Connect, OTA updates, the adapter, Wi-Fi MITM, and associated monitoring.

```bash
infishark wifi saved list
infishark wifi saved add --ssid Lab --pass '...'
infishark wifi saved rm 0
```

## Deauth

```bash
infishark wifi deauth --ssid LabAP
infishark wifi deauth --bssid AA:BB:CC:DD:EE:FF --channel 6
infishark wifi deauth --bssid 1 --client 11:22:33:44:55:66
```

Runs until Ctrl-C. Supports `--reason` and `--interval-ms`. Authorized testing only.

## Handshake and PMKID

```bash
infishark wifi handshake --ssid LabAP
infishark wifi handshake --bssid AA:BB:CC:DD:EE:FF --channel 6 --pmkid-only
infishark wifi handshake --ssid LabAP --no-pmkid
infishark wifi handshake --ssid LabAP --passive
infishark wifi handshake --ssid LabAP --out ./cap --crack --wordlist rockyou.txt
```

Captures write a PCAP and a hashcat `.22000` file on the host (use `--pcap-only` to skip `.22000`). PMKID and 4-way share the same pipeline. Pass `--continuous` to keep collecting after the first crackable capture, and `--timeout` / `--grace` to adjust dwell timers. If `--wordlist` is omitted with `--crack`, the CLI uses its bundled top-100k wordlist.

## Monitor

```bash
# Lock a channel without associating
infishark wifi monitor --channel 6 --out ch6.pcap

# Associate first, stay on the AP channel, then sniff
infishark wifi monitor --ssid LabAP --pass 'secret' --out bss.pcap
infishark wifi monitor --index 0 --filter eapol
```

Named filter presets are `all`, `eapol`, `deauth`, `probe-req`, `beacons`, and `no-beacons`. You can refine capture with frame `--type` (`mgmt,data,ctrl`), `--subtype`, `--ctrl-subtype`, `--data-subtype`, `--block` (invert subtype masks), `--ethertype`, `--bssid`, `--src`, `--dst`, `--vendor`, `--min-rssi` / `--max-rssi`, `--phy`, `--min-len` / `--max-len`, `--dedup`, `--encrypted` / `--unencrypted`, and up to 8 byte matches (`--match OFFSET:HEX[/HEXMASK]`).

:::note[Associated monitor limits]
Staying associated keeps the Nano on the AP channel and improves visibility of BSS and group traffic. Other clients' unicast traffic stays encrypted with their own keys.
:::

## Wi-Fi MITM (router)

Route clients through a Nano SoftAP to inspect DNS, watch specific flows, rewrite DNS answers, block clients, or serve captive HTTP.

```bash
# Interactive setup: prompts for SoftAP name, passphrase, and upstream
infishark wifi mitm

# Bridge a saved upstream slot, log DNS, and rewrite a domain
infishark wifi mitm LabGuest --upstream-index 0 --dns-log \
  --rewrite login.lab.local=192.168.4.1

# Clone an upstream SSID and steer its clients over with deauth
infishark wifi mitm LabCorp --upstream-ssid LabCorp --upstream-pass 'secret' --steer

# Isolated island AP (no upstream) with captive HTTP
infishark wifi mitm LabIsland --upstream-none --channel 6 --http portal

# Watch selected flows and write both PCAP and NDJSON events
infishark wifi mitm LabGuest --upstream-index 0 \
  --watch 192.168.4.2:80/tcp/both --watch-bytes 128 \
  --pcap session.pcap --capture events.ndjson
```

Key options:

| Flag | Purpose |
| --- | --- |
| `--pass <pw>` | SoftAP WPA2 passphrase (8 to 63 chars; blank for open) |
| `--hidden` / `--max-clients <1-10>` | Hide SSID or cap associated clients (default 4) |
| `--upstream-index <n>` | Route through a saved network slot |
| `--upstream-ssid` / `--upstream-pass` | Route through explicit upstream credentials |
| `--upstream-none --channel <1-13>` | Island mode with no upstream (requires captive DNS) |
| `--steer` | Deauth the upstream so clients rejoin when SoftAP matches upstream SSID |
| `--dns <forward\|captive\|static>` | DNS mode (`--dns-server` required with `static`) |
| `--dns-log` | Print client DNS queries |
| `--rewrite <name=a.b.c.d>` | Rewrite A-record answers on forward DNS (repeatable, up to 8) |
| `--intercept-dns` | Hold DNS queries for SDK callbacks (`--intercept-timeout-ms`, default 500 ms; CLI auto-allows) |
| `--http <off\|portal>` | Enable captive HTTP (`portal` defaults DNS to `captive`, `--host-timeout-ms` default 15000) |
| `--block <mac>` | Drop a client MAC (repeatable, up to 10) |
| `--watch <ip:port[/tcp\|udp][/in\|out\|both]>` | Capture payload bytes on matching flows (repeatable, up to 4; `--watch-bytes` 1 to 180, default 64) |
| `--pcap <file>` | Override the raw-IP PCAP path (defaults to `<datetime>.pcap` in the current directory) |
| `--capture <file>` | Write events as NDJSON |
| `-v` / `--verbose` | Print AP, DHCP, heap, and NAT diagnostics |

Stop a session with Ctrl-C. The PCAP written by `wifi mitm` contains routed IP traffic, not 802.11 monitor frames. For programmatic allow, drop, or IP replacement on held DNS queries, see the `wifi_mitm` example in [Rust library](./library.md).

## Raw TX

```bash
infishark wifi tx --hex <frame-hex-no-fcs> --channel 6 --count 3
infishark wifi tx beacon --ssid LabTest --channel 6 --count 3
infishark wifi tx deauth --bssid AA:BB:CC:DD:EE:FF --channel 6 --count 3
```

Named templates: `deauth`, `disassoc`, `auth-open`, `assoc-req`, `probe-req`, `beacon`, `rts`, `cts`, `ack`, `ps-poll`, `bar`, `cf-end`, `null`, `qos-null`, `data`, and `qos-data`.

Use `--ap` or `--bssid` (MAC or scan row `#`), `--sta`, `--ra`, `--ta`, `--reason`, `--duration`, `--aid`, `--tid`, `--ssn`, and `--payload` (hex MSDU for data templates) to populate template fields. `--count` and `--interval-ms` control on-device bursts; `--count 0` runs until Ctrl-C. The radio appends the FCS to raw frames. Use only on authorized test networks.

## Adapter (Linux)

Turns the Nano into a USB serial SLIP tunnel to a saved or direct network. See [Wi-Fi Adapter](/docs/pentesting/wi-fi-adapter).

```bash
sudo infishark wifi adapter 0
sudo infishark wifi adapter --ssid Lab --pass '...' --randomize-mac
sudo infishark wifi adapter 0 --route-all --no-oled
```

Options include `--hostname` (DHCP hostname), `--ifname` (default `ishark0`), `--mtu` (default 1400), `--mss` (TCP MSS clamp, default 1360), `--route-all` (temporarily moves the default route through the tunnel and restores it on exit), and `--no-oled` (starts with the Nano OLED off for higher throughput; press `d` while running to toggle).

## Portal

See [Portal](./portal.md) for SoftAP options and host-streamed HTML.
