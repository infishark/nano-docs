---
title: Screensaver
---

The screensaver starts after the device has been idle for a set time. It reduces OLED burn-in and gives a quick visual status while the Nano sits on a desk.

### Styles

Seven styles are available:

1. **DVD**: bouncing logo.
2. **Cube**: rotating wireframe cube.
3. **Matrix**: falling characters.
4. **Life**: Conway's Game of Life.
5. **Pipes**: twisting pipes.
6. **Screen Off**: blank display for OLED protection and power saving.
7. **Clock**: time display using the clock synced from [Time tools](/docs/apps/time-tools).

### Configuration

Open **Config -> Settings -> Display -> Screensaver**:

<ul className="step-list">
  <li>Toggle <strong>Enabled</strong> on or off.</li>
  <li>Set <strong>Timeout</strong> from 5 to 300 seconds.</li>
  <li>Pick <strong>Style</strong> from 1 to 7 in the order above.</li>
  <li>Enable <strong>Save power</strong> and set <strong>Off after</strong> from 10 to 600 seconds to turn the display off after longer idle periods.</li>
</ul>

Active tasks that should not be interrupted, such as an active mesh command, portal, or capture, keep the screen awake and delay the screensaver until they finish.
