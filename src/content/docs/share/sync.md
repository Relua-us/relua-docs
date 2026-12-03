---
title: Sync with a cloud drive
description: Keep a project in iCloud Drive, Google Drive, or OneDrive and open it on every computer.
sidebar:
  order: 4
---

A **project** is a folder on your computer that holds your folders, videos, and comments. Put it in iCloud Drive, Google Drive, or OneDrive, and the cloud drive carries it to your other computers, Mac or PC. This is free and needs no Relua account.

Earlier versions of Relua called a project a Relua folder. It works the same way.

## Cloud drive or Relua sync?

- **A cloud drive** is free and carries a whole project between your own computers. Your cloud drive's company stores your files.
- **[Relua sync](/share/relua-sync/)** carries a whole project to your own devices and the people you invite. The project's owner needs a paid plan. It needs no cloud drive, it is made for working with other people, and a Private project is locked with a passphrase so that Relua cannot read it.

## Set it up

On the first computer:

1. On the **Projects** screen, choose **New project**. Relua shows that screen the first time it opens. Later, choose the project's name in the title bar, then **Manage projects**, then **New project**.
2. Type a **Name** and **Your name**, choose **Change** beside **Location**, and pick a place in your cloud drive.
3. With a plan, Relua asks where the project is kept. Choose **On this device**.
4. Choose **Create**.

On the other computer:

1. Wait for the cloud drive to bring the project over.
2. Open Relua, choose **Open existing**, and pick the project's folder.

From then on, a change on one computer appears on the other by itself.

:::note
If macOS asks whether Relua can access files in your cloud drive, choose **Allow**.
:::

## More than one project

Choose the project's name in the title bar. The menu lists the projects on this device. Select one to switch to it. Each project shows only its own folders.

**Manage projects** opens the **Projects** screen. The × beside a project takes it off the list and leaves its files where they are. **Open existing** brings it back.

## Where the videos are

The project holds comments, drawings, and Live recordings. Videos stay where they are unless you copy them in.

- **When you add a video,** Relua asks whether to copy the video into the project. Choose **Copy** to have it travel with the project. Choose **Leave it where it is** for videos on a shared drive, an external drive, or already on both computers.
- **Later,** open the video's **…** menu and choose **Copy into project**.
- **A video already in the folder's own directory** in the project is used where it is.

On the other computer, a copied video arrives by itself. Any other video shows **Locate the video file**. Select it and pick your copy of the same file. Each computer remembers its own location. To take such a video out of the project instead, choose **Delete** from its **…** menu.

## Your cloud drive

Any cloud drive that shows up as a folder in Finder or File Explorer works. Use one for the project, not two.

| Service | On a Mac | On Windows |
| --- | --- | --- |
| iCloud Drive | Built in | Install iCloud for Windows from the Microsoft Store |
| Google Drive | Install Google Drive for desktop | Install Google Drive for desktop |
| OneDrive | Install OneDrive from the Mac App Store | Built in |

Relua fetches files the cloud drive has not downloaded yet. To have everything there ahead of time, right-click the project's folder and choose:

- **iCloud Drive on a Mac:** **Keep Downloaded**
- **OneDrive, and iCloud Drive on Windows:** **Always keep on this device**
- **Google Drive:** **Offline access › Available offline**

## What stays in step

- Folders, and renames of folders and videos
- Comments, replies, drawings, and Live recordings, with their voice. A comment can arrive before its voice does. Its player works once the file has synced.
- The Trash
- Deleting a video or a folder

Your name, appearance, shortcuts, where each video file is, and unposted comments stay on each computer.

A computer with an older Relua does not show comments that carry voice until it is [updated](/reference/updates/).

## Deleting

- A deleted comment goes to the Trash on every computer. Anyone can restore it.
- A deleted video or folder is removed with its comments on every computer. This cannot be undone.
- Relua never deletes a video file you put in the project yourself.

## When the project is not there

If the cloud drive is signed out, still starting, or offline, Relua says "This project’s folder cannot be found. Changes stay on this device until it is back." Keep working. Your changes are written to the project when it is back.

You can work on two computers at once. Both sets of comments are kept.

## Share with other people

Share the project's folder using your cloud drive's sharing. Each person chooses **Open existing** and picks it. Comments keep the name of the person who wrote them.

Anyone with the project can delete a video or a folder for everyone. To work on a project with other people without a cloud drive, use [Relua sync](/share/relua-sync/). To send a review once, [export a file](/share/export-import/) or send a [share link](/share/links/).

## What is in the project

One directory per top-level folder, holding small `.json` files, a hidden `.voice` folder with voice recordings, and any videos you copied in. A hidden `.relua` folder marks it as a project.

Do not rename or edit the `.json` files. Renaming a folder in Relua does not rename its directory, and renaming a video does not rename its file.

The [data folder](/reference/data/) is something else. Never put that one in a cloud drive.
