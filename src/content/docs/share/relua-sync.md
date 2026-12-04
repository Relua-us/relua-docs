---
title: Sync with Relua
description: Keep a project in step across your devices and with the people you invite, encrypted on your device first.
sidebar:
  order: 3
---

Relua sync keeps a whole project on Relua's servers, with every folder and video in it, so your own devices and the people you invite stay in step. Everything is encrypted on your device first, and you choose whether a synced project is Private, end-to-end encrypted with a passphrase that keeps even Relua out, or Standard.

Syncing a project needs a paid plan. Opening one that is shared with you needs an account, but no plan.

## Cloud drive or Relua sync?

- **A cloud drive** is free. Put a project in iCloud Drive, Google Drive, or OneDrive, and it carries the project between your own computers. See [Sync with a cloud drive](/share/sync/).
- **Relua sync** is for working on a project with other people. It needs no cloud drive.

## Plans

| Plan | Price | Synced projects | Storage | People per synced project |
| --- | --- | --- | --- | --- |
| **Relua+** | $5 a month or $48 a year | Up to 2 | 25 GB | Up to 3, besides you |
| **Relua+ Pro** | $10 a month or $96 a year | Up to 5 | 100 GB | Up to 10, besides you |

Both plans include [share links](/share/links/). Storage is one allowance for your share links and the projects you sync. What other people add to your project counts against your storage. For bigger teams, write to [support@relua.us](mailto:support@relua.us).

