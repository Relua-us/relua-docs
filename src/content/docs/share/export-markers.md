---
title: Export markers
description: Export a video's comments as markers for DaVinci Resolve (EDL), Final Cut Pro (FCPXML), or Premiere Pro's marker table (CSV).
sidebar:
  order: 4
---

Markers put your comments in an editing program's timeline, each on its frame. The file is made on your computer, and nothing is sent anywhere. You can make one on a Mac or on Windows. It needs Relua Pro.

## Export markers

1. Choose **Export** in the folder.
2. Tick the videos.
3. In **Export as**, choose **Markers**.
4. Choose **EDL**, **CSV**, or **FCPXML**.
5. Choose **Export**. For one video, pick the file to save. For several, pick a folder: each video with comments gets its own file there. If one video cannot be exported, the export stops there and names it.

Without Relua Pro, **Markers** is off, with **Pro** on it.

## What a marker holds

- One marker for each comment and its replies, on the comment's frame.
- The name of the person who commented, and their words.
- The replies, after it in the same marker.
- Comments on the same frame share one marker.
- Comments in the Trash are left out.

## EDL for DaVinci Resolve

In the Media Pool, right-click the timeline and choose **Timelines › Import › Timeline Markers from EDL**, then pick the file.

For each marker to land on its frame, the timeline must:

- Start at 01:00:00:00, Resolve's default
- Have the video's frame rate
- Have the video at its start

Open comments are blue, resolved ones green.

## FCPXML for Final Cut Pro

Choose **File › Import › XML** and pick the file. It brings in an event with the video as a clip, and the comments as to-do markers on it. Resolved comments are ticked.

The clip points at Relua's own copy of the video on the computer that exported it, so import the file on that computer.

## CSV for Premiere Pro's marker table

The CSV is the table Premiere Pro's own **File › Export › Markers** writes, separated by tabs: Marker Name, Description, In, Out, Duration, and Marker Type. Premiere Pro has no way to import markers of its own, so open the CSV in a spreadsheet, or in an extension that reads that table.

A name or comment that begins with `=`, `+`, `-` or `@` has an apostrophe before it, so a spreadsheet never runs it as a formula.
