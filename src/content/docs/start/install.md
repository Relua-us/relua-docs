---
title: Install Relua
description: Download and install Relua on Mac or Windows.
sidebar:
  order: 1
---

Relua is free and needs no account. Only [share links](/share/links/) need one.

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

- **Mac:** open the Apple menu › **About This Mac**. **Chip** means Apple silicon, **Processor** means Intel.
- **Windows:** open **Settings** › **System** › **About** and read **System type**.

## Install on a Mac

1. Open the `.dmg`.
2. Drag Relua to Applications.
3. Open Relua from Applications. Keep it there: Relua can only update itself from Applications.

Both the app and the `.dmg` are signed with Apple Developer ID and notarized by Apple.

## Install on Windows

1. Run the setup file. No administrator password is needed.
2. Finish the installer. Relua is then in the Start menu.

The Windows installer, app, updater scripts, and integrity manifest are completely signed via Azure Trusted Signing. If SmartScreen shows **Windows protected your PC** on a brand-new release, choose **More info**, then **Run anyway**.

## First launch

The first time Relua opens, choose where to keep your **Relua folder** (the folder `Relua` in your home folder by default; choose **Change** to pick another, such as one in a cloud drive) and type **Your name**, which shows on your comments. Choose **Continue**.

To use your Relua folder on more than one computer, see [Use Relua on two computers](/share/sync/).

Next: [Your first review](/start/first-review/).

## Uninstall

- **Mac:** drag Relua from Applications to the Trash. The [data folder](/reference/data/) stays.
- **Windows:** open **Settings** › **Apps** › **Installed apps** and remove **Relua**. It asks **Also delete Relua's settings, drafts, and library copies of your videos from this computer?** **No** keeps the [data folder](/reference/data/); **Yes** empties it.

Your Relua folder and its projects stay either way. To remove them, delete the Relua folder.
