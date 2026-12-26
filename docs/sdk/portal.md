---
title: Captive portal (CLI)
sidebar_position: 6
---

# Captive portal (CLI)

Run a SoftAP and captive DNS portal from the host, optionally streaming multi-file HTML from your computer.

```bash
infishark wifi portal [options]
```

## Host-streamed pages

```bash
infishark wifi portal --dir ./pages --ssid LabPortal --random-mac
```

- `--dir` must contain `index.html` for `/`.
- Other paths map to files under that directory; path traversal is rejected.
- The multi-page site streams over USB on request instead of filling SPIFFS.
- The CLI prints request metadata: method, path, User-Agent, headers, client IP, station RSSI, and similar fields.

Press Ctrl-C to stop the portal.

## SoftAP options

| Flag | Purpose |
| --- | --- |
| `--ssid` | SoftAP name |
| `--pass` | WPA2-PSK password (omit or leave empty for open) |
| `--channel` | Wi-Fi channel, 1 to 13 |
| `--hidden` | Hide SSID in beacons |
| `--max-clients` | Maximum concurrent stations |
| `--mac` / `--random-mac` | Set or randomize the SoftAP BSSID |
| `--ip` / `--netmask` | SoftAP and captive gateway addressing |
| `--beacon-ms` | Beacon interval |
| `--detailed-capture` | Add extra fingerprint fields to credential JSON |
| `--host-timeout-ms` | How long the device waits for a host body |

Without `--dir`, the device serves its stored on-device portal HTML or the embedded sample page with the same SoftAP options.

## Related docs

Handheld captive and evil portal pages are covered under [Pentesting -> Captive Portal](/docs/pentesting/captive-portal) and [Evil Portal](/docs/pentesting/evil-portal). The HTML submission format is in the [developer guide](/docs/developers/captive-portal).

- Phone-facing SoftAP uses the standard 2.4 GHz PHY.
- Credential forms post to on-device handlers; stored loot can be pulled with `infishark files`.
- Authorized lab use only.
