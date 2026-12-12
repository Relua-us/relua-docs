---
title: Share with a link
description: Send a project or a video as a private link that opens in a browser or in Relua, and read the comments people post on it.
sidebar:
  order: 2
---

A share link sends videos with their drawings, comments, voice notes, and Live recordings. Anyone with the link can watch in a browser and, if you allow it, comment there in words. Opening a link is free and needs no account. Making one needs an account, and an account is free.

## Plans

| | Free account | Relua Pro |
|---|---|---|
| Price | Free | $15 a month, or $120 a year |
| Open links at once | 1 | As many as fit in 100 GB |
| One link | Up to 500 MB | Up to 10 GB |
| A link works for | 7 days | 7 days, 30 days, or until revoked |
| Videos go as | 1080p copies | 1080p copies or originals |

Relua Pro also has larger [MP4 exports](/share/export-video/) with no mark, **Reel**, several MP4s at once, [markers](/share/export-markers/), and [Onion skin](/guides/review/#onion-skin). Everything else in Relua is free.

## Sign in

1. In Relua, open **Settings › Account** and choose **Sign in on relua.us**.
2. In the browser, sign in with your email and the code emailed to you. This makes your account if you have none.
3. Type the code Relua is showing into the page. See [Account](/reference/settings/#account).

For Relua Pro, go to [relua.us/account](https://relua.us/account), choose **Yearly** or **Monthly**, then **Get Relua Pro**.

## Create a link

1. Choose **Export** in the project, or from a project's or a video's **…** menu.
2. Tick the videos, then choose **Share link**.
3. Pick how long it works: **7 days**, **30 days**, or **Until revoked**. On a free account the last two are off and marked **Pro**.
4. Pick **1080p**, a smaller copy of each video that plays in any browser, or **Original**, each file as it is (Relua Pro).
5. Leave **Allow comments** ticked to let people comment from their browser, or clear it for a link that is only to watch.
6. To see who opens it, type their emails or names under **People (optional)**. Each person gets their own link.
7. Choose **Create link**. With **1080p**, Relua first says **Converting…**, then encrypts and uploads the videos and comments, showing the progress and estimated time left.
8. Copy the link and send it. Relua emails their links to the people you entered by email address, unless you clear **Email them the link**. **Email** beside a person sends it later.

The email comes from Relua with your name on it, and replies go to your account's email address.

## Open a link

- **In a browser:** open the link. A **1080p** link plays in any current browser. An **Original** link plays only if the browser can play that format; otherwise import it into Relua.
- **Comment in a browser:** if the link allows comments, pause on a frame, choose **Comment** or press <kbd>C</kbd>, type, and choose **Post**. Choose **Reply** on a card to answer. The first time you post, the page asks **Your name**. A browser takes words only: drawing, **Live**, and voice notes need Relua, and comments cannot be deleted or resolved there. Reload the page to see newer comments.
- **In Relua:** choose **Import project** where your projects are listed, or **Import** inside a project, and paste the link. A bar shows the download progress and estimated time left. You can then reply and send your comments back as a file or a link of your own.

A **1080p** link brings the 1080p copies into Relua. Comments you add still belong to the sender's video. If you later add the original file to the same project with **Add video**, it takes the copy's place and keeps the comments.

## Read the comments in Relua

Comments posted on your link come into Relua on the original video, on their frame, under the name the person typed, when you are signed in on the computer that made the link. Relua checks for new comments when you open the video, when you return to the Relua window, and after you move a comment to the Trash.

They are then ordinary comments. Moving one to the Trash also takes it off the link. Comments you add after making a link are not in it: make a new link to send them.

In **Settings › Account**, each open link shows when it ends, how often it was opened, how many comments it holds, and when each person you named opened theirs. Clear **Comments** under a link made on this computer to stop it taking comments; tick it to take them again. **Revoke** stops a link now. [relua.us/account](https://relua.us/account) lists your links too.

Relua tells people apart only by the link they use: a forwarded link counts as the person you gave it to.

## How it stays private

Relua encrypts the videos, comments, voice notes, titles, and names under **People (optional)** on your computer with AES-256 before it uploads them. The key is the part of the link after `#`, which browsers never send to a server, so we store data we cannot read. A comment posted from a browser is encrypted in the browser the same way.

To email a link, Relua's servers and email provider handle the address, your name, the title, and the link with its key while the email is sent. We keep only when it was sent. Clear **Email them the link** to keep a link from passing through us.

Anyone with the whole link can open it, read its comments, and post to it if it allows comments, so send it as you would send the video.

We see your account email and plan, how big each share is, when it was made and ends, when it was opened, and when a comment arrived and its size. For one day we keep a scrambled form of the IP address a comment came from, only to limit posting.

## Limits

- Up to 50 people on one link.
- A comment from a browser holds up to 4000 characters, and a link takes up to 1000 of them. One address can post up to 10 a minute to one link, and 300 a day in all.
- When a link ends or you revoke it, nobody can open it or post to it, and its files are deleted from our servers. Relua still brings in what was posted before, the next time you open the video.
- When Relua Pro ends, your account is a free one again. Your open links keep working for 7 more days, or until their own end if that is sooner.

## Cancel

Choose **Manage plan** on [relua.us/account](https://relua.us/account), or **Manage** in **Settings › Account**. Your plan runs to the end of the period you paid for, and payments are not refunded.

To close your account, choose **Delete account** on the same page and type DELETE. It deletes the account, ends its links, and ends the plan at once.
