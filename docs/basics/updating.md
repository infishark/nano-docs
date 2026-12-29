---
title: Updating
---

Firmware updates fix bugs and add new features. The Nano checks for updates on boot when automatic updates are enabled and a saved Wi-Fi network is reachable.

Automatic updates are on by default. Turn them off or switch to beta builds under **Config -> Settings -> System -> Updates**.

### Automatic updates

<ul className="step-list">
  <li>On boot, if a newer release exists, the Nano shows a "Do you want to update?" prompt.</li>
  <li>Use <strong>[L]</strong> and <strong>[R]</strong> to choose Yes or No.</li>
  <li>Press <strong>[S]</strong> to confirm.</li>
</ul>

During the update, the Nano downloads signed firmware over HTTPS, verifies its checksum, installs it, and reboots. This usually takes one to two minutes.

### Web flasher

Use the web flasher at [flasher.infishark.com](https://flasher.infishark.com) to install or recover setup firmware. Regular firmware releases arrive through over-the-air updates once the device is online.

<ul className="step-list">
  <li>Open <a href="https://flasher.infishark.com">flasher.infishark.com</a> in desktop Chrome or Edge.</li>
  <li>Plug the Nano into your computer with a USB-C cable and set the side switch to <strong>ON</strong>.</li>
  <li>Select <strong>Connect</strong> and pick the Nano's serial port.</li>
  <li>Follow the page prompts to install setup firmware.</li>
</ul>

After a manual flash, the Nano boots into setup mode. Follow [Getting Started](/docs/basics/getting-started) to reconnect it to Wi-Fi and resume automatic updates.

:::note[Browser support]
The web flasher uses the Web Serial API, which is available in desktop Chrome and Edge. It does not work in Safari, Firefox, or mobile browsers.
:::
