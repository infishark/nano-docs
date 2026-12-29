---
title: TxtViewer
sidebar_position: 2
---

TxtViewer displays plain text files on the OLED screen with vertical scroll, word wrap, and a scrollbar. Open it from **Apps -> TxtViewer**.

### Reading files

<ul className="step-list">
  <li>Open <strong>Apps -> TxtViewer</strong>.</li>
  <li>Use <strong>[L]</strong> to scroll up and <strong>[R]</strong> to scroll down.</li>
  <li>Hold <strong>[S]</strong> to exit.</li>
</ul>

When no file has been uploaded, the app shows placeholder instructions instead.

### Uploading text

<ul className="step-list">
  <li>Open <strong>Config -> Transfer</strong> on the Nano.</li>
  <li>Connect to its Wi-Fi network and open the portal.</li>
  <li>Upload a UTF-8 <code>.txt</code> file under <strong>Text Viewer</strong>.</li>
  <li>Save the file to make it available in TxtViewer.</li>
</ul>

You can also choose up to three text files as quick notes under **Config -> Settings -> Menus -> Keys & files** and pin them to the Home screen.

:::info[File limits]
TxtViewer reads UTF-8 text files up to 25 KB. Spaces and line breaks are preserved, and the on-device keyboard script editor saves through the same file store.
:::
