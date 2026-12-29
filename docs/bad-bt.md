---
title: Bad-BT
sidebar_position: 6
---

Bad-BT emulates a Bluetooth keyboard and runs DuckyScript payloads on a paired host. Open it from **Bad-BT** on the main menu.

### Running a script

<ul className="step-list">
  <li>Open <strong>Bad-BT</strong> on the main menu.</li>
  <li>Pick a script category: <strong>Custom</strong>, <strong>General</strong>, <strong>Prank</strong>, <strong>Android</strong>, or <strong>Dangerous</strong>.</li>
  <li>Select a script, then pair the Nano with the target device.</li>
  <li>Press <strong>[S]</strong> to run the payload.</li>
</ul>

If you previously paired the Nano as the Scroller or Mouse app, unpair it first. Those apps advertise as a mouse rather than a keyboard, and the host will not accept keyboard input until it is re-paired.

### Uploading scripts

<ul className="step-list">
  <li>Save your script as a <code>.txt</code> file containing DuckyScript commands.</li>
  <li>Open <strong>Config -> Transfer</strong> on the Nano.</li>
  <li>Connect to the portal Wi-Fi network and sign in with the credentials shown on screen.</li>
  <li>Upload the file under <strong>BadUSB Script</strong>.</li>
  <li>Run it from <strong>Bad-BT -> Custom</strong>.</li>
</ul>

### Editing on the device

Bad-BT includes an on-device editor under **Bad-BT -> Edit**. It shows every line of the current script along with **+ Add Line**, **Save**, and **Back**.

Selecting a line opens a menu with **Edit**, **Insert After**, **Delete**, and **Back**. **+ Add Line** appends an empty line at the end. When you have unsaved changes, the save label shows an asterisk (`Save *`).

Scripts edited on the device can hold up to 1024 lines of up to 64 characters each. The editor and the Transfer portal work on the same script file.

:::danger[Authorized use only]
Bad-BT is intended for education, testing, and authorized security work. Do not run payloads on devices without permission.
:::
