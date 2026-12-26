import type { Milestone, MilestoneShot } from "@/data/appMilestones";

const shot = (name: string, width: number, height: number, caption: string): MilestoneShot => ({
  src: `/assets/automations/${name}.webp`,
  width,
  height,
  caption,
});

/**
 * The Automations chapters, grouped by theme. Only the booking flow has dated versions, so the rest
 * carry no date. Images are cropped copies with client names and addresses removed.
 */
export const automationsMilestones: Milestone[] = [
  {
    date: "",
    title: "A homebuilder's paperwork",
    line: "Buyers get every letter and update on time, and nobody has to remember to send it.",
    shots: [
      shot("settlement-letter", 1600, 571, "Settlement letter"),
      shot("onboarding", 1600, 831, "Welcome a new buyer"),
      shot("ten-day-call", 1487, 886, "Ten days to go"),
      shot("settlement-day", 1145, 890, "Settlement day"),
    ],
  },
  {
    date: "May 2026",
    title: "A booking flow that grew",
    line: "It started small, then learned to turn away double bookings.",
    shots: [
      shot("booking-3", 1414, 420, "Finished booking flow"),
      shot("booking-1", 1416, 643, "First version"),
      shot("booking-2", 1415, 503, "Second version"),
    ],
  },
  {
    date: "",
    title: "Reminders and daily lists",
    line: "Buyers get a reminder two days and one day before. The team and trades get their lists.",
    shots: [
      shot("reminder-24h", 1420, 405, "One day before"),
      shot("reminder-48h", 1600, 266, "Two days before"),
      shot("run-sheet", 1422, 351, "The team's list for the day"),
      shot("trade-emails", 1417, 187, "Jobs for each trade"),
    ],
  },
  {
    date: "",
    title: "Checks from the job site",
    line: "One tap logs a passed check. Another tap undoes it.",
    shots: [
      shot("defect-undo", 968, 808, "Undo a check"),
      shot("defect-pass", 1261, 660, "Log a passed check"),
      shot("mark-complete", 1411, 882, "Walkthrough finished"),
    ],
  },
  {
    date: "",
    title: "Finding and calling leads",
    line: "One calls new leads, one finds businesses, one finds jobs worth chasing.",
    shots: [
      shot("voice-agent", 1600, 677, "AI voice caller"),
      shot("lead-scraper", 1600, 415, "Business finder"),
      shot("job-finder", 1150, 760, "Job finder"),
    ],
  },
  {
    date: "",
    title: "An inbox that sorts itself",
    line: "AI reads each email and moves it to the right folder.",
    shots: [
      shot("inbox", 1706, 527, "Inbox sorter"),
    ],
  },
];
