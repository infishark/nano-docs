---
title: Updating
---

Firmware updates fix bugs and add new features. The Nano can update itself over Wi-Fi, or you can flash it from a computer over USB with the InfiShark CLI or the web flasher.

Automatic updates are on by default. Turn them off or switch to beta builds under **Config -> Settings -> System -> Updates**.

### Automatic updates

<ul className="step-list">
  <li>On boot, if a newer release exists, the Nano shows a <strong>New firmware:</strong> tag and asks <strong>Update device?</strong></li>
  <li>Use <strong>[L]</strong> and <strong>[R]</strong> to choose Yes or No.</li>
  <li>Press <strong>[S]</strong> to confirm.</li>
</ul>

During the update, the Nano downloads signed firmware over HTTPS, verifies its checksum, installs it, and reboots. This usually takes one to two minutes.

Use USB flashing when on-device OTA is broken or unavailable. That includes firmware older than 1.2.0 (OTA is broken on 1.1.0 and some earlier builds), a failed on-device update, or a device that will not boot far enough to reach Wi-Fi.

### USB update with the InfiShark CLI

This is the reliable way to update BLEShark Nano firmware from a computer when OTA cannot run. You need the Nano, a USB-C data cable, and a computer on Linux, macOS, or Windows. The flash itself takes about two minutes.

#### 1. Install the InfiShark CLI

Copy the command for your OS, paste it into a terminal (PowerShell on Windows), and run it. You only need to do this once per machine. Full install notes are on [Install](/docs/sdk/install).

Linux and macOS:

```sh
curl -fsSL https://cdn.infishark.com/install.sh | sh
```

Windows:

```powershell
irm https://cdn.infishark.com/install.ps1 | iex
```

#### 2. Plug in the Nano

Connect the Nano over USB-C. Close any other apps that might be holding the serial port.

#### 3. Flash the latest firmware

In the same terminal, run:

```sh
infishark flash latest
```

The CLI downloads the current firmware and writes it to the device. Leave the cable connected until it finishes. Prefer `infishark flash latest` for a normal USB update. It always pulls the current release. Other flash commands are on [Firmware (CLI)](/docs/sdk/flash).

#### 4. Confirm the update

When the flash completes, the Nano should reboot onto the new firmware. You can confirm the version with:

```sh
infishark device info
```

If you were below the recommended 1.2.0 baseline, flash first before using host or SDK features.

#### Port present but not responding

If the CLI reports `Espressif port(s) present but not responding`, the USB port is visible and the running firmware is not answering:

<ul className="step-list">
  <li>Plug the Nano in while holding the left button. This starts boot mode. The screen should stay off.</li>
  <li>Run <code>infishark flash setup</code>.</li>
</ul>

Setup firmware includes working OTA updates. After it is flashed, reconnect the Nano to Wi-Fi if needed and it can pull the latest firmware. If the device boots into setup, follow [Getting Started](/docs/basics/getting-started).

### Web flasher

Use the web flasher at [flasher.infishark.com](https://flasher.infishark.com) to install or recover setup firmware from a browser.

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
