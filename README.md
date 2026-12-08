# Backfill

Backfill fixes Frames that show a black background in prototypes after you open a file made
in Sketch 101 or earlier.

## Install

- [**Download the plugin**](https://github.com/jorgesketch/backfill/releases/latest/download/backfill.sketchplugin.zip),
  then double-click `Backfill.sketchplugin` to install it.

Requires **Sketch 2026.1 or newer**.

## Why it happens

Newer Sketch versions open old Artboards as Frames. An Artboard with no background gets a
white fill, so it looks the same on the canvas, but **Include fills as content** is switched
off for it. The same happens to an Artboard whose background wasn't included in exports.
Prototypes then show these Frames on black. New Frames have the setting on by default.

## Commands

All commands are in **Plugins › Backfill**:

- **Include Fills in Selection**: the selected Frames.
- **Include Fills on Page**: every top-level Frame on the current page.
- **Include Fills in Document**: every top-level Frame on every page.

Each command turns on **Include fills as content** for Frames that have a fill and reports
how many it changed. Frames without a fill are left as they are and counted in the message.

The commands skip Component sources: for them, the same setting also draws the fill in every
instance. They also skip Graphics and variant sets.

The plugin doesn't connect to the internet or read or write files. It only switches on
Include fills as content.
