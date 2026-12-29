---
title: Execute
sidebar_position: 5
---

Execute lets one Nano tell other paired Nanos to run a command. Open it from **Shiver -> Execute**.

### The flow

Execute walks through a picker followed by a dispatch screen:

<ul className="step-list">
  <li>Pick a category: <strong>WiFi</strong>, <strong>BLE</strong>, <strong>IR</strong>, or <strong>Manage</strong>.</li>
  <li>Pick a command in that category.</li>
  <li>Pick targets: <strong>All Devices</strong> (every online paired Nano), individual Nanos, or a multi-select subset.</li>
  <li>The dispatch screen sends the command, waits a short grace period, then runs the command locally too.</li>
</ul>

You can go back and change selections before dispatch finishes.

### Command categories

- **WiFi**: Captive Portal, Scan Networks, Deauth (where legal), Handshake, and AP Spam (Rickroll, Random, Funny, or Targeted).
- **BLE**: Scan.
- **IR**: TV-B-Gone, Custom IR TX, and IR RX.
- **Manage**: Update, Diagnostic, Stop All, and Restart.

### Target selection

When a command needs targets, you can choose **All Devices**, select individual online Nanos by mesh name, or use multi-select. **Diagnostic** opens the mesh diagnostics view directly on the local Nano instead of dispatching.

### Dispatch screen

Once confirmed, the Nano shows a dispatch view while it sends the command. After the grace period, this Nano joins in and runs the same action locally. Press **[S]** during Captive Portal or AP Spam dispatch to stop the targets.

:::warning[Authorized testing only]
Execute can trigger pentesting features across multiple devices at once. Use it only on networks and devices you own or have explicit permission to test.
:::
