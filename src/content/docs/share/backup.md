---
title: Back up and move your library
description: Keep a safe copy of your reviews, and bring them to a new computer.
sidebar:
  order: 6
---

Relua keeps no copy of your work anywhere else, so backups are up to you. [Share links](/share/links/) expire, so they are not a backup.

## Export your folders

1. Open a folder and choose **Export**.
2. Tick **All videos**, keep **Relua file**, and choose **With videos**.
3. Save the file to an external drive or a cloud drive.

Repeat for each folder. To restore, choose **Import folder** where the project's folders are listed, then **Choose a file**. A **Comments only** export cannot bring the videos back, so keep a full one too.

## Move to a new computer

- **Your project is in a cloud drive:** [install Relua](/start/install/), choose **Open existing**, then **Choose folder**, and pick the project's folder. See [Use a project on two computers](/share/sync/).
- **Otherwise:** export each folder, then import the files on the new computer.

## Back up the data folder

Relua's [data folder](/reference/data/) holds your library on this computer, settings included.

- **Mac:** Time Machine includes it.
- **Windows:** File History skips `AppData`. Add `%LOCALAPPDATA%\Relua` to your backup tool, or copy the folder to another drive.

:::caution
Quit Relua before you copy the folder by hand. A copy made while Relua is open can be incomplete.
:::

To restore, quit Relua, put the folder back in the same place, and open Relua. It must be the same version of Relua that last used the folder, or newer.
