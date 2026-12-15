---
title: Use Relua on two computers
description: Keep your Relua folder in iCloud Drive, Google Drive, or OneDrive and use it on each computer.
sidebar:
  order: 5
  label: Use Relua on two computers
---

Your projects live as plain files in one **Relua folder** on your computer. Relua does not copy it anywhere. To use your projects on another computer, Mac or PC, keep your Relua folder in iCloud Drive, Google Drive, or OneDrive, and the cloud drive carries it there. No Relua account is needed.

## Set it up

On the first computer:

1. The first time Relua opens, choose **Change** beside **Relua folder**, pick a folder in your cloud drive, type **Your name**, and choose **Continue**.
2. If you already set up Relua, open **Settings › Profile**, choose **Change** beside **Relua folder**, and pick a folder in your cloud drive. Relua copies your existing projects into the new folder and switches to it, leaving the old files where they were.

On the other computer:

1. Wait for the cloud drive to bring your Relua folder over.
2. When Relua opens for the first time (or in **Settings › Profile**), choose **Change** beside **Relua folder** and pick that same folder in your cloud drive.

If macOS asks whether Relua can access files in your cloud drive, choose **Allow**.

## Where the videos are

Each project holds comments, drawings, voice notes, and Live recordings. A video goes with it only if you copy it in:

- **When you add a video,** choose **Copy** to keep it in the project. Choose **Leave it where it is** for a video on a shared or external drive, or one already on both computers.
- **Later,** choose **Copy into project** from the video's **…** menu.

On the other computer, a video that was not copied shows **Locate the video file**. Select it and pick your copy of the same file. Each computer keeps its own location. YouTube videos store only their YouTube link, so they open on every computer without copying a file.

## Your cloud drive

Use one cloud drive for your Relua folder, one that shows up as a folder in Finder or File Explorer.

| Service | On a Mac | On Windows |
| --- | --- | --- |
| iCloud Drive | Built in | Install iCloud for Windows from the Microsoft Store |
| Google Drive | Install Google Drive for desktop | Install Google Drive for desktop |
| OneDrive | Install OneDrive from the Mac App Store | Built in |

To keep every file on the computer ahead of time, right-click your Relua folder and choose:

- **iCloud Drive on a Mac:** **Keep Downloaded**
- **OneDrive, and iCloud Drive on Windows:** **Always keep on this device**
- **Google Drive:** **Offline access › Available offline**

## What the Relua folder carries

- Projects, and the names of projects and videos
- Comments, replies, drawings, Live recordings, and voice notes. A comment can arrive before its voice note does.
- The Trash, and which comments are resolved
- Deleted videos and projects

Your name, settings, shortcuts, where each video file is, and unposted comments stay on each computer.

## Deleting

- A deleted comment goes to the Trash on every computer, and anyone can restore it.
- A deleted video or project is removed with its comments on every computer. This cannot be undone.
- Relua never deletes a video file you put in your Relua folder yourself.

## When the Relua folder is not there

If the cloud drive is signed out, starting, or offline, Relua says "Your Relua folder cannot be found. Changes stay on this device until it is back." Keep working. Your changes are written to the folder when it is back.

## Share with other people

Share your Relua folder with your cloud drive's sharing, and each person points their **Relua folder** to it. Anyone with the folder can delete a video or a project for everyone. To send a review once, [export a file](/share/export-import/) or send a [share link](/share/links/).

## What is in the folder

One directory per project, holding small `.json` files, a hidden `.voice` folder with voice notes, and any videos you copied in. A hidden `.relua` folder marks it as a Relua folder. Do not rename or edit these files. Renaming a project or a video in Relua does not rename its directory or file.

Relua's [data folder](/reference/data/) is something else. Never put it in a cloud drive.
