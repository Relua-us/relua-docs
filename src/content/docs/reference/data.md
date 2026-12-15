---
title: Where Relua keeps your data
description: The data folder, what is inside it, and what Relua sends over the network.
sidebar:
  order: 3
---

Relua keeps your work in two places:

- Your **Relua folder** (by default `~/Relua`), which holds your projects and comments as plain files. See [Use Relua on two computers](/share/sync/).
- The **data folder**, Relua's working library on this computer.

## Find the data folder

| System | Folder |
| --- | --- |
| Mac | `~/Library/Application Support/Relua` |
| Windows | `%LOCALAPPDATA%\Relua` |

- **Mac:** in Finder, choose **Go › Go to Folder…**, paste the path, and press <kbd>Return</kbd>.
- **Windows:** paste the path into the File Explorer address bar and press <kbd>Enter</kbd>.

The data folder cannot be moved. See [Uninstall](/start/install/#uninstall) for what happens to it when you remove Relua.

## What is inside

| Item | What it holds |
| --- | --- |
| `relua.sqlite3` and the files beside it | Projects, comments, drawings, Live recordings, the Trash, your name, settings, and shortcuts |
| `media` | Relua's own copy of each local video you added (YouTube videos store no file here), and voice notes |
| `thumbnails` | The pictures shown along the timeline |
| `updates` | Downloaded updates, until they are installed |
| `cache`, `tmp`, `config` | Working files (including temporary resumable share upload state) |

Do not rename, edit, or delete anything here while Relua is open.

Relua's copy of a video takes about as much room as the video. Deleting a video or a project deletes its copy and thumbnails, unless another project holds the same video. Account session tokens and local share keys are protected with the system credential store (macOS Keychain or Windows DPAPI).

## What goes over the network

Relua works offline. It checks GitHub for an update when it opens and every 12 hours, and downloads one when you ask. There is no telemetry, analytics, or ads. A Relua folder in a cloud drive is carried by that cloud drive, not by Relua.

Relua contacts **relua.us** only when you sign in, use a [share link](/share/links/), or send [feedback](/help/feedback/):

- **Share links:** creating a link uploads the videos and comments you chose, encrypted on your computer — the encryption key stays in the link's `#` fragment and never leaves your computer or touches Relua's servers. Importing a link downloads them. Opening a video that has a link made on this computer, moving a comment to the Trash, or switching back to Relua downloads comments posted on it from a browser.
- **Feedback:** **Send** sends your report with your Relua version and system, and nothing else.

Relua contacts **YouTube** only when you add or play a [YouTube video](/guides/library/#add-a-youtube-video):

- **Adding with a blank title:** when you leave **Title (optional)** blank, Relua fetches the video's title and aspect ratio from `youtube.com/oembed`.
- **Playing a YouTube video:** Relua loads YouTube's embedded player to stream the video beneath the drawing layer.

Keep the data folder out of cloud drives. To back it up, see [Back up and move your library](/share/backup/).
