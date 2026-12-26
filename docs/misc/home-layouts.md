---
title: Home screen and profiles
---

The Home screen opens first after boot. It can show the main menu as a card carousel, three direct-action keys, a three-pin short list, or the full section list.

### Layouts

Set the layout under **Config -> Settings -> Menus -> Layout**:

- **Carousel**: browse the eight main sections as cards. Press [S] to open one.
- **Three keys**: [L], [S], and [R] launch the three pinned shortcuts directly. Hold [S] to open the main menu.
- **Short list**: scroll a vertical list of the three pinned shortcuts plus **Menu**.
- **Full list**: scroll the full list of main sections without pins.

### Profiles and pins

Three profiles are available: **Home**, **Work**, and **Travel**. Each profile stores its own three pins. Change the active profile under **Config -> Settings -> Menus -> Profile** or from the quick settings overlay.

When **Three keys** or **Short list** is active, choose what each pin launches under **Config -> Settings -> Menus -> Left**, **Select**, and **Right**. The picker offers up to 60 shortcuts across eleven categories: Time, Apps, Keypads, Files, IR remotes, Rooms, Games, Device, Wi-Fi pentest, BLE pentest, and Payloads.

A few pin types need files or keys configured first:

- **Keys 1 to 3** need a saved keyset under **Config -> Settings -> Menus -> Keys & files**.
- **Text 1 to 3** need a `.txt` file selected from storage.
- **IR 1 to 5** and **Room 1 to 3** display the saved remote or room name, or a setup message when empty.

Layouts, profiles, and pins can also be edited in the Transfer portal.

### Quick settings

Hold **[L]** and **[S]** on the Home screen to open the Quick overlay. It provides one-tap access to:

- **Light**: screen brightness
- **Profile**: active Home profile
- **Timer** or **Pause** or **Resume** or **Dismiss**: active timer control
- **Menus**: jumps to the Menus settings page
- **Unread**: opens Shiver Chat when messages are waiting
- **Battery**: battery details
- **ETA**: estimated time until full or empty
- **Pocket lock**: locks the buttons
- **Home**: closes the overlay

### Pocket lock

Select **Pocket lock** from the Quick overlay to lock the buttons. While locked, presses are ignored. To unlock, hold **[L]**, **[S]**, and **[R]** together for 1250 ms. An on-screen progress bar fills while you hold.

### Boot behavior and mesh prompts

**Config -> Settings -> System -> Boot App** sets which screen opens at power-on from 15 options. Hold **[S]** while turning the device on to skip the saved choice and open the Main Menu.

When Shiver mesh is active, opening an app that needs a dedicated Bluetooth connection prompts **Pause Mesh to run this?** before continuing.
