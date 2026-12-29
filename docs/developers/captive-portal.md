---
title: Captive Portal
---

This guide covers building custom HTML captive portals for the BLEShark Nano. Upload pages through **Config -> Transfer**, or serve a multi-file portal from a computer with `infishark wifi portal --dir`.

## Basic requirements

For firmware compatibility, a captive portal page should:

- Use standard HTML and CSS.
- Collect input using standard elements (`input`, `checkbox`, `select`, and so on).
- Send a `POST` request with JSON to `/sendJSON`.
- Include a `savetostorage` field (lowercase) when you want the device to persist submitted settings.

## Minimal example

```html
<!DOCTYPE html>
<html>
<head>
  <title>BLEShark Portal</title>
</head>
<body>
  <h2>Wi-Fi Setup</h2>

  <label>Wi-Fi Name:
    <input type="text" id="ssid" />
  </label><br><br>

  <label>Password:
    <input type="password" id="pwd" />
  </label><br><br>

  <label>Save to BLEShark storage?
    <input type="checkbox" id="savetostorage" />
  </label><br><br>

  <button onclick="submitJSON()">Submit</button>

  <script>
    function submitJSON() {
      const jsonData = {
        ssid: document.getElementById("ssid").value,
        pwd: document.getElementById("pwd").value,
        savetostorage: document.getElementById("savetostorage").checked
      };

      fetch('/sendJSON', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jsonData)
      })
      .then(res => {
        if (!res.ok) throw new Error("Server error");
        alert("Settings sent successfully!");
      })
      .catch(err => {
        alert("Failed to send settings.");
        console.error(err);
      });
    }
  </script>
</body>
</html>
```

## JSON structure

The Nano accepts any JSON object posted to `/sendJSON`:

```json
{
  "ssid": "MyNetwork",
  "pwd": "hunter2",
  "savetostorage": true
}
```

- Any field names are accepted, as long as `savetostorage` is present.
- `savetostorage: true` tells the device to save the settings permanently. Without it, the data is used once and discarded on reboot.
- Give each input element a unique ID.

## Captive portal endpoints

The portal responds to standard connectivity probe URLs (`/generate_204`, `/gen_204`, `/hotspot-detect.html`, `/connecttest.txt`, `/ncsi.txt`, and `/canonical.html`) with a redirect to the portal page. A GET to `/get` returns 204. Requests with a non-gateway Host header redirect back to the gateway.

:::danger[Authorized testing only]
Captive portals are for education and controlled testing. Never use them to collect real credentials or impersonate real services.
:::
