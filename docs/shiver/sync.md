---
title: Sync
sidebar_position: 6
---

Sync copies files and data between paired Nanos without a computer. Open it from **Shiver -> Sync**. The wizard walks through **From**, **To**, **What**, and **Review**.

### Wizard steps

#### From

- **This device**: this Nano is the source.
- **Other devices**: pick one or more paired Nanos by mesh name.

#### To

- **This device**: bring data here.
- **Other devices**: send data to one or more peers.

Choices that would send data from a device to itself are hidden.

#### What

- **Handshake files**: captured Wi-Fi handshakes.
- **Local file**: pick a single file from storage (available only when the source is This device).
- **Settings**: choose categories such as Display, Mesh, Wi-Fi, Bluetooth, IR, and System.
- **Portal creds**: submitted JSON from captive portals.

#### Review

The review screen summarizes the plan on three lines (for example, `From: me`, `To: all`, `What: hs`). Press **Start** to begin or **Back** to change selections.

### During transfer

The progress screen shows three phases: discovering targets, computing differences, and transferring files. When incoming files arrive on this device, Sync asks **Pull N files?** before writing so you can cancel if the count looks wrong.

When finished, the summary reports how many items were new, upgraded, or failed, plus total duration.

### Receiver mode

When another Nano sends data to this device, Sync opens automatically in receiver mode so the holder knows not to press buttons. Press **[S]** once the session ends to exit.

:::note[Supported combinations]
Some From/To/What combinations do not make sense, such as pulling a single named file from multiple source devices at once. Pick one source for file-level sync, or use category syncs (handshakes, settings, portal submissions) to combine data from several devices.
:::
