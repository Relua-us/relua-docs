---
title: Where Relua keeps your data
description: The data folder, what is inside it, and what Relua sends over the network.
sidebar:
  order: 3
---

Relua keeps your work in two places:

- Your **projects**, which you choose. Each is a folder on your computer that holds your folders and comments as plain files. See [Sync with a cloud drive](/share/sync/).
- The **data folder**, covered here. It holds the working library on this computer.

## Find the data folder

| System | Folder |
| --- | --- |
| Mac | `~/Library/Application Support/Relua` |
| Windows | `%LOCALAPPDATA%\Relua` |

- **Mac:** in Finder, choose **Go › Go to Folder…**, paste the path, and press <kbd>Return</kbd>.
- **Windows:** paste the path into the File Explorer address bar and press <kbd>Enter</kbd>.

The data folder cannot be moved. Uninstalling Relua leaves it on a Mac. On Windows the uninstaller asks whether to empty it. See [Uninstall](/start/install/#uninstall).

## What is inside

| Item | What it holds |
| --- | --- |
| `relua.sqlite3` and the files beside it | Folders, comments, drawings, Live recordings, the Trash, your name, settings, and shortcuts |
| `media` | Relua's own copy of each video you added, and voice recordings |
| `thumbnails` | The pictures on the timeline |
| `updates` | Downloaded updates, until they are installed |
| `cache`, `tmp`, `config` | Working files |

Do not rename, edit, or delete anything here while Relua is open, and do not edit the database by hand.

## Disk space

Adding a video copies it into `media` at original quality, so the data folder takes about as much room as your videos.

In this version, deleting a video or a folder leaves its copy in `media`. Adding the same video again reuses it.

## What goes over the network

Relua works offline. It contacts GitHub to check for an update when it opens and every 12 hours, and to download one when you ask. Nothing about your library is sent. There is no telemetry, analytics, or ads.

A project inside a cloud drive is carried by that cloud drive, not by Relua.

Relua contacts relua.us only if you sign in to an account, use a [share link](/share/links/), use [Relua sync](/share/relua-sync/), or send [feedback](/help/feedback/).

- **Share links:** creating a link uploads the videos and comments you chose. Importing a link downloads them.
- **Relua sync:** a synced project's folders, videos, comments, drawings, Live recordings, and voice notes go up to Relua's servers and down to the other devices and people on it.
- **Feedback:** pressing **Send** in the feedback form sends your report with your Relua version and system, and nothing else. Nothing is sent before that.

Both are encrypted on your computer with AES-256. We do not keep a share link's key: we only handle it if you have Relua email the link, and only to send that email. For a synced project it depends on the kind you chose: a Private project's key is locked with your passphrase, which never reaches our servers, and a Standard project's key is kept by us. See [Private or Standard](/share/relua-sync/#private-or-standard).

## Keep it safe

See [Back up and move your library](/share/backup/). Do not put the data folder in a cloud drive.
