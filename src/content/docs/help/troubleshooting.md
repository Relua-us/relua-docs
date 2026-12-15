---
title: Troubleshooting
description: Fixes for common problems.
sidebar:
  order: 2
---

## Windows says "Windows protected your PC" when installing

Official Windows installers, app binaries, updater scripts, and integrity manifests are completely signed via Azure Trusted Signing. If SmartScreen still prompts right after a new release, confirm you downloaded from [relua.us/download](https://relua.us/download) or [GitHub releases](https://github.com/Relua-us/relua-releases/releases), then choose **More info** and **Run anyway**.

## A video will not add or will not play

Relua takes `.mp4`, `.mov`, and `.m4v` on a Mac, and also `.avi`, `.wmv`, `.mkv`, and `.webm` on Windows, if Windows can decode the file. Converting to `.mp4` with H.264 is safest.

YouTube videos require an internet connection; private, removed, or embed-disabled YouTube videos cannot play in Relua.

## Relua cannot use the microphone

If you refused the microphone the first time, allow it here:

- **Mac:** **System Settings** › **Privacy & Security** › **Microphone**
- **Windows:** **Settings** › **Privacy & security** › **Microphone**

## Relua refuses something made by an earlier version

Relua 0.3.1 and later do not convert a library, a Relua folder, an exported file, or a share link from an incompatible earlier schema or format, and leave it untouched:

- **Library could not open**, saying the library was made by an earlier version: move the folder the message names somewhere else, then open Relua again to start a new library.
- **This Relua folder was made by an earlier version of Relua, which this version cannot open.**: choose a new Relua folder.
- **This pack was exported by an earlier version of Relua. Export it again with this version.**: ask the sender to export it again.

For any other **Library could not open**, choose **Retry**. If it keeps happening, do not delete anything in the [data folder](/reference/data/): [send feedback](/help/feedback/) or write to support@relua.us.

## Relua says a newer Relua made something

For "This pack was exported by a newer Relua version" or "A newer Relua saved part of your Relua folder. Update Relua to see it.", [update Relua](/reference/updates/).

## Relua refuses a file when importing

A project file, `Name (Relua project).zip`, goes in with **Import project** where your projects are listed. A video file, `Name (Relua video).zip`, goes in with **Import** inside a project.

## "Missing video files" when importing

The file is **Comments only** and its video is not in your library. Add the video with **Add video** and import again, or ask for an export **With videos**.

## "Your Relua folder cannot be found"

The cloud drive that holds your Relua folder is signed out, starting, or offline. Keep working: your changes are written to the folder when it is back.

## A video says "Locate the video file"

The video's file is not on this computer. Select it and pick your copy of the same file. See [Use Relua on two computers](/share/sync/#where-the-videos-are).

## "This managed video failed its integrity check"

Relua's copy is damaged. Add the original again with **Add video**.

## The drawing tools do nothing

You are in Watch. Press <kbd>R</kbd> for Review.

## A pen or finger does not draw

On Windows a finger draws only after you pick a drawing tool, unless **Draw with finger** is on. For a pen or a Mac stylus, turn on **Pen always draws** or **Stylus always draws**. See [Pen, stylus, and touch](/guides/pen-and-touch/).

## A comment was deleted by mistake

With the video open, choose **Trash** in the title bar, then **Restore** on the comment. Deleted videos and projects cannot be restored.

## Still stuck

Write to support@relua.us with your Relua version (bottom of Settings), your system, and what you were doing.
