// Backfill
//
// Sketch 2025.1 (Athens) and later open Artboards from older files as Frames. An Artboard with
// no background gets a white fill so it looks the same on the canvas, but with Include fills as
// content switched off, and so does an Artboard whose background wasn't included in exports.
// Prototypes then show those Frames on black. This plugin switches the setting on.
//
// Component sources are skipped: for them the same setting also draws the fill in every
// instance. Graphics and variant sets are skipped too, as they never came from an Artboard.

var sketch = require('sketch')
var UI = require('sketch/ui')

function isFrame(layer) {
  return Boolean(layer.isFrame) && layer.type !== 'SymbolMaster' &&
    !layer.isGraphicFrame && !layer.isVariantSet
}

function topLevelFrames(page) {
  return page.layers.filter(isFrame)
}

function plural(count, singular, pluralForm) {
  return count + ' ' + (count === 1 ? singular : pluralForm)
}

function includeFills(frames) {
  var result = { changed: 0, alreadyIncluded: 0, withoutFill: 0 }
  frames.forEach(function (frame) {
    var background = frame.background
    if (!background.enabled) {
      result.withoutFill += 1
    } else if (background.includedInExport) {
      result.alreadyIncluded += 1
    } else {
      background.includedInExport = true
      result.changed += 1
    }
  })
  return result
}

function run(frames, emptyMessage) {
  if (frames.length === 0) {
    UI.message(emptyMessage)
    return
  }
  var result = includeFills(frames)
  var parts = []
  if (result.changed > 0) {
    parts.push('Included fills as content in ' + plural(result.changed, 'frame', 'frames'))
  } else if (result.alreadyIncluded > 0) {
    parts.push('Fills are already included as content')
  }
  if (result.withoutFill > 0) {
    parts.push(plural(result.withoutFill, 'frame has', 'frames have') + ' no fill to include')
  }
  UI.message(parts.join(', '))
}

// MARK: - Commands

function includeFillsInSelection() {
  var document = sketch.getSelectedDocument()
  run(document.selectedLayers.layers.filter(isFrame), 'Select one or more frames')
}

function includeFillsOnPage() {
  var document = sketch.getSelectedDocument()
  run(topLevelFrames(document.selectedPage), 'No frames on this page')
}

function includeFillsInDocument() {
  var document = sketch.getSelectedDocument()
  var frames = []
  document.pages.forEach(function (page) {
    frames = frames.concat(topLevelFrames(page))
  })
  run(frames, 'No frames in this document')
}
