---
title: Mouse
sidebar_position: 6
---

The Mouse app controls a computer pointer over Bluetooth Low Energy HID. Open it from **Apps -> Mouse**. It advertises as **Nano Mouse**.

### Connecting

Open the app, pair **Nano Mouse** on the target computer, and wait for the status line to show the link is ready.

### Modes

Press [S] to cycle through four modes:

| Mode | [L] | [R] |
| --- | --- | --- |
| Move X | Move left | Move right |
| Move Y | Move up | Move down |
| Scroll | Scroll up | Scroll down |
| Click | Left click | Right click |

While moving, holding a direction accelerates the pointer over time. Adjust pointer speed from 1 to 10 and turn acceleration on or off under **Config -> Settings -> Bluetooth -> Mouse Speed** and **Mouse Acceleration**.

### Drag and drop

In Click mode, hold [L] or [R] for 600 ms to press and hold that button. The screen switches to a drag view. Use [L] and [R] to move, [S] to switch between X and Y axes, and press [L] and [R] together to drop.

Hold [S] to exit the Mouse app.

### Radio sharing with Shiver

The Mouse app keeps a persistent Bluetooth connection. If Shiver mesh is active, the Nano asks whether to pause the mesh before launching the app. Turn Shiver off if you need the mouse connection to stay stable over long sessions.
