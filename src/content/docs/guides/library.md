---
title: Projects, folders, and videos
description: Add, organize, find, move, and delete videos.
sidebar:
  order: 1
---

A project holds folders. Folders hold videos, and other folders. On disk a project is a folder on your computer, and each of its top-level folders is a directory inside it.

## The title bar

The title bar shows where you are: the Relua mark, the project's name ▾, then the folders and the video you have open.

- The Relua mark goes back to the list of the project's folders.
- The project's name opens a menu with the projects on this device. The open one is ticked. Below them, **Manage projects** opens the **Projects** screen, where you make a project or open one.
- A folder's name opens a menu with the project's folders, ending in **New folder** and **All folders**. Choose a folder to open it. Choosing the folder you are in takes you from a video back to that folder.

Right-click a row of these menus, or a name in the title bar, for its options (Control-click on a Mac, press and hold on iPad and iPhone).

## Projects

**Manage projects** opens the **Projects** screen, which is also what you see the first time you open Relua. It has two buttons:

- **New project:** type a **Name**, pick a **Location**, and type **Your name**, your name in that project. On a Mac or a Windows PC the location starts as the folder `Relua` in your home folder. Choose **Change** to pick another place. On an iPad or iPhone, you choose the place. Choose **Create**.
- **Open existing:** pick a project folder that is already on disk, such as one in a [cloud drive](/share/sync/) or one made by an earlier version of Relua, which called it a Relua folder.

Below the buttons is the list of projects on this device and where each is on disk. Choose a project to open it. The × takes a project off the list. Its files stay where they are, and **Open existing** brings it back.

Your name is kept per project. The first time you open a project, Relua asks **Your name in** *project name*, offering the name you used last. To change it later, open the project and go to **Settings › Profile**.

## Folders

The Relua mark shows the project's folders.

- **New folder:** <kbd>⌘</kbd><kbd>N</kbd> on Mac, <kbd>Ctrl</kbd><kbd>N</kbd> on Windows. Names can be up to 100 characters.
- A folder's **…** menu has **Rename**, **Export**, and **Delete**.
- Right-click a folder or a video (Control-click on a Mac, press and hold on iPad and iPhone) for the same options as its **…** menu.
- **Import folder** brings in an exported folder or a share link. See [Share a review](/share/export-import/).
- Open one of the first nine folders with <kbd>⌘</kbd><kbd>1</kbd> to <kbd>⌘</kbd><kbd>9</kbd> on Mac, <kbd>Ctrl</kbd><kbd>1</kbd> to <kbd>Ctrl</kbd><kbd>9</kbd> on Windows.

### Folders inside a folder

Relua does not make folders inside a folder, but ones made by an earlier version still work. A folder inside a folder holds videos only.

Its **…** menu has **Rename** and **Remove folder**. Removing it keeps its videos. They go back to the folder it was in.

Inside a folder, **Import video** brings in an exported video or a share link. See [Share a review](/share/export-import/).

## Add a video

1. Open the folder the videos go in.
2. Choose **Add video** (<kbd>⌘</kbd><kbd>O</kbd> on Mac, <kbd>Ctrl</kbd><kbd>O</kbd> on Windows).
3. Pick one file, or several.
4. Relua asks whether to copy the video into the project. Choose **Copy** or **Leave it where it is**. For several videos it asks once, with **Copy** or **Leave them where they are**. See [Where the videos are](/share/sync/#where-the-videos-are).

While a file is copied, the bottom right says "Adding video…". One video opens for review. Several show together in the folder, and the status line counts them as they go in, such as "Adding videos… 2 of 5". If a file cannot be added, the others still are, and a message names it.

- Drag and drop isn't supported.
- Adding the same file to a folder twice reuses the video already there.
- Relua never changes your original file.

File types:

- **Mac:** `.mp4`, `.mov`, `.m4v`
- **Windows:** `.mp4`, `.mov`, `.m4v`, `.avi`, `.wmv`, `.mkv`, `.webm`. Whether a file plays depends on the formats Windows can decode.

## Search

Use **Search folders** above the project's folders, or **Search videos and folders** inside a folder.

## Sort videos

Inside a folder, the **Name** / **Last opened** control beside the search field sorts the videos by name or by when you last opened them on this computer. Relua remembers the choice. Folders stay where they are.

## Rename a video

Open the video's **…** menu and choose **Rename**, type the new name, and choose **Save**. On the review screen, right-click a video in the video menu (press and hold on iPad and iPhone) for its options: **Rename**, **Move**, **Export**, **Copy into project**, and **Delete**. The new name reaches every computer that uses the project. Only the name in Relua changes. The video's file keeps its own name.

## Move a video

Open the video's **…** menu and choose **Move**. Pick a folder inside it, or the folder's own name for its top level. **Move** shows only when the video's folder has folders inside it.

## Switch between videos

Click the video's name in the title bar to switch to another video in the folder, or to add one. The menu also lists videos in the folders inside it. Click the Relua mark to go back to the project's folders.

- Previous or next video: <kbd>⌥</kbd><kbd>↑</kbd> or <kbd>⌥</kbd><kbd>↓</kbd> on Mac, <kbd>Alt</kbd><kbd>↑</kbd> or <kbd>Alt</kbd><kbd>↓</kbd> on Windows.
- Previous or next folder: <kbd>⌘</kbd><kbd>⌥</kbd><kbd>↑</kbd> or <kbd>⌘</kbd><kbd>⌥</kbd><kbd>↓</kbd> on Mac, <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>↑</kbd> or <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>↓</kbd> on Windows.

## Delete a video or folder

Choose **Delete** from its **…** menu. Relua asks first.

From the keyboard, <kbd>⌘</kbd><kbd>Delete</kbd> on Mac, <kbd>Ctrl</kbd><kbd>Backspace</kbd> on Windows deletes a video. Add <kbd>Shift</kbd> to delete a folder.

:::caution
Deleting is permanent and removes the comments too, on every computer that uses the project. It doesn't go to the Trash. [Export it](/share/export-import/) first if you might want it back.
:::
