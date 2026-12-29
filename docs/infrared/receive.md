---
title: Learn (Receive)
sidebar_position: 3
---

The Learn app records infrared signals from remotes and stores them in the Nano's remote slots. Open it from **Infrared -> Learn** (labeled Receive in older text). Saved commands are used by [Remote](/docs/infrared/remote), [Transmit](/docs/infrared/transmit), and [Rooms](/docs/infrared/rooms).

### Recording a remote

1. Open **Infrared -> Learn**.
2. Pick a remote slot. The probe area is on the top-left corner of the device.
3. Point the remote at the Nano and press the button you want to record when prompted.
4. Repeat for each button you need.

The on-screen options let you retry with **[L]**, transmit the captured code with **[S]**, or save it with **[R]**.

You can upload `.ir` remote files to any of the five remote slots (up to 12 KB and 32 buttons each) through [Config -> Transfer](/docs/settings).

### Wirelessly sharing IR captures

When Shiver mesh is running, background IR capture can decode legacy remote protocols, broadcast the code to paired Nanos, and show an **IR captured** notification. See [Shiver -> Execute](/docs/shiver/execute) for mesh IR receive and transmit commands.

Capture works best with the remote within about 20 cm, away from direct sunlight or bright lamps. Bluetooth and Wi-Fi remote controls do not send infrared signals and cannot be learned.
