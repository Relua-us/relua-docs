---
title: Share a review
description: Export a folder or video as one file, and import one you received.
sidebar:
  order: 1
---

An export is one `.zip`, named `Name (Relua folder).zip` for a folder or `Name (Relua video).zip` for one video. It opens with your drawings, comments, and Live recordings on the same frames.

## Export a folder

1. Choose **Export** in the folder, or from its **…** menu where the project's folders are listed. The **Export folder** dialog opens.
2. Tick the videos. **All videos** selects everything.
3. Choose **With videos** (original-quality copies, for the first time) or **Comments only** (when they already have the videos).
4. Choose **Export** and pick where to save.

To export one video, choose **Export** from its **…** menu.

To send a video anyone can play without Relua, choose **MP4** in the same dialog. See [Export a video](/share/export-video/).

To put the comments in an editing program's timeline, choose **Markers**. See [Export markers](/share/export-markers/).

The dialog also has **Share link**, which sends the same videos as a link. People can comment on a link in their browser, without Relua, and their comments come into your Relua when you open the video. See [Share with a link](/share/links/).

## Import a file

**Import folder**, where the project's folders are listed, and **Import**, inside a folder, open the same dialog. Paste a [share link](/share/links/) there, or choose **Choose a file** and pick an exported file.

- **A folder:** where the project's folders are listed, choose **Import folder** and pick the `Name (Relua folder).zip`. It creates the folder, or merges into it if you have it.
- **One video:** open the folder it goes in, choose **Import**, and pick the `Name (Relua video).zip`. It joins that folder.
- **Your own folder coming back:** inside that folder, **Import** also takes its folder file. Relua adds the new comments.

A file of the other kind is refused, with a message saying where it goes: a folder file goes in with **Import folder**, a single video with **Import** inside a folder.

## Going back and forth

Importing never overwrites. Relua adds what is new and skips what you have, so a repeat import changes nothing. Comments, replies, and Trash changes from both sides end up on both.

:::tip
Send **With videos** once, then **Comments only**.
:::

## If Relua says videos are missing

**Comments only** needs each video already in the library. Renamed files still match. If you see **Missing video files**, import an export **With videos**, or add the video with **Add video** and import again.

## What an export contains

| In the `.zip` | What it is |
| --- | --- |
| `relua.json` | The folder and the list of videos |
| One `.json` per video | That video's comments, replies, drawings, Live recordings, and Trash history |
| Voice recordings | Always, with their comments |
| The video files | Only with **With videos** |

Settings, shortcuts, and unposted comments are not exported.

## Different versions of Relua

A newer Relua's file does not open in an older one. [Update Relua](/reference/updates/) and import again.

A file or share link exported by an earlier version of Relua does not open in this one. Relua says "This pack was exported by an earlier version of Relua. Export it again with this version." Ask the sender to export it again.
