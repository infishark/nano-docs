---
title: Dashboard
sidebar_position: 3
---

The Dashboard shows which paired Nanos this device hears directly, which ones are online anywhere on the mesh, and the connection state. Open it from **Shiver -> Dashboard** and flip pages with **[L]** and **[R]**.

### Dashboard pages

#### Overview

- **Connection state**: Connected, Probing, or Offline.
- **Neighbors**: how many Nanos this device hears directly (one hop).
- **Online**: how many paired Nanos are currently reachable.
- **Uptime**: time since the mesh came up.

#### Neighbors

A list of Nanos this device hears directly. "No neighbors" usually means paired devices are out of range or powered off.

#### Online

A scrolling list of every reachable paired Nano, including devices more than one hop away. "No nodes online" appears when nobody is reachable.

### About screen

Open **Shiver -> About** for static identity and radio details across two pages:

#### Device

- **Name**: mesh name, or the eFuse fallback when unset.
- **eFu**: short eFuse ID fingerprint.
- **MAC**: last four bytes of the Wi-Fi MAC address.

#### Mesh

- **Channel**: mesh Wi-Fi channel.
- **Role**: Leader (keeper of the shared clock) or Follower.
- **Sync**: Offline, Bootstrap, Holdover, or Synced.
- **Paired**: total number of paired Nanos known to this device.
