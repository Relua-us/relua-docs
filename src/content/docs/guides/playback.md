---
title: Watch and move through a video
description: Play, change speed, step frames, zoom, and use the timeline.
sidebar:
  order: 2
---

## The playback bar

The bar has two rows: the controls, and the timeline under them.

## Watch and Review

Switch with the toggle in the controls or <kbd>R</kbd>.

- **Review** (default): tools, comment cards, and markers. Stops at each comment. See [Review mode](/guides/review/).
- **Watch**: plays straight through with no comments or tools.

## Play and pause

Play/Pause button or <kbd>Space</kbd>. The clock shows the current time and the length.

## Timecode and frame number

Click the clock to go from the time to the timecode, then to the frame number, and round again:

| Shows | Such as |
| --- | --- |
| Time | `01:23 / 04:10` |
| Timecode | `00:01:23:12 / 00:04:10:00` |
| Frame number, counted from 0 | `2075 / 6250` |

At 29.97 and 59.94 frames a second the timecode is drop-frame, with `;` before the frames, such as `00:01:23;12`. The timecode counts from 00:00:00:00 at the video's first frame. Relua remembers your choice on this computer.

A playing video keeps playing while you open a menu in the title bar or a dialog, such as **Export**. It pauses when you start a comment or a drawing.

## Skip back and forward

The **−30**, **−10**, **+10**, and **+30** buttons around Play skip back or forward 10 or 30 seconds. A playing video keeps playing. A narrow bar shows fewer of them. <kbd>Shift</kbd><kbd>←</kbd> and <kbd>Shift</kbd><kbd>→</kbd> skip five seconds.

## Speed and shuttle

The gear at the right of the playback bar opens **Captions**, **Onion skin** (see [Onion skin](/guides/review/#onion-skin)) and **Speed**. **Speed** opens the speeds: 0.25×, 0.5×, 0.75×, 1×, 1.25×, 1.5×, 1.75×, 2×. It is lit while the video plays at another speed than 1×.

<kbd>L</kbd> plays forward, <kbd>J</kbd> backward. Each extra press doubles the speed, up to 2×. <kbd>K</kbd> stops.

## Captions

Some video files carry their own captions or subtitles. Relua leaves them off. To see them, open the gear at the right of the playback bar and select **Captions**, or turn on **Captions** in **Settings › Appearance**. It is one setting for every video, and Relua remembers it.

Captions are shown on a Mac, on Windows, and on iPad and iPhone. A video without captions looks the same either way.

## Step through frames

| To | Press |
| --- | --- |
| Go back one frame | <kbd>←</kbd> |
| Go forward one frame | <kbd>→</kbd> |
| Go back five seconds | <kbd>Shift</kbd><kbd>←</kbd> |
| Go forward five seconds | <kbd>Shift</kbd><kbd>→</kbd> |
| Go to the beginning | <kbd>Home</kbd> |
| Go to the end | <kbd>End</kbd> |

## Zoom and pan

The zoom button (**Fit** by default): **Fit**, 150%, 200%, 300%, 400%. <kbd>=</kbd> and <kbd>-</kbd> zoom in 25% steps, <kbd>0</kbd> fits. Drag a zoomed video to pan.

## Volume

The speaker beside **Play** mutes and unmutes. Rest the pointer on it and a slider slides out: drag it, or select it and use <kbd>↑</kbd> and <kbd>↓</kbd>, with <kbd>Home</kbd> and <kbd>End</kbd> for 0 and 100. Unmuting returns to your last volume. On an iPad or iPhone the speaker opens the slider above the bar.

## Full screen

<kbd>F</kbd> or the full-screen button. <kbd>Esc</kbd> leaves.

## The timeline

A filmstrip of thumbnails. Click or drag to jump. Drag its edge to resize, double-click the edge to reset. Review adds a marker for each comment. See [Review mode](/guides/review/#the-timeline).

## Switch videos

Click the video's name in the title bar, or press <kbd>⌥</kbd><kbd>↑</kbd> or <kbd>⌥</kbd><kbd>↓</kbd> on Mac, <kbd>Alt</kbd><kbd>↑</kbd> or <kbd>Alt</kbd><kbd>↓</kbd> on Windows. See [Projects, folders, and videos](/guides/library/).

For every shortcut, see [Keyboard shortcuts](/reference/shortcuts/).