Buy, change, or cancel a plan at [relua.us/account](https://relua.us/account). The app shows your plan but does not sell one. **Manage on relua.us** in **Settings › Account** opens that page. A cancelled plan runs to the end of the period you paid for; payments are not refunded.

**Delete account** on that page deletes your account for good, with your share links and the synced projects you own, and ends your plan at once.

## Make a synced project

A project syncs from the day you make it. This can’t be changed after the project is made. To sync an existing project, make a new synced project, export the folders you want from the old project, and import them into it.

1. Sign in under **Settings › Account** with the account that has the plan.
2. Choose the project's name in the title bar, then **Manage projects**, then **New project**.
3. Type a **Name**, pick a **Location**, and type **Your name** in that project.
4. Under **Synced with Relua**, choose **Private** or **Standard** (see below). That line shows how many of your plan's synced projects are used, such as "0 of 2 synced projects". **On this device** uploads nothing.
5. For Private, type a passphrase of 8 or more characters in the field beside it. Keep it somewhere safe: Relua does not show it again.
6. Choose **Create**.

Relua asks where the project is kept only when you are signed in with a plan. If you already sync as many projects as your plan allows, **Private** and **Standard** cannot be chosen.

## Private or Standard

You choose when you make the project, and it stays that way.

| | Private | Standard |
| --- | --- | --- |
| To open it on a device | Type the project's passphrase, once | Nothing |
| Can Relua read it | Only its name. Everything in it is end-to-end encrypted | Yes. Relua uses the key only to open the project for you and the people you invite |
| If the passphrase is forgotten | Nobody new can open the project | No passphrase |

- **Private:** tell the passphrase to the people you invite, in person or in a message. Relua never has it, so Relua cannot send it, look it up, or reset it. A long phrase is safer than a short word.
- **Standard:** Relua keeps the project's key and hands it to each device, yours and the people's you invite.

A passphrase is chosen once. It cannot be changed, and Relua never shows it again. If it is forgotten, the devices that already have the project keep syncing, but no new device or person can open it: make a new synced project, export the folders you want from the old one, and import them into it.

A project synced with Relua 0.2.1 or earlier is Private with no passphrase yet. Its owner chooses **Set passphrase** in the project's people, once, before inviting anyone new or opening it on another device.

A synced project shows its state as a cloud beside the project's name in the title bar: a tick when everything is synced, two turning arrows while it syncs, and a red crossed-out cloud when it is offline or needs a look. The project's people, its sync choices and its state in words (Synced, Syncing…, Offline, Plan ended, Storage full, Signed out, or Could not sync) are in a dialog that opens from **Sync settings**, on the page that lists the project's folders. A right-click on the project's name offers **Sync settings** too. For the owner, the dialog also shows the storage used, such as "3.2 GB of 25 GB".

In a synced project, every video's file is copied into the project so it is carried, and Relua does not ask whether to copy a video in. That takes disk space.

While videos are coming to this device, one bar at the top of the project shows how much has arrived, such as **Downloading 1.2 GB of 3.6 GB**. You can keep working while it runs. Without a connection it says **Download paused**, and it carries on from the same place later.

A video someone else added shows **Not downloaded yet** until its file has arrived. Then you can open it; it does not open by itself. **Not uploaded yet** means the person who added it has not finished sending it: it uploads while their Relua is open and online.

To remove such a video without waiting for it, choose **Delete** from its **…** menu, or right-click it. It is deleted from Relua's servers for everyone on the project, with whatever of it had already downloaded here. You need to be the owner or have **Edit** access.

On a Mac or PC, closing Relua with a synced project open first sends what you changed. If that takes more than a moment, Relua shows **Finishing sync…**. **Cancel** keeps Relua open, and **Close now** closes it and sends the rest the next time it opens.

Everyone who uses the project needs Relua 0.2.2 or later. An older Relua cannot join a synced project. [Update Relua](/reference/updates/).

## Invite people

1. Choose **Sync settings** on the page that lists the project's folders.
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
3. Open the **Projects** screen: choose the project's name in the title bar, then **Manage projects**. When an invitation is waiting, the screen shows it, such as "1 invitation", with **View**.
4. Choose **Shared with you**. The project is listed by its name, with "From name@example.com" and **Private** or **Standard** under it. A project made before Relua 0.2.4 shows only who it is from until its owner has opened Relua 0.2.4.
5. **Location** says where it will be kept; **Change** picks another place. Choose **Accept**. **Decline** turns the invitation down.
6. For a Private project, type the passphrase the owner told you, and choose **Open**.

The project opens at once. Relua then asks **Your name in** *project name* once, offering the name you used last. The project fills in as its files download.

## Use it on another device

1. On the other device, sign in under **Settings › Account** with the same account.
2. Choose the project's name in the title bar, then **Manage projects**, then **Open existing**.
3. Your synced projects that are not on this device are listed by name. Choose **Open** beside the one you want. **Location** says where it will be kept, and **Change** picks another place. For a Private project, type its passphrase.

A project made before Relua 0.2.4 is listed as **Your synced project** until you have opened Relua 0.2.4 on a device that has it.

Your own devices do not count toward the people on the project.

## Leave or delete a project that is not on this device

- **Leave**, in **Shared with you** or **Open existing**, takes you out of someone else's project.
- **Delete**, in **Open existing**, deletes your own project from Relua's servers, for you and everyone you invited, so it no longer counts toward your plan.

Both ask once.

## What stays in step

- Every folder in the project, and renames
- Videos
- Comments, replies, drawings, Live recordings, and voice notes
- The Trash

Your name, appearance, shortcuts, and unposted comments stay on each device.

## Remove a person, leave, or stop syncing

- **Remove:** under **People**, the owner chooses **Remove** beside a person, then confirms. Someone you remove keeps what they already downloaded but gets nothing new.
- **Leave project:** someone invited chooses **Leave project** in **Sync settings**, then confirms. They stop getting changes. The project stays on their device.
- **Stop syncing:** the owner right-clicks the project's name in the title bar, chooses **Stop syncing…**, then confirms. Relua deletes its copy and the people you invited stop getting changes. The project stays on your device as an ordinary project, and everyone keeps their own copy.

## When a plan ends

If you cancel, your plan runs to the end of the period you paid for. If a renewal payment fails, your plan keeps working while the payment is retried, and **Settings › Account** says the payment did not go through.

When the plan does end, the owner's synced projects become read-only. Changes no longer reach anyone, and **Sync settings** says on which day the project is deleted from Relua's servers, 30 days later. The copies on people's devices stay, so nothing you have is lost. Subscribe again within the 30 days and the projects sync as before.

## How it stays private

Relua encrypts each project on your device with AES-256 before it uploads: videos, comments, voice notes, the names of its folders, and file names. The project's own name is kept readable on Relua's servers, so it can be listed on your other devices and for the people you invite before they have opened it.

- **Private:** your app locks the project's key with your passphrase, and Relua's servers store only the locked key. They never get the passphrase, so they cannot read what is in the project. A short or easily guessed passphrase protects less.
- **Standard:** your app gives Relua's servers the key, sealed so only they can open it, and they pass it to each device of yours and of the people you invite. Relua is able to read a Standard project, and uses the key only to pass it to those devices.

To email an invitation, Relua's servers and email provider handle the person's address, your name, and the project's title. We keep only the time it was sent.

We can see the owner's and members' email addresses and what each person may do, how big each synced project is, how many files it has, when it changed, and what kind each file is: a folder's own file, a video's notes, a voice recording, or a video.
