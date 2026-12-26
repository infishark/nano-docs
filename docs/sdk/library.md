---
title: Rust library
sidebar_position: 11
---

# Rust library

The CLI is a thin layer over the `infishark` crate (`core/` in the [infishark repository](https://git.infishark.com/infishark/infishark)).

## Add the dependency

```sh
cargo add infishark --git https://git.infishark.com/infishark/infishark
```

## Minimal example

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

## Examples in the repo

From a clone of the repository:

```sh
cargo run -p infishark --example ble_scan
cargo run -p infishark --example wifi_scan
cargo run -p infishark --example device_info
cargo run -p infishark --example ble_mitm_intercept -- AA:BB:CC:DD:EE:FF
cargo run -p infishark --example wifi_mitm -- --ssid Lab --upstream-ssid Cafe
```

Examples live under `core/examples/`.

## MITM intercept callbacks

Both MITM tools support programmatic packet decisions from Rust when you need more than the CLI's automatic pass-through:

- **BLE GATT proxy (`ble_mitm_intercept`)**: starts with `dev.ble_mitm_start(...)` with `intercept: true` and `intercept_timeout_ms`, reads `EVT_BLE_MITM` events from `dev.next_event()`, and replies with `dev.ble_mitm_action(id, MitmAction::Allow | Drop | Replace(bytes))`.
- **Wi-Fi router MITM (`wifi_mitm`)**: configures `WifiMitmOpts` with `WifiUpstream` (`Saved`, `Explicit`, or `None` for island mode) and `intercept_dns = true`, starts with `dev.wifi_mitm_start(...)`, listens for held DNS events on `EVT_WIFI_MITM`, and calls `dev.wifi_mitm_action(id, WifiMitmAction::Allow | Drop | ReplaceA(ipv4))`.

## When to use the library

- Embed Nano control inside a Rust tool.
- Build custom workflows with retries, MITM intercept logic, multi-device coordination, or reporting without shelling out.
- Wrap the same wire protocol for other language bindings.

## API docs

```sh
cd infishark
cargo doc -p infishark --no-deps --open
```

Product guides on this site cover workflows. Flag-level CLI detail remains `infishark <command> --help`.

## License

GPL-3.0-only for the host SDK. Firmware remains closed-source. See the repository README for commercial licensing contact.
