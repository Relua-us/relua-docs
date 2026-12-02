---
title: Back up and move your library
description: Keep a safe copy of your reviews, and bring them to a new computer.
sidebar:
  order: 5
---

Relua does not keep a copy of your library, so backups are up to you. [Share links](/share/links/) expire, and a project in [Relua sync](/share/relua-sync/) leaves Relua's servers when syncing stops, so neither is a backup.

## Export your folders

1. Open a folder and choose **Export**.
2. Tick **All videos** and choose **With videos**.
3. Save the file to an external drive or a cloud drive.

Repeat for each folder. To restore, choose **Import folder** where the project's folders are listed, choose **Choose a file**, and pick each file. The files open on a Mac or a PC.

- After the first full export, **Comments only** keeps the comments current. Keep the full export too. A comments-only file cannot bring the videos back.
- Exports leave out your settings, shortcuts, and unposted comments.

## Move to a new computer

- **Your project is in a cloud drive:** [install Relua](/start/install/), choose **Open existing**, and pick the project's folder. See [Sync with a cloud drive](/share/sync/).
- **Your project is synced with Relua:** sign in on the new computer with the same account, choose **Shared with you**, and choose **Open** beside **Your synced project**. See [Sync with Relua](/share/relua-sync/#use-it-on-another-device).
- **Otherwise:** export each folder, then import the files on the new computer.

## Back up the data folder

Relua's [data folder](/reference/data/) is a complete copy of your library on this computer, settings included.

- **Mac:** Time Machine includes it.
- **Windows:** File History skips `AppData`. Add `%LOCALAPPDATA%\Relua` to your backup tool, or copy the folder to another drive.

:::caution
Quit Relua before you copy the folder by hand. A copy made while Relua is open can be incomplete.
:::

To restore, quit Relua, put the folder back in the same place, and open Relua. Relua must be the same version as the one that last used the library, or newer.

## Before you delete something

Deleting a video or a folder is permanent and removes its comments. Export it first if you might want it again.
