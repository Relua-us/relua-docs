---
title: Back up and move your library
description: Keep a safe copy of your reviews, and bring them to a new computer.
sidebar:
  order: 6
---

Relua keeps no copy of your work anywhere else, so backups are up to you. [Share links](/share/links/) expire, so they are not a backup.

## Export your projects

1. Open a project and choose **Export**.
2. Tick **All videos**, keep **Relua file**, and choose **With videos**.
3. Save the file to an external drive or a cloud drive.

Repeat for each project. To restore, choose **Import project** where your projects are listed, then **Choose a file**. A **Comments only** export cannot bring the videos back, so keep a full one too.

## Move to a new computer

- **Your Relua folder is in a cloud drive:** [install Relua](/start/install/), choose **Change** beside **Relua folder** on first launch (or in **Settings › Profile**), and pick your Relua folder in the cloud drive. See [Use Relua on two computers](/share/sync/).
- **Otherwise:** export each project, then import the files on the new computer.

## Back up the data folder

Relua's [data folder](/reference/data/) holds your library on this computer, settings included.

- **Mac:** Time Machine includes it.
- **Windows:** File History skips `AppData`. Add `%LOCALAPPDATA%\Relua` to your backup tool, or copy the folder to another drive.

:::caution
Quit Relua before you copy the folder by hand. A copy made while Relua is open can be incomplete.
:::

To restore, quit Relua, put the folder back in the same place, and open Relua. Use a version of Relua compatible with that library format (the same version that last used the folder is safest).
