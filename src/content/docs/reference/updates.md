---
title: Updates
description: How Relua checks for and installs new versions.
sidebar:
  order: 4
---

Relua checks GitHub for a new version when it opens and every 12 hours while open. A dot on the Settings gear means one is available.

## Install an update

At the bottom of any Settings tab:

1. Choose **Check for updates**. If you are up to date, it says **No updates available.**
2. Choose **Update**. It shows **Downloading** with a percentage, then **Verifying…**.
3. Choose **Restart to update** when it suits you. Relua saves your drafts and settings first.

Before installing, Relua verifies the update's checksum and code signatures — Apple Developer ID notarization on a Mac, and Azure Trusted Signing signatures plus the signed integrity manifest on Windows.

**View release** means no download fits your computer. It opens the release page.

## If it does not update

- **Could not reach GitHub. Check your connection and try again.** Check that you are online, then choose **Retry**.
- **Move Relua to Applications and open the installed app before updating.** On a Mac, quit Relua, drag it into Applications, open it from there, and update again.
