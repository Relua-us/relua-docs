---
title: Export markers
description: Export a video's comments as markers for DaVinci Resolve (EDL), Final Cut Pro (FCPXML), or Premiere Pro's marker table (CSV).
sidebar:
  order: 4
---

Markers put your comments in an editing program's timeline, each on its frame. The file is made on your Mac or Windows PC, and nothing is sent anywhere. Markers need Relua Pro; without it, **Markers** is off, with **Pro** on it.

## Export markers

1. Choose **Export** in the project, or from a project's or a video's **…** menu.
2. Tick the videos.
3. Choose **Markers**, then **EDL**, **CSV**, or **FCPXML**.
4. Choose **Export**. For one video, pick where to save the file. For several, pick a folder: each video with comments gets its own file. If one video cannot be exported, the export stops there and names it.

Each comment with its replies is one marker on the comment's frame, with the author's name and the words. Comments on the same frame share one marker. Comments in the Trash are left out.

YouTube videos can export **EDL** and **CSV** markers using a 30 fps timebase. **FCPXML** stays disabled for YouTube videos because Final Cut Pro XML points at a local video file.

## EDL for DaVinci Resolve

In the Media Pool, right-click the timeline and choose **Timelines › Import › Timeline Markers from EDL**, then pick the file. For the markers to land on their frames, the timeline must start at 01:00:00:00 (Resolve's default), have the video's frame rate, and have the video at its start.

Open comments are blue, resolved ones green.

## FCPXML for Final Cut Pro

Choose **File › Import › XML** and pick the file. It brings in an event with the video as a clip and the comments as to-do markers on it. Resolved comments are ticked.

The clip points at Relua's own copy of the video on the computer that exported it, so import the file on that computer. **FCPXML** is disabled for YouTube videos.

## CSV for Premiere Pro's marker table

The CSV is the table Premiere Pro's own **File › Export › Markers** writes, separated by tabs: Marker Name, Description, In, Out, Duration, and Marker Type. Premiere Pro does not import it: open it in a spreadsheet. Its timecode counts from 00:00:00:00.

A cell that begins with `=`, `+`, `-`, or `@` (even after spaces or quotes) gets a leading apostrophe, so a spreadsheet never runs it as a formula.
