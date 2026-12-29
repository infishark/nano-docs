---
title: Mini Keypad
sidebar_position: 1
---

The Mini Keypad app turns the Nano into a small Bluetooth HID keypad. Ten button gestures send saved key combinations to a paired device. Open it from **Apps -> Keypad**. See [Mini Keypad](/docs/apps/mini-keypad) below for setup.

### Using the keypad

<ul className="step-list">
  <li>Open <strong>Apps -> Keypad</strong>.</li>
  <li>Pair the Nano over Bluetooth with your computer or phone.</li>
  <li>Press a gesture combination to send its macro.</li>
</ul>

Hold **[S]** and **[R]** together inside the app to view the full ten-gesture layout on screen. The gestures are listed in the [Shortcut Guide](/docs/misc/shortcut-guide).

### Editing macros

<ul className="step-list">
  <li>Open <strong>Config -> Settings -> Bluetooth -> Keypad</strong>.</li>
  <li>Pick any of the ten gesture slots.</li>
  <li>Enter the key combination in <code>key+key+key</code> format with no spaces.</li>
  <li>Save to apply.</li>
</ul>

You can also edit the keypad layout in **Config -> Transfer -> Personalize -> Keypad**.

### Saved keysets and pins

You can save up to three keysets under **Config -> Settings -> Menus -> Keys & files**. Copy the active keypad layout into **Keys 1**, **Keys 2**, or **Keys 3**, give it a name, and pin it to the Home screen for one-tap switching.

### Example macros

- `ctrl+c`
- `ctrl+v`
- `alt+tab`
- `fn+alt+f4`

### Supported keys

```
ctrl, shift, alt, fn, esc, enter, f1-f12, tab, space, backspace, delete,
home, end, pageup, pagedown, insert, arrowup, arrowdown, arrowleft, arrowright,
capslock, numlock, scrolllock, meta, playpause, stop, nexttrack, prevtrack,
volup, voldown, printscreen
```

**Meta** maps to the Windows key on Windows and the Command key on macOS.
