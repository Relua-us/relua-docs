---
title: Share with a link
description: Send a folder or a video as a private link that opens in a browser or in Relua, and read the comments people post on it.
sidebar:
  order: 2
---

A share link sends a folder or a video. It carries the videos with their drawings, comments, voice notes, and Live recordings. Anyone with the link can watch in a browser and, if you allow it, comment there in words. They can also import it into Relua to draw, record, and send their comments back. A link works for 7 days. With Relua Pro it can work for 30 days, or until you revoke it.

Share links need an account, and an account is free. A free account has one open link at a time, of up to 500 MB. **Relua Pro** ($15 a month or $120 a year) has 100 GB for as many links as you like, each up to 10 GB. Opening a link is free and needs no account. Relua Pro also exports [MP4s](/share/export-video/) at a larger size, with no mark, as a **Reel**, and several at once, exports [markers](/share/export-markers/) for an editing program, and has [Onion skin](/guides/review/#onion-skin). Everything else in Relua stays free.

## Set up

1. In Relua, open **Settings › Account** and choose **Sign in on relua.us**.
2. In the browser, sign in with your email and the code we send you. That makes your account if you have none.
3. Type the code Relua is showing into the page. See [Account](/reference/settings/#account).

For Relua Pro, go to [relua.us/account](https://relua.us/account), choose **Yearly** or **Monthly**, then **Get Relua Pro**, and pay through Stripe.

## Create a link

1. Choose **Export** in the folder, or from a video's **…** menu.
2. Tick the videos, then choose **Share link**. If you are signed out, Relua says so and **Open Settings** takes you to sign in.
3. Pick how long the link works: **7 days**, **30 days**, or **Until revoked**. On a free account the last two are off and marked **Pro**. On a Mac or a Windows PC, **Upgrade to Pro** opens your account on relua.us.
4. Pick the quality: **1080p** or **Original**. **1080p** sends a smaller copy of each video that plays in any browser. **Original** sends each file as it is, and needs Relua Pro. On iPad and iPhone there is no choice: each file goes as it is.
5. Leave **Allow comments** ticked to let people comment from their browser, or clear it to make a link only to watch. It is ticked each time.
6. To see who opens it, type their emails or names under **People (optional)**. Each person gets their own link.
7. Choose **Create link**. With **1080p**, Relua first converts the videos and says **Converting…**. A video that already plays in a browser at 1080p or less is not converted. Then Relua encrypts the videos and comments and uploads them.
8. Copy the link and send it yourself. Relua emails the people you entered as email addresses their links, unless you clear **Email them the link**.

The email comes from Relua with your name on it, and replies go to your account's email address. Choose **Email** beside a person afterwards to send theirs if you left the box clear.

## Open a link

- **In a browser:** open the link. The video plays with its comments, drawings, voice notes, and Live recordings. A link made with **1080p** plays in any current browser. A link made with **Original** plays only if the browser can play that format. If the video does not play, import the link into Relua.
- **Comment in a browser:** if the link allows comments, pause on a frame, choose **Comment** in the drawing tools or press <kbd>C</kbd>, type, and choose **Post**. Choose **Reply** on a comment's card to answer it. No account is needed. The first time you post, the page asks **Your name**, which shows on your comments. The page keeps it only in that tab, so it asks again when you open the link again.
- **In Relua:** choose **Import folder** where the project's folders are listed, or **Import** inside a folder, and paste the link. A link to one video goes into the open folder. From the project's folders, Relua asks **Import into** and lists your folders and **New folder**. It imports like an [exported file](/share/export-import/), so you can reply and send your comments back as a file, or as a link of your own.

A link made with **1080p** brings the 1080p copies into Relua. A comment you add still belongs to the sender's video, so it shows there when you send it back. If you add the original file to the same folder later with **Add video**, it replaces the copy and keeps the comments.

In a browser you can only comment in words. A drawing tool, **Live**, and the microphone in the comment box say to open the link in Relua, with **Download** beside them. Comments cannot be deleted or resolved there. Others who open the link see your comments when their page opens: reload it to see newer ones. A link made without **Allow comments** is only to watch: a drawing tool, **Live**, or **Reply** says **To draw or reply, open this link in Relua.**

## Read the comments in Relua

Comments posted on your link come into your Relua on the original video, on the frame they were made on, under the name the person typed.

- Relua fetches them when you open the video, signed in, on the computer that made the link.
- **Check for comments**, at the top of the [comment list](/guides/comments/#the-comment-list), fetches them at once. It is there while the open video has an open link, made on this computer, that takes comments.
- After that they are ordinary comments: they are saved with the project, and you can reply to, resolve, and export them.
- Moving one to the Trash also takes it off the link, so people who open the link no longer see it.
- Comments you add after making a link do not appear in it. Make a new link to send them.

In **Settings › Account**, each open link says how many comments it holds, such as **Expires in 3 days · 3 comments**. Clear **Comments** under a link made on this computer and it stops taking comments: someone who tries to post reads **Comments are off for this link.** Tick it to take them again. What was already posted stays.

When a link ends or you revoke it, nobody can post to it or read it any more. Relua still takes in what was posted before, the next time you open the video.

## See who opened it

**Settings › Account** lists the links that still work, when each one ends, how many times each was opened, how many comments each holds, and when each person you named opened theirs. A link with no end reads **Until revoked**. Choose **Revoke** to stop a link now.

[relua.us/account](https://relua.us/account) lists your open links too, with their sizes and a **Revoke** button.

Relua can only tell people apart by the link they use. A forwarded link counts as the person you gave it to.

## How it stays private

Relua encrypts everything on your computer with AES-256 before it uploads. The key is the part of the link after `#`. Browsers never send that part to a server, so we store data we cannot read. That covers the videos, comments, voice notes, titles, and the names you type under **People (optional)**.

An emailed link is the exception. To email someone their link, Relua's servers and email provider handle their address, your name, the title, and the link with its key while the email is sent. We keep only the time it was sent. Clear **Email them the link** to keep a link from passing through us.

A comment posted from a browser is encrypted in the browser, with a key made from the link's key, before it is sent. We store it without being able to read its words, the name on it, or which video or moment it is about. We see that a comment arrived, when, and how big it is. For one day we keep a scrambled form of the IP address it came from, only to limit how many are posted.

Anyone who has the whole link can open it and read its comments, and can post to it if it allows comments, so send it the way you would send the video itself.

We can see your account email and plan, how big each share is, when it was made and when it expires, and when a link was opened.

## Limits

| | Free account | Relua Pro |
|---|---|---|
| Open links at once | 1 | As many as fit in 100 GB |
| One link | Up to 500 MB | Up to 10 GB |
| A link works for | 7 days | 7 days, 30 days, or until revoked |
| Videos go as | 1080p copies | 1080p copies or originals |
| Comments from browsers | Up to 1000 per link | Up to 1000 per link |

- When a link ends or you revoke it, its files are deleted from our servers.
- Up to 50 people on one share.
- A comment from a browser holds up to 4000 characters. One address can post up to 10 comments a minute to one link, and up to 300 a day in all.
- To make another link on a free account, wait for the open one to end or revoke it. Until then Relua says why the link was not made.
- When Relua Pro ends, your account is a free one again. The links you have open keep working for 7 more days, or until their own end if that is sooner.

## Cancel

Choose **Manage plan** on [relua.us/account](https://relua.us/account). **Manage** in **Settings › Account** takes you there. Your plan runs to the end of the period you paid for, and payments are not refunded.

To close your account for good, choose **Delete account** on the same page and type DELETE. It deletes the account, ends its share links, and ends the plan at once.
