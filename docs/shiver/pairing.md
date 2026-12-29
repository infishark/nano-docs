---
title: Pairing
sidebar_position: 2
---

Pairing links two or more Nanos into a mesh. Pair once and devices stay linked across reboots.

### Before you start

Pairing runs over Bluetooth, then devices switch to the mesh automatically after pairing. A Nano only makes itself discoverable while on the Pair screen, so have every device nearby and ready to open **Shiver -> Pair**.

Optionally set a mesh name under **Config -> Settings -> Shiver -> Name** so other Nanos show a label instead of the eFuse ID.

### How pairing works

Every Nano joining the session must be on the Pair screen at the same time. One device acts as the **initiator**, and the rest are **peripherals** that accept. One initiator can pair with up to 15 peripherals in a round.

<ul className="step-list">
  <li>On every Nano, open <strong>Shiver -> Pair</strong> and press <strong>[S]</strong>. The screen shows "Click [S] to scan" until you do.</li>
  <li>Pick one Nano as the initiator and let its scan run.</li>
  <li>Each peripheral the initiator finds shows "Pair with [eFuse]". Press <strong>Yes</strong> on each peripheral.</li>
  <li>When the scan finishes, the initiator shows how many new Nanos were found.</li>
  <li>Press <strong>[S]</strong> on the initiator to finalize. Every device shows "Paired!", "Enabling mesh", and "Rebooting...".</li>
</ul>

:::info[Setup firmware auto-accepts]
A peripheral still running setup firmware accepts automatically instead of showing a confirmation popup. The popup appears on Nanos that have completed normal setup.
:::

If the scan finds nothing, confirm every other Nano is powered on, sitting on **Shiver -> Pair**, and has started scanning, then retry.

Only the initiator needs to finalize the round. Every other Nano joins the same mesh automatically.
