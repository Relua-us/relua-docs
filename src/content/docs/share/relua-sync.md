---
title: Sync with Relua
description: Keep a project in step across your devices and with the people you invite, end-to-end encrypted.
sidebar:
  order: 3
---

Relua sync keeps a project on Relua's servers, so your own devices and the people you invite stay in step, videos included. Everything is encrypted on your computer first. Relua cannot read synced projects.

Syncing a project needs a paid plan. Joining one needs an account, but no plan.

## Cloud drive or Relua sync?

- **A cloud drive** is free. Put your Relua folder in iCloud Drive, Google Drive, or OneDrive, and it carries the folder between your own computers. See [Sync with a cloud drive](/share/sync/).
- **Relua sync** is for working on a project with other people. It needs no cloud drive, and Relua cannot read what it stores.

## Plans

| Plan | Price | Storage | People per synced project |
| --- | --- | --- | --- |
| **Relua Share** | $5 a month or $48 a year | 25 GB | Up to 3, besides you |
| **Relua Share Plus** | $10 a month or $96 a year | 100 GB | Up to 10, besides you |

Both plans include [share links](/share/links/). Storage is one allowance for your share links and the projects you sync. What other people add to your project counts against your storage. For bigger teams, write to [support@relua.us](mailto:support@relua.us).

Buy, change, or cancel a plan at [relua.us/account](https://relua.us/account). The app shows your plan but does not sell one, and the iPad and iPhone app has no link to it, so open that address in a browser. For a full refund, email [support@relua.us](mailto:support@relua.us) within 14 days of a payment.

## Turn it on

1. Sign in under **Settings › Account** with the account that has the plan.
2. Open the project's **…** menu on the **Projects** screen, or choose **Sync** in the project's heading.
3. Choose **Sync this project**.

Without a plan, the dialog says so. On a computer, **See plans** opens [relua.us/account](https://relua.us/account).

Once it is on, the dialog and the project show its state: Synced, Syncing…, Offline, Plan ended, Storage full, Signed out, or Could not sync. For the owner, the dialog also shows the storage used, such as "3.2 GB of 25 GB".

The project must be in a Relua folder, as every library is from Relua 0.2.0 on. Relua keeps the project's videos in its folder so they are carried. A video you left where it was is copied in, which takes disk space.

## Invite people

1. Open the project's **Sync** dialog.
2. Type the person's email address.
3. Choose **Can view and reply** or **Can edit**.
4. Choose **Invite**. Relua emails them the project's link.

Anyone joining needs both an invitation and this link: the invitation goes to their account's email address. To send the link yourself, choose **Copy link**.

The list shows each person as Invited until they join, then Joined. At your plan's limit, Relua says so. Relua Share Plus allows more people.

## What each person can do

| | Can view and reply | Can edit |
| --- | --- | --- |
| Watch, comment, reply, draw, and record voice notes | Yes | Yes |
| Trash and restore their own comments | Yes | Yes |
| Trash and restore other people's comments | No | Yes |
| Add, rename, move, or delete videos | No | Yes |
| Rename the project, and change its folders | No | Yes |
| Invite or remove people, and stop syncing | No | No, only the owner |

A new person can view and reply until you choose otherwise. To change it later, pick the other choice under their address in the **Sync** dialog. It takes effect the next time their app syncs.

Someone who can view and reply is not offered the other actions, and Relua's servers refuse a video they try to add, replace, or delete.

## Join a project

1. Under **Settings › Account**, sign in with the email address you were invited at.
2. On the **Projects** screen, choose **Import from link** (the link button), paste the link, and choose **Import**.
3. Relua shows the project and who shared it. Choose **Join**.

The project appears in your library and fills in as its files download.

A project you were invited to but have not joined on this device is listed under **Shared with you** on the **Projects** screen, with "Paste its link to join". Select it to open **Import from link**.

## Use it on another device

1. On the first computer, open the project's **Sync** dialog and choose **Copy link**.
2. On the other device, sign in under **Settings › Account** with the same account.
3. Choose **Import from link** on the **Projects** screen, paste the link, choose **Import**, then **Join**.

Your own devices do not count toward the people on the project.

## What stays in step

- The project, its folders, and renames
- Videos
- Comments, replies, drawings, Live recordings, and voice notes
- The Trash

Your name, appearance, shortcuts, and unposted comments stay on each device.

## Remove a person, leave, or stop

- **Remove:** in the **Sync** dialog, the owner chooses **Remove** beside a person. Someone you remove keeps what they already downloaded but gets nothing new.
- **Leave project:** a member chooses **Leave project** in the **Sync** dialog, then confirms. They stop getting changes. The project stays on their device.
- **Stop syncing:** the owner chooses **Stop syncing**, then confirms. Relua deletes its copy and the people you invited stop getting changes. Everyone keeps their own copy.

## When a plan ends

If you cancel, your plan runs to the end of the period you paid for. If a renewal payment fails, your plan keeps working while the payment is retried, and **Settings › Account** says the payment did not go through.

When the plan does end, the owner's synced projects become read-only. Changes no longer reach anyone, and the **Sync** dialog says on which day the project is deleted from Relua's servers, 30 days later. The copies on people's devices stay, so nothing you have is lost. Subscribe again within the 30 days and the projects sync as before.

## How it stays private

Relua encrypts each project on your device with AES-256 before it uploads. The key travels only in the project's link, so Relua's servers store data they cannot read: videos, comments, voice notes, the project's title, and file names.

An emailed invitation is the exception. To send it, Relua's servers and email provider handle the person's address, your name, the project's title, and the link with its key. We keep only the time it was sent.

We can see the owner's and members' email addresses and what each person may do, how big each synced project is, how many files it has, when it changed, and what kind each file is: the project's own file, a video's notes, a voice recording, or a video.

Anyone who has the link and an invitation can open the project, so send the link the way you would send the videos themselves.
