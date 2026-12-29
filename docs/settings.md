---
title: Settings
sidebar_position: 9
---

Device options live under the **Config** menu on the main menu. **Config -> Settings** is the on-device editor, and **Config -> Transfer** runs the file portal over Wi-Fi.

### On-device settings

Open **Config -> Settings** to browse categories and edit rows. Use **Config -> Settings -> Quick** (or hold [L] and [S] on Home) for the quick settings overlay.

Use **[L]** and **[R]** to move between rows, and **[S]** to open or toggle a row. Toggles flip in place. Numbers, selectors, and text fields open an editor where [L] and [R] change the value and [S] saves.

#### Menus

- **Layout**: pick Carousel, Three keys, Short list, or Full list. See [Home screen and profiles](/docs/misc/home-layouts).
- **Left**, **Select**, **Right**: assign the three pins used by Three keys and Short list, or show **Enable pins** when pins are off.
- **Profile**: switch between Home, Work, and Travel.
- **Keys & files**: create up to three saved keypad sets and choose up to three text files for quick access.

#### Display

- **Brightness**: OLED brightness from 5 to 255 in steps of 5.
- **Invert**: flip the display colors.
- **Motion**: animation speed, set to Slow, Normal, or Fast.
- **Screensaver**: enable or disable, set timeout (5 to 300 seconds), pick one of seven styles, enable **Save power**, and set the display sleep timeout (10 to 600 seconds). See [Screensaver](/docs/misc/screensaver).

#### System

- **Emergency**: enable Emergency Mode (hold [L] and [R] to open Flappy Bird). See [Emergency Mode](/docs/misc/emergency-mode).
- **Low Batt**: low-battery warning threshold from 5% to 25%.
- **Boot App**: choose which screen opens at power-on from 15 options. Hold [S] while powering on to force the main menu instead. See [Home screen and profiles](/docs/misc/home-layouts).
- **Updates**: **Auto Update** toggles the boot update check, and **Beta** opts into beta firmware builds.

#### Shiver

- **Mesh**: turn Shiver mesh on or off.
- **Name**: mesh display name up to 8 characters. Leave it blank to use the first four bytes of the eFuse ID.
- **Devices**: view paired Nanos. Pairing is under **Shiver -> Pair**.

#### Transfer

- **SSID**: access point name for the transfer portal, up to 32 characters.
- **Username** and **Password**: portal login credentials, up to 32 characters each.
- **Rand Pass**: generate a random portal password each session.

#### WiFi

- **WiFi Nets**: manage saved networks. The Nano cycles this list on boot and during updates; use **Wi-Fi -> Connect** when you want to force one specific saved network for testing.
- **Captive Portal SSID**: access point name for the Captive Portal app, up to 32 characters.
- **Detailed Capture**: include extra client fingerprint data in portal submissions.
- **Auto Crack**: test the built-in password list automatically after a handshake or PMKID capture.
- **Spam AP Count**: number of fake networks broadcast during AP Spam, from 10 to 500.
- **Deauth Packet Delay**: delay between deauth frames, from 0 to 50 ms.
- **Evil Portal SSID**: access point name for the Evil Portal app, up to 32 characters.

#### Bluetooth

- **Mouse Speed**: pointer speed from 1 to 10.
- **Mouse Acceleration**: turn pointer acceleration on or off.
- **Bad-BT Key Delay**: delay between keystrokes, from 1 to 100 ms.
- **Bad-BT Advertising Name**: Bluetooth name advertised by Bad-BT, up to 20 characters.
- **Bad-BT Keyboard**: keyboard layout, set to QWERTY, AZERTY, QWERTZ, or Dvorak.
- **Keypad**: edit the ten Mini Keypad gesture slots. See [Mini Keypad](/docs/apps/mini-keypad).

#### IR

- **Remotes**: rename or delete saved IR remotes.

At the bottom of the category list, **Reset All** restores every setting to factory defaults.

### Transfer portal

Open **Config -> Transfer** to start the file portal. The Nano creates a Wi-Fi access point and serves a web page at [nano.place](https://nano.place) or the gateway IP shown on screen. The screen displays the network name and login credentials.

<ul className="step-list">
  <li>Open <strong>Config -> Transfer</strong> on the Nano.</li>
  <li>Join the Wi-Fi network shown on screen using the displayed credentials.</li>
  <li>The portal should open automatically. If it does not, open <a href="https://nano.place">nano.place</a> in your browser.</li>
  <li>Upload or download files from the portal, or edit keypad, timer, alert, reply, room, and shortcut settings.</li>
</ul>

#### Uploads

- **DuckyScript** files for Bad-BT.
- **Text files** (up to 25 KB) for TxtViewer and saved text shortcuts.
- **Captive portal HTML** for Captive Portal and Evil Portal, plus portal JSON for Karma.
- **Wi-Fi name lists** (CSV) for AP Spam.
- **`.ir` remote files** (up to 12 KB and 32 buttons per remote) for the five remote slots.
- **Custom boot splash image**: a 64x48 1-bit monochrome bitmap.

#### Downloads and backup

- **Handshake PCAP**: ZIP archive of every Wi-Fi handshake saved on the device.
- **Settings JSON**: current settings file for backup or restore onto another Nano.
- **Portal JSON**: captured submissions from captive portals.
- **Portal HTML**: the active custom portal page for editing and re-upload.
- **Wi-Fi names list**: the uploaded AP Spam CSV.
- **Full backup**: complete JSON export of settings, profile, pins, and configuration files.

:::tip[Move files between Nanos without a computer]
With a Shiver mesh active, use [Sync](/docs/shiver/sync) to copy handshakes, settings, portal captures, and individual files directly between paired Nanos.
:::
