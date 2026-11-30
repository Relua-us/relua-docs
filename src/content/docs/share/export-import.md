---
title: Share a review
description: Export a project or video as one file, and import one you received.
sidebar:
  order: 1
---

An export is one `.zip`, named `Name (Relua project).zip` for a project or `Name (Relua video).zip` for one video. It opens with your drawings, comments, and Live recordings on the same frames.

## Export a project

1. Choose **Export** in the project, or from its **…** menu on the **Projects** screen.
2. Tick the videos. **All videos** selects everything.
3. Choose **With videos** (original-quality copies, for the first time) or **Comments only** (when they already have the videos).
4. Choose **Export** and pick where to save.

To export one video, choose **Export** from its **…** menu.

## Import a file

- **A project:** on the **Projects** screen, choose **Import project** and pick the `Name (Relua project).zip`. It creates the project, or merges into it if you have it.
- **One video:** open the project it goes in, choose **Import video**, and pick the `Name (Relua video).zip`. It joins that project, in the folder you have open.
- **Your own project coming back:** inside that project, **Import video** also takes its project file. Relua adds the new comments.

A file of the other kind is refused, with a message saying where it goes:

- "“Name” is a whole project. Go to Projects and choose Import project."
- "That file is a single video. Open a project and choose Import video."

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
| `relua.json` | The project, its folders, and the list of videos |
| One `.json` per video | That video's comments, replies, drawings, Live recordings, and Trash history |
| Voice recordings | Always, with their comments |
| The video files | Only with **With videos** |

Settings, shortcuts, and unposted comments are not exported.

## Different versions of Relua

A newer Relua's file does not open in an older one. [Update Relua](/reference/updates/) and import again.
