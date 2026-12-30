---
title: Install
sidebar_position: 2
---

# Install

## Prerequisites

- A BLEShark Nano with firmware supporting the USB control plane.
- A free USB port and a data-capable cable.
- On Linux, membership in the `dialout` or `uucp` group for serial access.
- For Wi-Fi adapter and BLE HID bridge: Linux and root.

You do not need a Rust toolchain for the prebuilt CLI install.

## Install the CLI

The installer downloads a prebuilt `infishark` binary for your platform, or falls back to building from source if no binary is available.

### Linux and macOS

```sh
curl -fsSL https://cdn.infishark.com/install.sh | sh
```

### Windows (PowerShell)

```powershell
irm https://cdn.infishark.com/install.ps1 | iex
```

The binary installs to:

| Platform | Location |
| --- | --- |
| Linux / macOS | `~/.local/bin` |
| Windows | `%USERPROFILE%\.infishark\bin` |

Add that directory to your `PATH` if the installer did not already. Linux source builds may need `libudev` development packages and `pkg-config`.

## Check the install

```sh
infishark ports
infishark ports --all
infishark ports --json
```

If no device appears, try another data cable or USB port, and verify the OS exposes a serial CDC device. You can also enter the interactive shell with `infishark` and run `ports` and `select`.

If the CLI reports `Espressif port(s) present but not responding`, plug the Nano in while holding the left button so it starts boot mode with the screen off, then run `infishark flash setup`. Setup firmware includes working OTA updates. See [Updating](/docs/basics/updating) for the full USB flash procedure.

## Update firmware over USB

When on-device OTA is broken or the Nano is below firmware 1.2.0, flash from the same machine after the CLI is installed:

```sh
infishark flash latest
```

Plug the Nano in over USB-C, close other apps that might hold the port, and leave the cable connected until the flash finishes. The Nano should reboot onto the new firmware. Confirm with `infishark device info`.

## Force a port

```sh
infishark --port /dev/ttyACM0 device info
# Windows:
infishark --port COM5 device info
```

## Use the Rust crate

The CLI is built on the `infishark` library crate. Add it from Git:

```sh
cargo add infishark --git https://git.infishark.com/infishark/infishark
```

Minimal example:

```rust
use infishark::{BleScanOpts, Device};

fn main() -> infishark::Result<()> {
    let mut dev = Device::open(None, 12_000)?; // None auto-detects the port
    for d in dev.ble_scan(&BleScanOpts::default())? {
        println!("{}  {} dBm", d.address, d.rssi);
    }
    Ok(())
}
```

Runnable examples live under `core/examples/` (`ble_scan`, `wifi_scan`, `device_info`).

## Build from source

```sh
git clone https://git.infishark.com/infishark/infishark
cd infishark
cargo build -p infishark-cli --release
# binary: target/release/infishark
```

Requires Rust 1.85 or newer via [rustup](https://rustup.rs/). On Linux you also need `libudev` development packages and `pkg-config`.

## License

The host SDK and CLI are GPL-3.0-only. The BLEShark Nano firmware is closed-source. See the repository README for commercial licensing contact at `support@infishark.com`.

Next: [Quick start](./quickstart.md).
