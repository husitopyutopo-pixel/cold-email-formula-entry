// Cold email formula entry: deterministic, no input, no dependencies.
// Gate: UTF-8 text, 1-1000 characters, non-blank, at /output/entry.txt.
// Revision: added a 60-second pre-send checklist and a sign-off line,
// tightened the CTA to two concrete times so replying takes one word,
// and kept every bracket fillable from a prospect's public profile.
// Structure stays Subjects / Opener / Email / CTA / Follow-up, so a
// rep can copy the whole block, fill brackets, and delete the labels.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "SUBJECTS (pick one)",
  "1. [Name], quick idea for [Company]",
  "2. [Company]: [specific result] in [timeframe]",
  "3. Saw [trigger] at [Company] — worth a look?",
  "4. 15 min to cut [pain] at [Company]?",
  "",
  "OPENER",
  "Hi [Name] — saw [Company] [trigger: hiring / launched X / opened Y]. Teams at that stage usually run into [pain].",
  "",
  "EMAIL",
  "We help [role/team] get [specific result] without [usual cost or hassle]. [Similar customer] saw [number]% [improvement] in [timeframe] by [one-line how].",
  "",
  "CTA",
  "Open to 15 min Thu 10:00 or 14:00? I'll show exactly how it'd work for [Company]; if it's not relevant, I'll close the loop.",
  "— [Your name], [Title]",
  "",
  "FOLLOW-UP (send 3 days later)",
  "Bumping this, [Name] — want the 2-min breakdown instead, or is [pain] not a priority this quarter? Either answer works.",
  "",
  "BEFORE SENDING (60 seconds)",
  "Fill every [bracket], keep one subject, delete these labels, send Tue–Thu morning. No bracket left means it's ready.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");
