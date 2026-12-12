---
title: Use a project on two computers
description: Keep a project's folder in iCloud Drive, Google Drive, or OneDrive and open it on each computer.
sidebar:
  order: 5
  label: Use a project on two computers
---

A project is a folder on your computer. Relua does not copy it anywhere. To use it on another computer, Mac or PC, keep the folder in iCloud Drive, Google Drive, or OneDrive, and the cloud drive carries it there. No Relua account is needed.

## Set it up

On the first computer:

1. Choose the project's name in the title bar, then **Manage projects**, then **New project**. The first time Relua opens, it shows this screen by itself.
2. Type a **Name** and **Your name**, choose **Change** beside **Location**, and pick a place in your cloud drive.
3. Choose **Create**.

On the other computer:

1. Wait for the cloud drive to bring the project's folder over.
2. In Relua, choose **Open existing**, then **Choose folder**, and pick the project's folder.

If macOS asks whether Relua can access files in your cloud drive, choose **Allow**.

## Where the videos are

The project holds comments, drawings, voice notes, and Live recordings. A video goes with it only if you copy it in:

- **When you add a video,** choose **Copy** to keep it in the project. Choose **Leave it where it is** for a video on a shared or external drive, or one already on both computers.
- **Later,** choose **Copy into project** from the video's **…** menu.

On the other computer, a video that was not copied shows **Locate the video file**. Select it and pick your copy of the same file. Each computer keeps its own location.

## Your cloud drive

Use one cloud drive for the project, one that shows up as a folder in Finder or File Explorer.

| Service | On a Mac | On Windows |
| --- | --- | --- |
| iCloud Drive | Built in | Install iCloud for Windows from the Microsoft Store |
| Google Drive | Install Google Drive for desktop | Install Google Drive for desktop |
| OneDrive | Install OneDrive from the Mac App Store | Built in |

To keep every file on the computer ahead of time, right-click the project's folder and choose:

- **iCloud Drive on a Mac:** **Keep Downloaded**
- **OneDrive, and iCloud Drive on Windows:** **Always keep on this device**
- **Google Drive:** **Offline access › Available offline**

## What the project carries

- Folders, and the names of folders and videos
- Comments, replies, drawings, Live recordings, and voice notes. A comment can arrive before its voice note does.
- The Trash, and which comments are resolved
- Deleted videos and folders

Your name, settings, shortcuts, where each video file is, and unposted comments stay on each computer.

## Deleting

- A deleted comment goes to the Trash on every computer, and anyone can restore it.
- A deleted video or folder is removed with its comments on every computer. This cannot be undone.
- Relua never deletes a video file you put in the project's folder yourself.

## When the folder is not there

If the cloud drive is signed out, starting, or offline, Relua says "This project’s folder cannot be found. Changes stay on this device until it is back." Keep working. Your changes are written to the folder when it is back.

## Share with other people

Share the project's folder with your cloud drive's sharing. Each person chooses **Open existing**, then **Choose folder**, and picks it. Anyone with the project can delete a video or a folder for everyone. To send a review once, [export a file](/share/export-import/) or send a [share link](/share/links/).

## What is in the folder

One directory per folder, holding small `.json` files, a hidden `.voice` folder with voice notes, and any videos you copied in. A hidden `.relua` folder marks it as a project. Do not rename or edit these files. Renaming a folder or a video in Relua does not rename its directory or file.

Relua's [data folder](/reference/data/) is something else. Never put it in a cloud drive.
