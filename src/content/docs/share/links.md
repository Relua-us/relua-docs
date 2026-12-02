---
title: Share with a link
description: Send a folder or a video as a private link that opens in a browser or in Relua.
sidebar:
  order: 2
---

A share link sends a folder or a video. It carries the videos with their drawings, comments, voice notes, and Live recordings. Anyone with the link can watch in a browser, or import it into Relua to reply. A link stops working after 72 hours, or sooner if you choose.

Share links need a paid plan: **Relua+** ($5 a month or $48 a year) or **Relua+ Pro** ($10 a month or $96 a year). See [Plans](/share/relua-sync/#plans). Opening a link is free and needs no account. Everything else in Relua stays free.

## Set up

1. Go to [relua.us/account](https://relua.us/account), type your email, and enter the code we send you.
2. Choose a plan, monthly or yearly, and pay through Stripe.
3. In Relua, open **Settings › Account** and choose **Sign in on relua.us**. See [Account](/reference/settings/#account).

## Create a link

1. Choose **Export** in the folder, or from a video's **…** menu.
2. Tick the videos, then choose **Share link**. It only appears when you are signed in with a Relua+ or Relua+ Pro plan.
3. Pick how long the link works: 12, 24, 48, or 72 hours.
4. To see who opens it, type their emails or names under **People**. Each person gets their own link.
5. Choose **Create link**. Relua encrypts the videos and comments and uploads them.
6. Copy the link and send it yourself. Relua emails the people you entered as email addresses their links, unless you clear **Email them the link**.

The email comes from Relua with your name on it, and replies go to your account's email address. Choose **Email** beside a person afterwards to send theirs if you left the box clear.

## Open a link

- **In a browser:** open the link. The video plays with its comments, drawings, voice notes, and Live recordings. When more than one person commented, choose a name beside **Comments** to see only that person's comments and replies. Browsers cannot play every format. If the video does not play, import the link into Relua.
- **In Relua:** choose **Import folder** where the project's folders are listed, or **Import video** inside a folder, and paste the link. A link to one video goes into the open folder. From the project's folders, Relua asks **Import into** and lists your folders and **New folder**. It imports like an [exported file](/share/export-import/), so you can reply and send your comments back as a file, or as a link of your own with a plan.

## See who opened it

**Settings › Account** lists the links that still work, how many times each was opened, and when each person you named opened theirs. Choose **Revoke** to stop a link now.

Relua can only tell people apart by the link they use. A forwarded link counts as the person you gave it to.

## How it stays private

Relua encrypts everything on your computer with AES-256 before it uploads. The key is the part of the link after `#`. Browsers never send that part to a server, so we store data we cannot read. That covers the videos, comments, voice notes, titles, and the names you type under **People**.

An emailed link is the exception. To email someone their link, Relua's servers and email provider handle their address, your name, the title, and the link with its key while the email is sent. We keep only the time it was sent. Clear **Email them the link** to keep a link from passing through us.

Anyone who has the whole link can open it, so send it the way you would send the video itself.

We can see your account email and plan, how big each share is, when it was made and when it expires, and when a link was opened.

## Limits

- A link works for at most 72 hours. Then its files are deleted.
- One share can be up to 10 GB.
- Your active links count toward your plan's storage: 25 GB with Relua+, 100 GB with Relua+ Pro. [Synced projects](/share/relua-sync/) you own use the same storage.
- Up to 50 people on one share.

## Cancel

Choose **Manage plan** on [relua.us/account](https://relua.us/account). **Manage on relua.us** in **Settings › Account** takes you there. Your plan runs to the end of the period you paid for, and payments are not refunded. If you sync projects, see [When a plan ends](/share/relua-sync/#when-a-plan-ends).

To close your account for good, choose **Delete account** on the same page and type DELETE. It deletes the account, its share links, and the synced projects it owns, and ends the plan at once.
