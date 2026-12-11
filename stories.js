// ============================================================
//  YOUR CONTENT — edit this file.
//
//  STORIES   : your STAR stories, written once (short bullets you can
//              glance at mid-call). The two below are made-up examples:
//              replace them with your own.
//  QUESTIONS : one per grid tile. Each points at a story by its key,
//              says which angle to lead with, and names a backup story.
//              Leave `story` empty and the tile shows grey until you
//              fill it in. The grid sorts itself A→Z.
// ============================================================

const LINKS = {
  cloud: "cloud-glossary.html",
  cyber: "cyber-glossary.html",
  resume: "resume.pdf", // drop your resume.pdf in this folder, or paste a URL (Google Drive, etc.)
};

const STORIES = {
  // ---- EXAMPLE: replace with your own ----
  outage: {
    num: "01", title: "Example: Weekend Outage Recovery", category: "Crisis & Execution",
    principles: ["Ownership", "Bias for Action", "Decisions w/ Incomplete Info"],
    s: ["Payment service went down on a Saturday",
        "On-call engineer was new; no runbook for this failure"],
    t: ["Restore service and keep customers informed"],
    a: ["Pulled in the 3 people who knew the system, split the investigation",
        "Rolled back the last deploy while root cause was still unclear",
        "Posted status updates every 30 min"],
    r: ["Service restored in 2 hours",
        "Wrote the runbook; next similar incident took 20 minutes"],
  },
  // ---- EXAMPLE: replace with your own ----
  onboarding: {
    num: "02", title: "Example: Rebuilt Team Onboarding", category: "Process Improvement",
    principles: ["Invent & Simplify", "Grew Others"],
    s: ["New hires took 6 weeks to ship their first change",
        "Docs were scattered and out of date"],
    t: ["Cut ramp-up time without adding meetings"],
    a: ["Interviewed the last 5 hires on where they got stuck",
        "Built a one-page checklist and a starter task",
        "Paired each new hire with a buddy for week one"],
    r: ["First change shipped in 2 weeks instead of 6",
        "Checklist adopted by 2 other teams"],
  },
  // Add more stories here: copy a block above and give it a new key.
};

const QUESTIONS = [
  { keyword: "Adapt", question: "Tell me about a time when you had to adapt to significant change.", story: "", backup: "", angle: "" },
  { keyword: "Conflict", question: "Tell me about a time when you had a conflict with a coworker or stakeholder.", story: "", backup: "", angle: "" },
  { keyword: "Customer", question: "Tell me about a time when you went above and beyond for a customer.", story: "", backup: "", angle: "" },
  { keyword: "Data-Driven", question: "Tell me about a time when you used data to make a decision.", story: "", backup: "", angle: "" },
  { keyword: "Deadline", question: "Tell me about a time when you had to meet a tight deadline.", story: "", backup: "", angle: "" },
  { keyword: "Difficult Problem", question: "Tell me about a time when you solved a difficult problem.", story: "", backup: "", angle: "" },
  { keyword: "Disagreed", question: "Tell me about a time when you disagreed with your manager or leadership.", story: "", backup: "", angle: "" },
  { keyword: "Failed", question: "Tell me about a time when you failed.", story: "", backup: "", angle: "" },
  { keyword: "Feedback", question: "Tell me about a time when you received critical feedback.", story: "", backup: "", angle: "" },
  { keyword: "Improved Process", question: "Tell me about a time when you improved a process.",
    story: "onboarding", backup: "", angle: "Ramp-up went from 6 weeks to 2 by asking new hires where they got stuck." },
  { keyword: "Influenced", question: "Tell me about a time when you influenced others without authority.", story: "", backup: "", angle: "" },
  { keyword: "Initiative", question: "Tell me about a time when you took initiative.", story: "", backup: "", angle: "" },
  { keyword: "Leadership", question: "Tell me about a time when you showed leadership.",
    story: "outage", backup: "onboarding", angle: "Took charge of a weekend outage; restored in 2 hours and wrote the runbook." },
  { keyword: "Learned Quickly", question: "Tell me about a time when you had to learn something new quickly.", story: "", backup: "", angle: "" },
  { keyword: "Limited Info", question: "Tell me about a time when you made a decision with limited information.", story: "", backup: "", angle: "" },
  { keyword: "Mentored", question: "Tell me about a time when you mentored or helped others grow.", story: "", backup: "", angle: "" },
  { keyword: "Mistake", question: "Tell me about a time when you made a mistake.", story: "", backup: "", angle: "" },
  { keyword: "Pressure", question: "Tell me about a time when you worked under pressure.", story: "", backup: "", angle: "" },
  { keyword: "Priorities", question: "Tell me about a time when you juggled competing priorities.", story: "", backup: "", angle: "" },
  { keyword: "Teamwork", question: "Tell me about a time when you worked on a team to achieve a goal.", story: "", backup: "", angle: "" },
];
