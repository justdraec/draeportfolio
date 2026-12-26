/** The workflows shown in the Automations opening. Positions follow the real Make.com and n8n layouts. */
export type StepIcon =
  | "airtable" | "ai" | "text" | "call" | "email" | "web" | "wait" | "split" | "list" | "values" | "gmail" | "slack"
  | "webhook" | "outlook" | "memory" | "stop" | "alert" | "booked" | "inbox";

/** Brand colour behind each tool's icon. */
export const STEP_COLOR: Record<StepIcon, string> = {
  airtable: "#18a8e8", ai: "#10a37f", text: "#f0624b", call: "#0077db", email: "#0077db", web: "#0077db", wait: "#9b7fe0",
  split: "#5f9e2b", list: "#5f9e2b", values: "#9b7fe0", gmail: "#e04a3a", slack: "#4a154b", webhook: "#c73a63",
  outlook: "#0f6cbd", memory: "#1c1c28", stop: "#1c1c28", alert: "#111111", booked: "#0c8f53", inbox: "#0c8f53",
};

export interface FlowStep {
  icon: StepIcon;
  x: number;
  y: number;
  /** What happens here, in plain words. Steps without one pass by quickly. */
  says?: string;
}

export interface AutomationFlow {
  key: string;
  shape: "circle" | "square";
  steps: Record<string, FlowStep>;
  /** Pairs of step ids, joined by dots. */
  links: [string, string][];
  /** The steps this run goes through, in order. */
  path: string[];
  result: { icon: StepIcon; title: string; line: string };
}

const links = (pairs: string) => pairs.split(" ").map((p) => p.split(">") as [string, string]);

export const automationFlows: AutomationFlow[] = [
  {
    key: "lead-caller",
    shape: "circle",
    steps: {
      lead: { icon: "airtable", x: 133, y: 494, says: "A new lead comes in" },
      prepare: { icon: "ai", x: 307, y: 494, says: "AI gets the call ready" },
      tidy: { icon: "text", x: 482, y: 494 },
      call: { icon: "call", x: 656, y: 494, says: "It calls the lead" },
      wait: { icon: "wait", x: 830, y: 494, says: "Waits for the call to end" },
      read: { icon: "web", x: 1005, y: 494, says: "Reads how it went" },
      answered: { icon: "split", x: 1179, y: 494, says: "Did they answer?" },
      interested: { icon: "split", x: 1333, y: 307, says: "Are they interested?" },
      yes: { icon: "airtable", x: 1527, y: 232, says: "Yes. Saved for the team" },
      no: { icon: "airtable", x: 1527, y: 406 },
      missed: { icon: "split", x: 1332, y: 662 },
      followUp: { icon: "gmail", x: 1527, y: 581 },
      logged: { icon: "airtable", x: 1702, y: 581 },
      match: { icon: "text", x: 1527, y: 755 },
      team: { icon: "slack", x: 1702, y: 755 },
    },
    links: links(
      "lead>prepare prepare>tidy tidy>call call>wait wait>read read>answered answered>interested interested>yes interested>no answered>missed missed>followUp followUp>logged missed>match match>team",
    ),
    path: ["lead", "prepare", "tidy", "call", "wait", "read", "answered", "interested", "yes"],
    result: { icon: "call", title: "Lead called", line: "Interested, saved for the team" },
  },
  {
    key: "inbox-sorter",
    shape: "square",
    steps: {
      email: { icon: "outlook", x: 90, y: 300, says: "A new email arrives" },
      team: { icon: "split", x: 270, y: 300, says: "Is it from the team?" },
      skip: { icon: "stop", x: 400, y: 440 },
      clean: { icon: "ai", x: 450, y: 300, says: "Cleans up the text" },
      wait: { icon: "wait", x: 620, y: 300 },
      read: { icon: "ai", x: 800, y: 300, says: "AI reads what it needs" },
      past: { icon: "memory", x: 800, y: 470 },
      keep: { icon: "split", x: 990, y: 300, says: "Worth remembering?" },
      remember: { icon: "memory", x: 1150, y: 190, says: "Remembers it" },
      merge: { icon: "list", x: 1310, y: 300 },
      pick: { icon: "split", x: 1470, y: 300, says: "Picks a folder" },
      high: { icon: "outlook", x: 1660, y: 110, says: "High priority" },
      medium: { icon: "outlook", x: 1660, y: 240 },
      low: { icon: "outlook", x: 1660, y: 370 },
      least: { icon: "outlook", x: 1660, y: 500 },
    },
    links: links(
      "email>team team>skip team>clean clean>wait wait>read read>past read>keep keep>remember keep>merge remember>merge merge>pick pick>high pick>medium pick>low pick>least",
    ),
    path: ["email", "team", "clean", "wait", "read", "keep", "remember", "merge", "pick", "high"],
    result: { icon: "inbox", title: "Email sorted", line: "In the High priority folder" },
  },
  {
    key: "booking",
    shape: "circle",
    steps: {
      request: { icon: "webhook", x: 90, y: 500, says: "A buyer picks a time" },
      find: { icon: "airtable", x: 250, y: 500, says: "Finds their home" },
      open: { icon: "airtable", x: 410, y: 500 },
      hold: { icon: "airtable", x: 570, y: 500, says: "Holds the slot" },
      holdFailed: { icon: "alert", x: 730, y: 680 },
      details: { icon: "airtable", x: 730, y: 420 },
      values: { icon: "values", x: 890, y: 420 },
      each: { icon: "list", x: 1050, y: 420 },
      buyer: { icon: "airtable", x: 1210, y: 420 },
      tellBuyer: { icon: "email", x: 1370, y: 420, says: "Emails the buyer" },
      emailFailed: { icon: "alert", x: 1530, y: 620 },
      gather: { icon: "list", x: 1530, y: 340 },
      tellTeam: { icon: "email", x: 1690, y: 340, says: "Tells the team" },
      mark: { icon: "airtable", x: 1850, y: 260, says: "Marks it as sent" },
      reply: { icon: "webhook", x: 2010, y: 180, says: "Booked" },
    },
    links: links(
      "request>find find>open open>hold hold>holdFailed hold>details details>values values>each each>buyer buyer>tellBuyer tellBuyer>emailFailed tellBuyer>gather gather>tellTeam tellTeam>mark mark>reply",
    ),
    path: ["request", "find", "open", "hold", "details", "values", "each", "buyer", "tellBuyer", "gather", "tellTeam", "mark", "reply"],
    result: { icon: "booked", title: "Walkthrough booked", line: "Buyer and team both told" },
  },
];
