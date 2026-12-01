---
title: Sync with Relua
description: Keep a project in step across your devices and with the people you invite, end-to-end encrypted.
sidebar:
  order: 3
---

Relua sync keeps a whole project on Relua's servers, with every folder and video in it, so your own devices and the people you invite stay in step. Everything is encrypted on your device first. Relua cannot read synced projects.

Syncing a project needs a paid plan. Opening one that is shared with you needs an account, but no plan.

## Cloud drive or Relua sync?

- **A cloud drive** is free. Put a project in iCloud Drive, Google Drive, or OneDrive, and it carries the project between your own computers. See [Sync with a cloud drive](/share/sync/).
- **Relua sync** is for working on a project with other people. It needs no cloud drive, and Relua cannot read what it stores.

## Plans

| Plan | Price | Synced projects | Storage | People per synced project |
| --- | --- | --- | --- | --- |
| **Relua+** | $5 a month or $48 a year | Up to 2 | 25 GB | Up to 3, besides you |
| **Relua+ Pro** | $10 a month or $96 a year | Up to 5 | 100 GB | Up to 10, besides you |

Both plans include [share links](/share/links/). Storage is one allowance for your share links and the projects you sync. What other people add to your project counts against your storage. For bigger teams, write to [support@relua.us](mailto:support@relua.us).

Buy, change, or cancel a plan at [relua.us/account](https://relua.us/account). The app shows your plan but does not sell one. **Manage on relua.us** in **Settings › Account** opens that page. For a full refund, email [support@relua.us](mailto:support@relua.us) within 14 days of a payment.

**Delete account** on that page deletes your account for good, with your share links and the synced projects you own, and ends your plan at once.

## Make a synced project

A project syncs from the day you make it. This can’t be changed after the project is made. To sync an existing project, make a new synced project, export the folders you want from the old project, and import them into it.

1. Sign in under **Settings › Account** with the account that has the plan.
2. Choose the project's name in the title bar, then **Manage projects**, then **New project**.
3. Type a **Name**, pick a **Location**, and type **Your name** in that project.
4. Where Relua asks where the project is kept, choose **Synced with Relua**. It shows how many of your plan's synced projects are used, such as "0 of 2 synced projects". **On this device** uploads nothing.
5. Choose **Create**.

Relua asks where the project is kept only when you are signed in with a plan. If you already sync as many projects as your plan allows, Relua says so.

A synced project shows its state beside the project's name in the title bar: Synced, Syncing…, Offline, Plan ended, Storage full, Signed out, or Could not sync. Choose it to open the project's people dialog. The same dialog is under the project's name menu as **People and sync**. For the owner, the dialog also shows the storage used, such as "3.2 GB of 25 GB".

In a synced project, every video's file is copied into the project so it is carried, and Relua does not ask whether to copy a video in. That takes disk space.

Everyone who uses the project needs Relua 0.2.2 or later. An older Relua cannot join a synced project. [Update Relua](/reference/updates/).

## Invite people

1. Choose the sync state beside the project's name, or **People and sync** in the project's name menu.
2. Type the person's email address.
3. Choose **View and reply** or **Edit**.
4. Choose **Invite**. Relua emails them.

The list under **People** shows each person as **Invited** until they join, then **Joined**. At your plan's limit, Relua says so. Relua+ Pro allows more people.

## What each person can do

| | View and reply | Edit |
| --- | --- | --- |
| Watch, comment, reply, draw, and record voice notes | Yes | Yes |
| Trash and restore their own comments | Yes | Yes |
| Trash and restore other people's comments | No | Yes |
| Add, rename, move, or delete videos | No | Yes |
| Add, rename, or delete folders | No | Yes |
| Invite or remove people, and stop syncing | No | No, only the owner |

To change what someone can do, pick the other choice beside them under **People**. It takes effect the next time their app syncs.

Someone who can view and reply is not offered the other actions, and Relua's servers refuse a video they try to add, replace, or delete.

Deleting a folder in a synced project removes it for everyone the project is synced with.

## Join a project shared with you

1. Install Relua, or [update it](/reference/updates/) to 0.2.2 or later.
2. Under **Settings › Account**, sign in with the email address the invitation was sent to. A free account is enough.
3. Open the **Projects** screen: choose the project's name in the title bar, then **Manage projects**. When an invitation is waiting, the screen shows it, such as "1 invitation", with **View**, and so does the project's name menu.
4. Choose **Shared with you**. The project is listed as "From name@example.com". Its name shows once it has opened.
5. Pick where it is kept under **Location**, and choose **Accept**. **Decline** turns the invitation down.

Relua gets the project's key from a device that already has the project, and the project opens by itself. Nobody copies or pastes anything. Once it is open, Relua asks **Your name in** *project name* once, offering the name you used last. The project fills in as its files download.

If the row says **Waiting for a device that has this project**, see [below](#waiting-for-a-device-that-has-this-project).

## Use it on another device

1. On the other device, sign in under **Settings › Account** with the same account.
2. Choose the project's name in the title bar, then **Manage projects**, then **Shared with you**.
3. The project is listed as **Your synced project**. Pick a **Location** and choose **Open**.

It opens once the first device has had Relua open. Your own devices do not count toward the people on the project.

## Leave or delete from Shared with you

In **Shared with you**:

- **Leave** takes you out of someone else's project.
- **Delete** deletes your own project from Relua's servers, for you and everyone you invited, so it no longer counts toward your plan.

Both ask once.

## Waiting for a device that has this project

The key comes from a device that already has the project, and none of them has Relua open right now.

1. On a computer that already has the project, usually the owner's, open Relua, signed in, and leave it open for a minute.
2. Make sure everyone uses Relua 0.2.2 or later. An older Relua cannot hand over the key.

The project then opens by itself.

## What stays in step

- Every folder in the project, and renames
- Videos
- Comments, replies, drawings, Live recordings, and voice notes
- The Trash

Your name, appearance, shortcuts, and unposted comments stay on each device.

## Remove a person, leave, or stop

- **Remove:** under **People**, the owner chooses **Remove** beside a person, then confirms. Someone you remove keeps what they already downloaded but gets nothing new.
- **Leave project:** someone invited chooses **Leave project** in **People and sync**, then confirms. They stop getting changes. The project stays on their device.
- **Stop syncing:** the owner chooses **Stop syncing**, then confirms. Relua deletes its copy and the people you invited stop getting changes. The project stays on your device as an ordinary project, and everyone keeps their own copy.

## When a plan ends

If you cancel, your plan runs to the end of the period you paid for. If a renewal payment fails, your plan keeps working while the payment is retried, and **Settings › Account** says the payment did not go through.

When the plan does end, the owner's synced projects become read-only. Changes no longer reach anyone, and **People and sync** says on which day the project is deleted from Relua's servers, 30 days later. The copies on people's devices stay, so nothing you have is lost. Subscribe again within the 30 days and the projects sync as before.

## How it stays private

Relua encrypts each project on your device with AES-256 before it uploads. The key is handed over from a device that already has the project, and Relua's servers never hold it, so they store data they cannot read: videos, comments, voice notes, the names of the project and its folders, and file names.

An emailed invitation is the exception. To send it, Relua's servers and email provider handle the person's address, your name, and the project's title. We keep only the time it was sent.

We can see the owner's and members' email addresses and what each person may do, how big each synced project is, how many files it has, when it changed, and what kind each file is: a folder's own file, a video's notes, a voice recording, or a video.
