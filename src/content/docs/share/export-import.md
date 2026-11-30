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

With a Relua+ or Relua+ Pro plan, the dialog also has **Share link**. See [Share with a link](/share/links/).

## Import a file

**Import folder** and **Import video** open the same dialog. Paste a [share link](/share/links/) there, or choose **Choose a file** and pick an exported file.

- **A folder:** where the project's folders are listed, choose **Import folder** and pick the `Name (Relua folder).zip`. It creates the folder, or merges into it if you have it.
- **One video:** open the folder it goes in, choose **Import video**, and pick the `Name (Relua video).zip`. It joins that folder, or the folder inside it that you have open.
- **Your own folder coming back:** inside that folder, **Import video** also takes its folder file. Relua adds the new comments.

Files exported by earlier versions, named `Name (Relua project).zip`, import as folders.

A file of the other kind is refused, with a message saying where it goes: a folder file goes in with **Import folder**, a single video with **Import video** inside a folder.

Pasting a synced project's link takes you to **Open from sync**. See [Sync with Relua](/share/relua-sync/#open-a-project-shared-with-you).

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
| `relua.json` | The folder, the folders inside it, and the list of videos |
| One `.json` per video | That video's comments, replies, drawings, Live recordings, and Trash history |
| Voice recordings | Always, with their comments |
| The video files | Only with **With videos** |

Settings, shortcuts, and unposted comments are not exported.

## Different versions of Relua

A newer Relua's file does not open in an older one. [Update Relua](/reference/updates/) and import again.
