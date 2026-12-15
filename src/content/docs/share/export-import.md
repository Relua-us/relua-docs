---
title: Share a review
description: Export a project or video as one file, and import one you received.
sidebar:
  order: 1
---

An export is one `.zip`, named `Name (Relua project).zip` for a project or `Name (Relua video).zip` for one video. It opens in Relua with your drawings, comments, and Live recordings on the same frames.

## Export

1. Choose **Export** in the project, or from a project's or a video's **…** menu.
2. Tick the videos. **All videos** selects everything.
3. Keep **Relua file**, and choose **With videos** the first time or **Comments only** when they already have the videos.
4. Choose **Export** and pick where to save.

The same dialog has **Share link** ([Share with a link](/share/links/)), **MP4** ([Export a video](/share/export-video/)), and **Markers** ([Export markers](/share/export-markers/)).

YouTube videos export as a Relua `.zip` file (carrying their YouTube link, comments, drawings, voice notes, and Live recordings) or as [EDL or CSV markers](/share/export-markers/) using a 30 fps timebase. **MP4**, **Share link**, and **FCPXML** stay disabled when a selection includes a YouTube video.

## Import

- **A project:** where your projects are listed, choose **Import project**, then **Choose a file**, and pick the `Name (Relua project).zip`. It makes the project, or adds to it if you have it.
- **One video:** open the project it goes in, choose **Import**, then **Choose a file**, and pick the `Name (Relua video).zip`.
- **A share link:** paste it into the same dialog.

Importing never overwrites. Relua adds what is new and skips what you have, so comments, replies, and Trash changes from both sides end up on both. Your own project can come back into it with **Import** inside that project.

If you see **Missing video files**, the file is **Comments only** and you do not have its video: add it with **Add video** and import again, or ask for an export **With videos**.

## What an export contains

| In the `.zip` | What it is |
| --- | --- |
| `relua.json` | The project and the list of videos |
| One `.json` per video | Its comments, replies, drawings, Live recordings, resolved comments, and Trash |
| Voice notes | Always |
| The video files | Only with **With videos** (YouTube videos carry their YouTube link instead of a video file) |

Settings, shortcuts, and unposted comments are not exported.
