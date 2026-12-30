---
title: Features Overview
---

The BLEShark Nano is a 2.4 GHz Wi-Fi and Bluetooth Low Energy multitool with an OLED display, three buttons, and infrared send/receive hardware. It stores files in 4 MB of SPIFFS flash and updates over the air when connected to Wi-Fi.

## Pentesting

- **BLESpam**: spoof Bluetooth advertisements for Android, Samsung, iOS, Windows, generic devices, or all at once ([guide](/docs/pentesting/blespam))
- **Wi-Fi AP Spam**: broadcast fake Wi-Fi networks using Rickroll lyrics, random names, funny names, custom CSV lists, or one target SSID ([guide](/docs/pentesting/wi-fi-ap-spam))
- **Deauth**: send deauthentication frames for testing (disabled in EU builds) ([guide](/docs/pentesting/deauth-attacks))
- **Deauth Checker**: listen on 2.4 GHz channels for active deauthentication attacks ([guide](/docs/pentesting/deauth-checker))
- **Captive Portal**: host a custom landing page on the Nano's access point ([guide](/docs/pentesting/captive-portal))
- **Evil Portal**: run a demo login portal on a local access point ([guide](/docs/pentesting/evil-portal))
- **Bad-BT**: emulate a Bluetooth keyboard and run DuckyScript payloads with an on-device editor ([guide](/docs/bad-bt))
- **Handshake Capture**: record WPA handshakes or PMKIDs from one AP, every AP sharing an SSID, or an auto-rotating sweep ([guide](/docs/pentesting/handshake-capture))
- **Crack PSK**: test a small built-in password list against a saved capture ([guide](/docs/pentesting/crack-psk))
- **Wi-Fi Router**: share an upstream 2.4 GHz network through the Nano's access point and manage clients ([guide](/docs/pentesting/router))
- **Wi-Fi Adapter**: bridge the computer to a saved network over USB with SLIP ([guide](/docs/pentesting/wi-fi-adapter))
- **Detect**: identify known BLE and Wi-Fi devices such as Flock, Raven, Remote ID, skimmers, Flipper, and Find My tags ([guide](/docs/pentesting/detect))
- **Wi-Fi Monitor**: passively sniff channels 1 through 11 for APs, clients, probes, deauth, and EAPOL frames ([guide](/docs/pentesting/wifi-monitor))
- **Karma**: capture probe request SSIDs and launch a spoofing captive portal in one step ([guide](/docs/pentesting/karma))
- **Wi-Fi Scan**: survey nearby 2.4 GHz access points with congestion and signal charts ([guide](/docs/pentesting/wifi-scan))
- **BLE Scan**: discover BLE devices with manufacturer lookup, services, and payload detail ([guide](/docs/pentesting/ble-scan))
- **GATT Audit**: connect to a BLE device and probe its GATT characteristics for open or locked access ([guide](/docs/pentesting/gatt-audit))
- **Pair Test**: run five sequential GATT pairing attempts against a target BLE device ([guide](/docs/pentesting/pair-test))
- **Airhorn**: trigger sound alerts on separated Apple Find My tags ([guide](/docs/pentesting/airhorn))
- **Finder**: track BLE or Wi-Fi signal strength over time to locate a device ([guide](/docs/pentesting/finder))

:::info[Run commands across a Shiver mesh]
Most Wi-Fi pentesting tools, BLE Scan, BLESpam, Bad-BT, and infrared tools can run across every paired Nano from [Execute](/docs/shiver/execute), up to 16 devices per mesh.
:::

## Host SDK and CLI

Connect the Nano over USB to script Wi-Fi and BLE recon, capture handshakes, run a host-streamed captive portal, script GATT and HID, transfer files, and flash firmware. See [SDK and CLI](/docs/sdk).

## Infrared

