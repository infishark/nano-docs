---
title: Getting Started
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

The first-time setup for current BLEShark Nano firmware runs entirely on the device. Charge the Nano first and keep the side power switch set to **ON** while charging.

### Setting up a single Nano

<ul className="step-list">
  <li>Turn on the Nano with the side power switch.</li>
  <li>Press any button to begin.</li>
  <li>The Nano scans for nearby 2.4 GHz Wi-Fi networks and lists them on screen.</li>
  <li>Select your network and enter its password with the on-screen keyboard.</li>
  <li>When it asks "Setting up multiple devices?", pick No.</li>
  <li>The Nano downloads and installs the latest firmware automatically, then reboots into the main menu.</li>
</ul>

:::info[Wi-Fi channels]
Channels 13 and 14 are restricted in some regions, so the Nano may not see or connect to networks using them. Channels 1 through 12 work in supported regions.
:::

### Setting up multiple Nanos

Pick Yes on the multi-device prompt if you have more than one Nano:

<ul className="step-list">
  <li>Power on the other Nanos and leave each one on its setup screen.</li>
  <li>The first Nano discovers them over Bluetooth and pairs with them automatically.</li>
  <li>It sends the Wi-Fi name and password and the mesh pairing details to every device, so they join the same Shiver mesh on first boot.</li>
  <li>All devices then update their firmware together.</li>
</ul>

### Older setup firmware

Some shipped Nanos use the older captive portal setup flow. If pressing a button after boot starts a Wi-Fi access point instead of showing a network picker on screen, you can finish setup through that portal, or re-flash the latest setup firmware with `infishark flash setup` ([Updating](/docs/basics/updating)) or [flasher.infishark.com](https://flasher.infishark.com) and start again.

#### Captive portal setup (older firmware)

<ul className="step-list">
  <li>Turn on the Nano with the side power switch and press any button.</li>
  <li>Connect to the Wi-Fi network shown on the screen.</li>
  <li>Open the captive portal page when it appears. If it does not appear, browse to <a href="https://nano.place">nano.place</a>.</li>
  <li>Enter the login credentials shown on the Nano screen and sign in.</li>
  <li>Select <strong>Scan Networks</strong>, choose your Wi-Fi network, enter its password, and select <strong>Connect</strong>.</li>
</ul>

:::info[Captive portal troubleshooting]
<Tabs>
  <TabItem value="samsung" label="Samsung">

  If you see a warning that the network has no internet access, choose **Connect only this time** or **Always connect**. If the page still does not open, type [nano.place](https://nano.place) into your browser address bar.

  </TabItem>

  <TabItem value="vpn" label="VPN">

  Turn off any active VPN while connecting to the Nano's setup network. You can turn it back on after setup finishes.

  </TabItem>
</Tabs>
:::

For more help, email support@infishark.com.
