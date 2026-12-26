---
title: Files (CLI)
sidebar_position: 8
---

# Files (CLI)

Move files between the host and the Nano's SPIFFS store.

```bash
infishark files ls
infishark files pull <name-or-#> [--out path]
infishark files push <local-path> --dest <path-or-alias>
infishark files rm <name-or-#>
```

Typical files include handshake PCAPs, portal HTML and JSON, DuckyScript files, IR remotes, and scan exports.

The firmware enforces a file registry, so not every path is writable or deletable. Run `files ls` to see what the firmware exposes.

```bash
infishark files pull 1 --out ./capture.pcap
infishark files pull 1 | xxd | head          # omit --out to write raw bytes to stdout
infishark files push ./captivePortal.html --dest portal_html
infishark files push ./script.txt --dest ducky
infishark files push ./tv.ir --dest remote1
```

Destination names and aliases (such as `remote1`, `ducky`, or `portal_html`) depend on firmware. Pull a file first or check `files ls` output when unsure.
