---
title: Troubleshooting
description: Fixes for common problems.
sidebar:
  order: 2
---

## Windows says "Windows protected your PC" when installing

The installer is signed, but Windows can show this for an app that is new to it. Choose **More info**, then **Run anyway**.

## A video will not add or will not play

Accepted formats:

- Mac: .mp4, .mov, .m4v
- Windows: .mp4, .mov, .m4v, .avi, .wmv, .mkv, .webm

Windows must also be able to decode the file. Converting to .mp4 with H.264 is safest. Add videos with **Add video**, not by drag and drop.

## Relua cannot use the microphone

The first time you record, your computer asks to let Relua use the microphone. If you refused, allow it here:

- **Mac:** **System Settings** › **Privacy & Security** › **Microphone**
- **Windows:** **Settings** › **Privacy & security** › **Microphone**

## Relua refuses a file when importing

A folder file goes in with **Import folder** where the project's folders are listed, and a single-video file with **Import** inside a folder. Relua's message says which.

The exported file's name says which it is: `Name (Relua folder).zip` or `Name (Relua video).zip`. Files from earlier versions named `Name (Relua project).zip` are folder files.

## "Missing video files" when importing

The file is **Comments only** and its video is not in your library. Add the video with **Add video** and import again, or ask for an export **With videos**.

## "This pack was exported by a newer Relua version"

[Update Relua](/reference/updates/), then import again.

## The update cannot reach GitHub

You see "Could not reach GitHub. Check your connection and try again." Check that you are online, then choose **Retry**.

## Relua will not update on a Mac

You see "Move Relua to Applications and open the installed app before updating." Quit Relua, drag it into Applications, open it from there, and update again.

## The drawing tools or drawing shortcuts do nothing

You are in Watch. Press <kbd>R</kbd> to switch to Review.

## A pen or finger does not draw

On Windows a finger draws only after you pick a drawing tool, unless **Draw with finger** is on. For a pen or Mac stylus, turn on **Pen always draws** or **Stylus always draws** in Settings. See [Pen, stylus, and touch](/guides/pen-and-touch/).

## "Library could not open"

Choose **Retry**.

:::caution
If it keeps happening, do not delete anything in the [data folder](/reference/data/). [Send feedback](/help/feedback/) or write to support@relua.us instead.
:::

## "This project’s folder cannot be found"

You see "This project’s folder cannot be found. Changes stay on this device until it is back." The cloud drive that holds the project is signed out, still starting, or offline. Keep working. Your changes are written to the project when it is back.

## "A newer Relua saved part of this project"

You see "A newer Relua saved part of this project. Update Relua to see it." Another computer uses a newer Relua. [Update Relua](/reference/updates/) on this one.

## A video says "Locate the video file"

The folder lists a video whose file is not on this computer. Select it and pick your copy of the same file. See [Sync with a cloud drive](/share/sync/).

In a project [synced with Relua](/share/relua-sync/), a video that is still on its way shows **Not downloaded yet** instead, and needs nothing from you: the bar at the top of the project shows how far the download is. **Not uploaded yet** means the person who added it has not finished sending it. Ask them to open Relua and leave it open until the project says **Synced**. If the video is not coming, someone who can edit the project can remove it: **Delete** in its **…** menu.

## "This managed video failed its integrity check"

Relua's copy is damaged. Add the original again with **Add video**.

## A project shared with you is not listed

Invitations are under **Manage projects › Shared with you**. Check that you are signed in under **Settings › Account** with the address the invitation was sent to. If you were invited at another address, ask the owner to invite this one. See [Sync with Relua](/share/relua-sync/#join-a-project-shared-with-you).

## "That passphrase does not open this project"

A Private project opens with the passphrase its owner chose. Check it with them: capitals and spaces count. Relua does not keep the passphrase, so it cannot look it up or reset it. If nobody remembers it, the devices that already have the project keep syncing, and the owner makes a new synced project for anyone else. See [Private or Standard](/share/relua-sync/#private-or-standard).

## A project synced with Relua 0.2.1 or earlier

It is Private with no passphrase yet. Its owner opens it in Relua 0.2.2 or later, chooses **Sync settings** on the page that lists its folders, then **Set passphrase**, once, and tells the passphrase to the people on the project. Until then nobody new can be invited, and someone invited earlier does not see it under **Shared with you**.

## "You already sync as many projects as your plan allows"

Relua+ syncs up to 2 projects, Relua+ Pro up to 5. Stop syncing one you own (right-click the project's name in the title bar, then **Stop syncing…**), or change your plan at [relua.us/account](https://relua.us/account). See [Plans](/share/relua-sync/#plans).

## A project cannot be switched to synced

A project syncs only if you choose **Synced with Relua** when you make it. Make a new synced project and import the folders into it. See [Make a synced project](/share/relua-sync/#make-a-synced-project).

## A synced project stopped changing

The project's sync status says why:

- **Offline** or **Signed out:** your changes stay on this computer and sync once you are back online or signed in under **Settings › Account**.
- **Plan ended:** the owner's plan ended, so the project is read-only. It is deleted from Relua's servers 30 days later. Your copy stays. See [When a plan ends](/share/relua-sync/#when-a-plan-ends).
- **Storage full:** the owner can free space or move to a larger plan at [relua.us/account](https://relua.us/account).
- **Could not sync**, or another message: check that you are online and try again later. If it keeps happening, write to support@relua.us.

If you were removed, or the owner stopped syncing, you keep what you already downloaded.

## A comment was deleted by mistake

With the video open, choose **Trash** in the header, then **Restore** on the comment. **Trash** shows only when the video has deleted comments. Deleted videos and folders cannot be restored.

## A comment cannot be edited

Posted comments cannot be edited. Delete it and post a new one.

## Still stuck

Write to support@relua.us with your Relua version (bottom of Settings), your operating system, and what you were doing.
