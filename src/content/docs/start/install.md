---
title: Install Relua
description: Download and install Relua on Mac or Windows.
sidebar:
  order: 1
---

Relua is free and needs no account. Only [share links](/share/links/) and [Relua sync](/share/relua-sync/) need one.

## What you need

- macOS 14 or later, or
- Windows 10 version 2004 or later.

## Download

Go to the [download page](https://relua.us/download). It picks your version when it can. Otherwise choose one:

| Computer | Download | File |
| --- | --- | --- |
| Mac with Apple silicon | **Apple silicon** | `Relua-macos-arm64.dmg` |
| Mac with an Intel processor | **Intel x64** | `Relua-macos-x64.dmg` |
| Windows PC with an Intel or AMD processor | **Intel / AMD x64** | `Relua-windows-x64-setup.exe` |
| Windows PC with an ARM processor | **ARM64** | `Relua-windows-arm64-setup.exe` |

- **Mac:** open the Apple menu › **About This Mac**. **Chip** means Apple silicon. **Processor** means Intel.
- **Windows:** open **Settings** › **System** › **About** and read **System type**: x64-based or ARM-based.

## Install on a Mac

1. Open the `.dmg`.
2. Drag Relua to Applications.
3. Open Relua from Applications.

:::note
Keep Relua in Applications. It can only update itself from there.
:::

## Install on Windows

1. Run the setup file.
2. If you see **Windows protected your PC**, choose **More info**, then **Run anyway**. The installer is signed, but Windows can show this for an app that is new to it.
3. Finish the installer. Relua is then in the Start menu.

No administrator password is needed.

## First launch

Relua opens on **Projects**. A project is the folder on your computer that holds your folders, videos, and comments. Choose one:

- **New project:** type a **Name** and **Your name**, which shows on your comments in this project. The **Location** starts as the folder `Relua` in your home folder. Choose **Change** to pick another place. Choose **Create**.
- **Shared with you:** if someone invited you to a synced project, sign in and accept it. See [Sync with Relua](/share/relua-sync/#join-a-project-shared-with-you).
- **Open existing:** if you already have a project, or a Relua folder from an earlier version, pick it.

A project you open or accept for the first time asks **Your name in** that project. Change it later in **Settings** › **Profile**.

To use Relua on more than one computer, put the project in a cloud drive. See [Sync with a cloud drive](/share/sync/).

Next: [Your first review](/start/first-review/).

## Uninstall

- **Mac:** drag Relua from Applications to the Trash. The [data folder](/reference/data/) stays.
- **Windows:** open **Settings** › **Apps** › **Installed apps** and remove **Relua**. It asks **Also delete Relua's settings, drafts, and library copies of your videos from this computer?** **No**, the default, keeps them. **Yes** empties the [data folder](/reference/data/).

Your projects always stay. To remove them too, delete each project's folder, and the data folder if it is still there.