- **TV-B-Gone**: cycle power-off codes for most TV brands ([guide](/docs/infrared/tv-b-gone))
- **Remote**: trigger learned IR buttons and scenes through button gestures ([guide](/docs/infrared/remote))
- **Learn** (also called Receive): record IR signals into up to five remote slots ([guide](/docs/infrared/receive))
- **Transmit**: send saved IR commands manually by name ([guide](/docs/infrared/transmit))
- **Rooms**: assign IR commands, TV Remote keys, and multi-step scenes to three room profiles ([guide](/docs/infrared/rooms))

## Shiver mesh

- **Pair**: wirelessly link up to 16 Nanos into a mesh ([guide](/docs/shiver/pairing))
- **Dashboard**: view neighbor links, online devices, uptime, and radio identity ([guide](/docs/shiver/dashboard))
- **Execute**: dispatch Wi-Fi, BLE, IR, and management commands to paired devices ([guide](/docs/shiver/execute))
- **Chat**: send 96-byte text messages with quick replies, favorites, and unread tracking ([guide](/docs/shiver/chat))
- **Sync**: pull and push handshakes, settings, portal captures, and files between Nanos ([guide](/docs/shiver/sync))

## Built-in apps

- **Mini Keypad**: ten gesture slots that send key macros over BLE HID ([guide](/docs/apps/mini-keypad))
- **TxtViewer**: scroll plain text files and notes up to 25 KB ([guide](/docs/apps/txtviewer))
- **Scroller**: control short-video apps with scroll, pause, like, and marketing cursor mode ([guide](/docs/apps/scroller))
- **Timer and Stopwatch**: quick countdowns and a multi-lap stopwatch ([guide](/docs/apps/stopwatch-timer))
- **Time tools**: three timer presets, Pomodoro focus sessions, NTP clock sync, and UTC offset ([guide](/docs/apps/time-tools))
- **Mouse**: BLE HID mouse with axis scrolling, clicking, and drag-and-drop ([guide](/docs/apps/mouse))
- **TV Remote**: BLE Consumer Control remote with media and navigation keys ([guide](/docs/apps/tv-remote))
- **Presenter**: BLE slide clicker with a configurable talk clock ([guide](/docs/apps/presenter))
- **Sensors**: read Temperature, Humidity, Pressure, and Battery from BLE environmental sensors ([guide](/docs/apps/sensors))

## Games

- **Flappy**: tap to fly past pipes
- **Invaders**: clear waves of descending aliens
- **Pong**: play against the built-in AI
- **Breakout**: bounce a ball through brick rows
- **Trex**: jump over obstacles
- **Racing**: steer and accelerate through traffic

## Home screen and device features

- **Four home layouts**: Carousel, Three keys, Short list, and Full list, with Home, Work, and Travel profiles and up to 60 assignable pins ([guide](/docs/misc/home-layouts))
- **Quick settings**: hold [L] and [S] on Home for brightness, profile, timer, unread, battery, ETA, and Pocket lock ([guide](/docs/misc/home-layouts))
- **Screensaver**: seven styles including DVD, Cube, Matrix, Life, Pipes, Screen Off, and Clock ([guide](/docs/misc/screensaver))
- **Emergency Mode**: hold [L] and [R] to launch Flappy Bird from anywhere ([guide](/docs/misc/emergency-mode))
- **On-device settings**: adjust every device option under **Config -> Settings** ([guide](/docs/settings))
- **Transfer portal**: upload DuckyScript, text, portal HTML, Wi-Fi CSVs, `.ir` remotes, and custom boot splash images, or export backups and captures ([guide](/docs/settings))
- **Boot App**: boot directly into one of 15 screens, or hold [S] at power-on to force the main menu ([guide](/docs/misc/home-layouts))
- **Auto updates**: check for and install signed firmware updates over Wi-Fi ([guide](/docs/basics/updating))
- **USB updates**: flash the latest firmware from a computer with `infishark flash latest` ([guide](/docs/basics/updating))
- **Web flasher**: install or recover setup firmware from a browser at [flasher.infishark.com](https://flasher.infishark.com)
