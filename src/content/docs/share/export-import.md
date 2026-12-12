---
title: Share a review
description: Export a folder or video as one file, and import one you received.
sidebar:
  order: 1
---

An export is one `.zip`, named `Name (Relua folder).zip` for a folder or `Name (Relua video).zip` for one video. It opens in Relua with your drawings, comments, and Live recordings on the same frames.

## Export

1. Choose **Export** in the folder, or from a folder's or a video's **…** menu.
2. Tick the videos. **All videos** selects everything.
3. Keep **Relua file**, and choose **With videos** the first time or **Comments only** when they already have the videos.
4. Choose **Export** and pick where to save.

The same dialog has **Share link** ([Share with a link](/share/links/)), **MP4** ([Export a video](/share/export-video/)), and **Markers** ([Export markers](/share/export-markers/)).

## Import

- **A folder:** where the project's folders are listed, choose **Import folder**, then **Choose a file**, and pick the `Name (Relua folder).zip`. It makes the folder, or adds to it if you have it.
- **One video:** open the folder it goes in, choose **Import**, then **Choose a file**, and pick the `Name (Relua video).zip`.
- **A share link:** paste it into the same dialog.

Importing never overwrites. Relua adds what is new and skips what you have, so comments, replies, and Trash changes from both sides end up on both. Your own folder can come back into it with **Import** inside that folder.

If you see **Missing video files**, the file is **Comments only** and you do not have its video: add it with **Add video** and import again, or ask for an export **With videos**.

## What an export contains

| In the `.zip` | What it is |
| --- | --- |
| `relua.json` | The folder and the list of videos |
| One `.json` per video | Its comments, replies, drawings, Live recordings, resolved comments, and Trash |
| Voice notes | Always |
| The video files | Only with **With videos** |

Settings, shortcuts, and unposted comments are not exported.
