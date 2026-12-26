---
title: Sensors
sidebar_position: 11
---

Sensors connects to a Bluetooth Low Energy environmental sensor and displays live readings with optional threshold alerts. Open it from **Apps -> Sensors**.

### Connecting

1. Open **Apps -> Sensors** and select **Find sensor**.
2. The Nano scans for connectable BLE devices advertising the Environmental Sensing service (`0x181A`).
3. Pick a sensor to connect. The Nano reads Temperature, Humidity, Pressure, and Battery over GATT.

The last sensor you used can be saved so it appears at the top of the menu next time.

### Dashboard

Use [L] and [R] to move between metrics:

- Temperature in degrees Celsius (0.01 °C resolution)
- Humidity in percent (0.01% resolution)
- Pressure in hPa (0.1 hPa resolution)
- Battery in percent

Each metric shows the latest value and a 60-sample sparkline. If a reading stops updating, the display marks it as stale or unavailable.

### Threshold alerts

Press [S] on the dashboard to open the options menu. From there you can save the sensor or configure an alert for the selected metric:

- **Alert above** triggers when the reading rises past a limit.
- **Alert below** triggers when the reading drops below a limit.
- **Alert off** clears the alert.

When a reading crosses its threshold, the Nano shows a toast and marks the metric on the dashboard. Alert limits use the same units as the main reading.
