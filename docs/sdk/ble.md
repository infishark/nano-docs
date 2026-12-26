---
title: BLE (CLI)
sidebar_position: 5
---

# BLE (CLI)

```bash
infishark ble <command> ...
```

## Scan

```bash
infishark ble scan
infishark ble list
infishark ble show 1
```

Company and vendor enrichment use the local databases from `infishark manage company update` and `infishark manage oui update` (override with `--company-db`, `--oui-db`). Scan supports `--duration`, `--phy 1m|coded|all`, `--passive`, `--dedup`, `--interval`, and `--window`.

## GATT central

```bash
infishark ble gatt connect                 # interactive pick
infishark ble gatt connect AA:BB:CC:DD:EE:FF
infishark ble gatt status
infishark ble gatt pair
infishark ble gatt enum
infishark ble gatt recon                   # live link, identity, and notification profiler
infishark ble gatt read <uuid>
infishark ble gatt read all
infishark ble gatt write <uuid> deadbeef
infishark ble gatt write <uuid> "hello" --format ascii --no-response
infishark ble gatt subscribe <uuid>        # streams notifications until Ctrl-C
infishark ble gatt subscribe all --indicate
infishark ble gatt unsubscribe <uuid>
infishark ble gatt disconnect
```

- `connect` accepts an address or row `#` from `ble scan` / `ble bonds`, plus pairing flags (`--secure`, `--no-pair`, `--bond`, `--mitm`, `--sc`, `--io-cap 0..4`, `--passkey`), `--addr-type`, `--connect-timeout-ms`, and connection timing flags (`--min-interval`, `--max-interval`, `--latency`, `--supervision-timeout`).
- `recon` profiles the active connection (link parameters, peer identity, and live notifications) until Ctrl-C or `--seconds`.
- `read`, `write`, `subscribe`, and `unsubscribe` accept UUIDs or row numbers from the last `ble gatt enum`. `read` and `subscribe` support `--format hex|hex-spaced|ascii|bits|auto`; `write` supports `--format hex|ascii`.
- Inside the interactive shell, `ble gatt subscribe` returns to the prompt immediately and keeps streaming notifications in the background.

## Saved bonds

```bash
infishark ble bonds
infishark ble bonds forget AA:BB:CC:DD:EE:FF
infishark ble bonds forget --all
```

The bond roster includes saved peer names. GATT connect can reuse a stored bond instead of pairing again.

## GATT proxy (MITM)

```bash
infishark ble mitm                                  # scan and pick a peripheral
infishark ble mitm 1 --pcap                         # writes ble-mitm-<unix>.pcap
infishark ble mitm 1 --pcap lab.pcap
infishark ble mitm AA:BB:CC:DD:EE:FF --no-spoof --name "Clone"
infishark ble mitm AA:BB:CC:DD:EE:FF --intercept --intercept-timeout-ms 40
```

The Nano connects to the target peripheral, advertises a cloned GATT service to a central, and relays ATT traffic between both links.

- **Identity cloning**: spoofs the target peripheral's GAP name and MAC address by default. Override with `--name` or `--mac`, or pass `--no-spoof` to keep the Nano's own MAC.
- **Pairing**: bonding with LE Secure Connections is enabled by default. Use `--no-pair` to skip pairing, or `--io-cap` and `--passkey` to control target pairing.
- **Capture**: `--pcap [FILE]` writes ATT traffic to a Bluetooth HCI PCAP for Wireshark (omitting `FILE` writes `ble-mitm-<unix>.pcap`). Captured HID sessions can be decoded, viewed, or replayed with `infishark ble hid replay`.
- **Intercept**: `--intercept` holds each ATT PDU until an SDK callback responds or `--intercept-timeout-ms` (default 40 ms) auto-allows it. See the `ble_mitm_intercept` example in [Rust library](./library.md) for dropping or replacing packets programmatically.

Stop with Ctrl-C.

## Advertise and GATT server

```bash
# Custom advertising payloads
infishark ble adv --name "LabBeacon" --service-uuid 1234 --connectable
infishark ble adv --ibeacon 11223344556677889900AABBCCDDEEFF:1:2
infishark ble adv --eddystone-url https://example.com --phy coded
infishark ble adv --mfg 4c0010050118 --random-mac --duration-ms 10000

# Connectable GATT server (custom service UUIDs; reserved 0x18xx SIG UUIDs are rejected)
infishark ble serve --name "LabGatt" --char 1234/5678:rwn=0102
infishark ble set --char 5678 --value deadbeef --notify
cat values.hex | infishark ble stream --char 5678 --interval-ms 100
infishark ble stop
```

`ble adv` also supports `--raw <hex>`, `--scan-resp <hex>`, `--tx <dBm>`, `--interval-ms`, `--mac`, and `--appearance`. On `ble serve`, characteristic properties use `r` (read), `w` (write), `n` (notify), `i` (indicate), and `e` (encrypted); Ctrl-C detaches the NDJSON stream while the Nano keeps serving until you run `ble stop`.

## HID

```bash
# Start a preset or raw report-map HID peripheral
infishark ble hid start --preset keyboard --name "LabKey"
infishark ble hid start --report-map <hex> --report 1:input:8 --watch
infishark ble hid type "hello\n" --delay-ms 8
infishark ble hid send --id 1 --hex 0100000000 --type input

# Decode, watch, or replay HID reports recorded by `ble mitm --pcap`
infishark ble hid replay capture.pcap --decode
infishark ble hid replay capture.pcap --view --max-gap 2
infishark ble hid replay capture.pcap --speed 2
```

`ble hid start` accepts presets `keyboard`, `mouse`, `gamepad`, `consumer`, and `combo` (keyboard + mouse), plus `--appearance`, `--pnp VID:PID:VER`, `--passkey` (MITM-protected pairing), `--mac` / `--random-mac`, and `--watch` (stream connect, subscribe, and output report events as NDJSON).

`ble hid replay` defaults to the ATT handle with the most notifications (override with `--handle` and `--id`) and starts a keyboard preset automatically unless you pass `--no-start`.

### Bridge (Linux)

Grab host input devices (keyboard, mouse, touchpad, gamepad, tablet, system) and drive the paired BLE HID device:

```bash
sudo infishark ble hid bridge                       # interactive device picker
sudo infishark ble hid bridge --all --release ctrl+esc
sudo infishark ble hid bridge --device /dev/input/event3
sudo infishark ble hid bridge --clone               # raw /dev/hidraw clone (input-only)
```

Hold the `--release` hotkey chord (default `ctrl+esc`) to release grabbed devices and exit. Pass `--no-start` to attach to an already-running HID peripheral.

## Stack lifecycle

```bash
infishark ble keepalive on    # keep NimBLE up across a multi-step workflow
infishark ble keepalive off
infishark ble reset           # force clean stack re-init
```

Use keepalive when chaining scan, connect, and write without re-initializing the controller between steps.

## Related commands

For hardware CTF workflows, see [CTF (CLI)](./ctf.md).

:::warning[Authorized testing only]
Proxy, bond, and HID commands are for devices you own or have permission to test.
:::
