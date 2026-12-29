---
title: Overview
sidebar_position: 1
---

Shiver is the BLEShark Nano's multi-device mesh. When paired together, up to 16 Nanos form a wireless mesh to share state, run commands in parallel, and sync files without a phone or computer in the middle.

Every standalone Nano feature continues to work on its own. Turning Shiver on adds the features that span paired devices.

### What you can do with Shiver

<ul className="step-list">
  <li><strong>Execute</strong>: run Wi-Fi, BLE, IR, or management commands across every paired device at once or a chosen subset.</li>
  <li><strong>Dashboard</strong>: see which paired Nanos are online, who hears whom directly, and how long the mesh has been up.</li>
  <li><strong>Sync</strong>: copy handshakes, settings, portal submissions, or individual files between paired Nanos.</li>
  <li><strong>Chat</strong>: send short text messages between Nanos on the mesh.</li>
  <li><strong>Pair</strong>: discover and add new Nanos to the group.</li>
  <li><strong>About</strong>: view mesh identity, radio channel, role, and sync state.</li>
</ul>

The **Shiver** entry on the main menu is always available, even with a single Nano.

### Turning Shiver on

<ul className="step-list">
  <li>Open <strong>Config -> Settings -> Shiver</strong>.</li>
  <li>Toggle <strong>Mesh</strong> on.</li>
  <li>Optionally set a mesh <strong>Name</strong> of up to 8 characters. Other Nanos show this name in the Dashboard and pickers. Leave it blank to use the first four bytes of the eFuse ID.</li>
</ul>

:::note[BLE and Shiver share the radio]
Features that need a persistent Bluetooth connection cannot share the radio with the mesh. When Shiver is active, opening Bad-BT, Mini Keypad, Mouse, Scroller, TV Remote, Presenter, Rooms with TV keys, or GATT-based BLE tools prompts **Pause Mesh to run this?** before continuing.

BLESpam is short-burst advertising and shares the radio cleanly with the mesh.
:::

### Before pairing

Make sure every Nano you want on the mesh:

<ul className="step-list">
  <li>Is powered on and running current firmware (see <a href="/docs/basics/updating">Updating</a>).</li>
  <li>Has Shiver mesh enabled under <strong>Config -> Settings -> Shiver</strong>.</li>
</ul>

Then follow [Pairing](/docs/shiver/pairing) to link devices and [Dashboard](/docs/shiver/dashboard) to check the mesh.
