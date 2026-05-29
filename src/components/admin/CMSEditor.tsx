import { useState, useEffect } from "react";
import { useSiteContent, useUpsertContent } from "@/hooks/useSiteContent";
import { useToast } from "@/hooks/use-toast";
import { ChevronDown, Save, Loader2 } from "lucide-react";
import ImageUpload from "./ImageUpload";

/* ── Section wrapper with collapsible ── */
const CMSSection = ({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 bg-card hover:bg-muted/30 transition-colors text-left"
      >
        <span className="text-sm font-semibold uppercase tracking-wider text-foreground">{title}</span>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="p-5 border-t border-border space-y-4">{children}</div>}
    </div>
  );
};

const Field = ({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) => (
  <div>
    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">{label}</label>
    {multiline ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-y"
      />
    ) : (
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
      />
    )}
  </div>
);

const SaveButton = ({ onClick, saving }: { onClick: () => void; saving: boolean }) => (
  <button
    onClick={onClick}
    disabled={saving}
    className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider hover:brightness-90 transition-all disabled:opacity-50"
  >
    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
    {saving ? "Saving..." : "Save"}
  </button>
);

/* ── Hero Editor ── */
const HeroEditor = () => {
  const { getContent } = useSiteContent();
  const upsert = useUpsertContent();
  const { toast } = useToast();

  const [tagline, setTagline] = useState("");
  const [titleLine1, setTitleLine1] = useState("");
  const [titleLine2, setTitleLine2] = useState("");
  const [bio, setBio] = useState("");
  const [cta1, setCta1] = useState("");
  const [cta2, setCta2] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");

  useEffect(() => {
    setTagline(getContent("hero", "tagline", "Building Automation Workflows Since — Y:2025"));
    setTitleLine1(getContent("hero", "title_line1", "AUTOMATION"));
    setTitleLine2(getContent("hero", "title_line2", "SPECIALIST"));
    setBio(getContent("hero", "bio", "I'm Drae Cabatit - an AI automation specialist building intelligent workflows and agentic systems that transform manual processes into scalable operations."));
    setCta1(getContent("hero", "cta1", "See My Work"));
    setCta2(getContent("hero", "cta2", "Get In Touch"));
    setPhotoUrl(getContent("hero", "photo_url", ""));
  }, [getContent]);

  const save = () => {
    upsert.mutate(
      [
        { section: "hero", key: "tagline", value: tagline },
        { section: "hero", key: "title_line1", value: titleLine1 },
        { section: "hero", key: "title_line2", value: titleLine2 },
        { section: "hero", key: "bio", value: bio },
        { section: "hero", key: "cta1", value: cta1 },
        { section: "hero", key: "cta2", value: cta2 },
        { section: "hero", key: "photo_url", value: photoUrl },
      ],
      { onSuccess: () => toast({ title: "Saved", description: "Hero content updated." }) }
    );
  };

  return (
    <CMSSection title="Hero" defaultOpen>
      <ImageUpload label="Profile Photo" value={photoUrl} onChange={setPhotoUrl} storagePath="hero/photo" />
      <Field label="Tagline" value={tagline} onChange={setTagline} />
      <Field label="Title Line 1" value={titleLine1} onChange={setTitleLine1} />
      <Field label="Title Line 2" value={titleLine2} onChange={setTitleLine2} />
      <Field label="Bio Paragraph" value={bio} onChange={setBio} multiline />
      <div className="grid grid-cols-2 gap-4">
        <Field label="CTA Button 1" value={cta1} onChange={setCta1} />
        <Field label="CTA Button 2" value={cta2} onChange={setCta2} />
      </div>
      <SaveButton onClick={save} saving={upsert.isPending} />
    </CMSSection>
  );
};

/* ── Process Editor ── */
const ProcessEditor = () => {
  const { getContent } = useSiteContent();
  const upsert = useUpsertContent();
  const { toast } = useToast();

  const [heading, setHeading] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [steps, setSteps] = useState<{ title: string; description: string }[]>([]);
  const [deliverables, setDeliverables] = useState("");

  useEffect(() => {
    setHeading(getContent("process", "heading", "Done-for-You Automation in 3 Steps"));
    setSubtitle(getContent("process", "subtitle", "A straightforward process designed for busy SMB owners who want results, not complexity."));
    setSteps(
      getContent("process", "steps", [
        { title: "Map Your Process", description: "A 30–45 minute call where I learn your current workflow, tools, and bottlenecks. We identify the highest-impact automation opportunity for your business." },
        { title: "Design & Build in n8n / Make", description: "I design and implement a production-ready workflow in n8n or Make.com that automates the process, integrating with your existing tools wherever possible." },
        { title: "Test, Refine & Hand-off", description: "We test with real data, handle edge cases, and I hand over full documentation: workflow diagram, scenario docs, and a Loom walkthrough so your team can manage it independently." },
      ])
    );
    setDeliverables(getContent("process", "deliverables", "Workflow diagram · Scenario/flow documentation · Loom walkthrough · Clear next steps"));
  }, [getContent]);

  const updateStep = (i: number, field: "title" | "description", val: string) => {
    setSteps((prev) => prev.map((s, idx) => (idx === i ? { ...s, [field]: val } : s)));
  };

  const save = () => {
    upsert.mutate(
      [
        { section: "process", key: "heading", value: heading },
        { section: "process", key: "subtitle", value: subtitle },
        { section: "process", key: "steps", value: steps },
        { section: "process", key: "deliverables", value: deliverables },
      ],
      { onSuccess: () => toast({ title: "Saved", description: "Process content updated." }) }
    );
  };

  return (
    <CMSSection title="Process">
      <Field label="Heading" value={heading} onChange={setHeading} />
      <Field label="Subtitle" value={subtitle} onChange={setSubtitle} multiline />
      {steps.map((step, i) => (
        <div key={i} className="border border-border/50 rounded-lg p-4 space-y-3">
          <p className="text-xs font-bold text-muted-foreground">Step {i + 1}</p>
          <Field label="Title" value={step.title} onChange={(v) => updateStep(i, "title", v)} />
          <Field label="Description" value={step.description} onChange={(v) => updateStep(i, "description", v)} multiline />
        </div>
      ))}
      <Field label="Deliverables Text" value={deliverables} onChange={setDeliverables} />
      <SaveButton onClick={save} saving={upsert.isPending} />
    </CMSSection>
  );
};

/* ── Projects Editor ── */
const ProjectsEditor = () => {
  const { getContent } = useSiteContent();
  const upsert = useUpsertContent();
  const { toast } = useToast();

  const defaultProjects = [
    { id: "opportunity-surfacer", tag: "Lead Gen · Recruitment", title: "Opportunity Surfacer RAG Agent", impact: "Hours of daily research → fully automated pipeline", client: "", challenge: "", logic: "", solution: [] as string[], result: "", techPills: ["n8n", "Apify", "Pinecone", "OpenAI", "Sheets"], workflowImage: "" },
    { id: "smart-inbox", tag: "Operations · Communication", title: "Smart Inbox Manager", impact: "3+ hrs/day → under 30 min · 25 hrs/week saved", client: "", challenge: "", logic: "", solution: [] as string[], result: "", techPills: ["n8n", "Outlook", "OpenAI", "RAG"], workflowImage: "" },
    { id: "client-portal", tag: "Client Portal · Real Estate", title: "Buyer & Homeowner Portal", impact: "Manual buyer updates → a 24/7 self-serve portal", client: "", challenge: "", logic: "", solution: [] as string[], result: "", techPills: ["Softr", "Airtable", "Make", "Resend"], workflowImage: "" },
    { id: "claude-ops", tag: "AI Delivery System · Claude Code", title: "Claude Code AI Ops Layer", impact: "Hours of delivery overhead → single commands", client: "", challenge: "", logic: "", solution: [] as string[], result: "", techPills: ["Claude Code", "Make", "Airtable", "Notion"], workflowImage: "" },
    { id: "settlement-journey", tag: "Settlement Automation · Make.com", title: "Settlement Journey Automation", impact: "Manual settlement coordination → hands-off pipeline", client: "", challenge: "", logic: "", solution: [] as string[], result: "", techPills: ["Make", "Airtable", "Resend"], workflowImage: "" },
    { id: "walkthrough-coordination", tag: "Scheduling Automation · Make.com", title: "Walkthrough & Trade Coordination", impact: "Manual booking & reminders → a self-running scheduler", client: "", challenge: "", logic: "", solution: [] as string[], result: "", techPills: ["Make", "Airtable", "Resend"], workflowImage: "" },
    { id: "handover-defects", tag: "Post-Handover Automation · Make.com", title: "Handover, Defects & Onboarding", impact: "Ad-hoc post-handover tracking → defined automated flows", client: "", challenge: "", logic: "", solution: [] as string[], result: "", techPills: ["Make", "Airtable", "Resend"], workflowImage: "" },
  ];

  const [projects, setProjects] = useState(defaultProjects);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    const stored = getContent("projects", "list", null as any);
    if (stored && Array.isArray(stored)) setProjects(stored);
  }, [getContent]);

  const update = (i: number, field: string, val: any) => {
    setProjects((prev) => prev.map((p, idx) => (idx === i ? { ...p, [field]: val } : p)));
  };

  const save = () => {
    upsert.mutate(
      [{ section: "projects", key: "list", value: projects }],
      { onSuccess: () => toast({ title: "Saved", description: "Projects updated." }) }
    );
  };

  return (
    <CMSSection title="Projects">
      {projects.map((p, i) => (
        <div key={p.id} className="border border-border/50 rounded-lg overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-muted/20 hover:bg-muted/40 transition-colors text-left"
          >
            <span className="text-sm font-medium text-foreground">{p.title || `Project ${i + 1}`}</span>
            <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${expanded === i ? "rotate-180" : ""}`} />
          </button>
          {expanded === i && (
            <div className="p-4 space-y-3">
              <ImageUpload label="Workflow Image" value={p.workflowImage || ""} onChange={(v) => update(i, "workflowImage", v)} storagePath={`projects/${p.id}`} />
              <Field label="Title" value={p.title} onChange={(v) => update(i, "title", v)} />
              <Field label="Tag" value={p.tag} onChange={(v) => update(i, "tag", v)} />
              <Field label="Impact" value={p.impact} onChange={(v) => update(i, "impact", v)} />
              <Field label="Client" value={p.client} onChange={(v) => update(i, "client", v)} multiline />
              <Field label="Logic" value={p.logic || ""} onChange={(v) => update(i, "logic", v)} multiline />
              <Field label="Problem" value={p.challenge} onChange={(v) => update(i, "challenge", v)} multiline />
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Solution Steps (one per line)</label>
                <textarea
                  value={(p.solution || []).join("\n\n")}
                  onChange={(e) => update(i, "solution", e.target.value.split("\n\n").filter(Boolean))}
                  rows={6}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-y"
                />
              </div>
              <Field label="Result" value={p.result} onChange={(v) => update(i, "result", v)} multiline />
              <Field label="Tech Pills (comma-separated)" value={(p.techPills || []).join(", ")} onChange={(v) => update(i, "techPills", v.split(",").map((s) => s.trim()).filter(Boolean))} />
            </div>
          )}
        </div>
      ))}
      <SaveButton onClick={save} saving={upsert.isPending} />
    </CMSSection>
  );
};

/* ── About Editor ── */
const AboutEditor = () => {
  const { getContent } = useSiteContent();
  const upsert = useUpsertContent();
  const { toast } = useToast();

  const [shortBio, setShortBio] = useState("");
  const [sections, setSections] = useState<{ heading: string; text: string }[]>([]);
  const [socialLinks, setSocialLinks] = useState({ instagram: "", linkedin: "", github: "", upwork: "" });
  const [photoUrl, setPhotoUrl] = useState("");
  const [poweredByLabel, setPoweredByLabel] = useState("");
  const [poweredByLogoUrl, setPoweredByLogoUrl] = useState("");

  useEffect(() => {
    setShortBio(getContent("about", "short_bio", "I came from HR and social media, two worlds built entirely on repetitive, manual tasks. When I discovered I could automate those same tasks with AI, I stopped just doing the work and started building the systems that do it. Now I wire up n8n workflows, connect AI APIs, and ship automation that actually runs in production for real businesses."));
    setSections(
      getContent("about", "sections", [
        { heading: "How It Started", text: "I didn't come from engineering. I studied Human Resource Management and did social media management for a while after — and both are pure repetitive work if you do them the traditional way. I was good at it, but I kept thinking: there has to be a better way to do this.\n\nThen I stumbled into AI automation. I don't even remember exactly what I watched or read first, but the moment I saw a workflow do something I used to spend hours on, I couldn't stop. I stayed up late just figuring out how things connected — not because I had to, but because I wanted to." },
        { heading: "How I Learned", text: "I didn't take a course and follow a curriculum. I learned by building. My first real project was a mess: broken connections, bad JSON, logic that only made sense in my head. But I fixed it, and when it finally ran, I understood things no tutorial could teach me.\n\nI rebuilt workflows from scratch whenever I got stuck, debugged until 3 AM, and documented my failures so I wouldn't repeat them. Every project added a new layer — Apify for scraping, Pinecone and RAG for memory, OpenAI for reasoning, VAPI for voice, Supabase and Airtable for data, n8n and Make.com for orchestration. Then I moved into Claude Code, building custom AI agents and full web apps, and shipped an entire client portal end to end. Piece by piece, I built a real skill set out of real problems." },
        { heading: "Why I Love This", text: "What got me hooked wasn't the tech. It was the outcome. A business owner telling me they got 25 hours a week back because of something I built. A workflow qualifying a hundred leads overnight without a human touching it. A portal that quietly shows every customer exactly where they stand while everyone sleeps. That feeling of building something that genuinely works is what keeps me going.\n\nI'm still learning, and I look things up constantly. But what matters isn't memorizing syntax — it's knowing how to think through a problem and where to find the answer. That's what makes a builder, not a memorizer." },
        { heading: "What I'm Building Toward", text: "I want to be the person small and mid-sized businesses call when they're drowning in manual work and don't know where to start with AI — not a consultant who gives advice, but a builder who delivers systems that run on their own.\n\nNow I'm going deeper into agentic AI and Claude Code — not just single workflows, but whole operating layers: agents that build, verify, document, and run the work themselves. Every project is another proof point that this is real, that I can deliver, and that AI automation isn't a buzzword. It's how the best small teams are going to operate." },
      ])
    );
    setSocialLinks(
      getContent("about", "social_links", { instagram: "#", linkedin: "https://www.linkedin.com/in/audrey-james-cabatit-252453240/", github: "#", upwork: "#" })
    );
    setPhotoUrl(getContent("about", "photo_url", ""));
    setPoweredByLabel(getContent("about", "powered_by_label", "Powered By"));
    setPoweredByLogoUrl(getContent("about", "powered_by_logo_url", ""));
  }, [getContent]);

  const updateSection = (i: number, field: "heading" | "text", val: string) => {
    setSections((prev) => prev.map((s, idx) => (idx === i ? { ...s, [field]: val } : s)));
  };

  const save = () => {
    upsert.mutate(
      [
        { section: "about", key: "short_bio", value: shortBio },
        { section: "about", key: "sections", value: sections },
        { section: "about", key: "social_links", value: socialLinks },
        { section: "about", key: "photo_url", value: photoUrl },
        { section: "about", key: "powered_by_label", value: poweredByLabel },
        { section: "about", key: "powered_by_logo_url", value: poweredByLogoUrl },
      ],
      { onSuccess: () => toast({ title: "Saved", description: "About content updated." }) }
    );
  };

  return (
    <CMSSection title="About">
      <ImageUpload label="About Photo" value={photoUrl} onChange={setPhotoUrl} storagePath="about/photo" />
      <Field label="Short Bio" value={shortBio} onChange={setShortBio} multiline />
      {sections.map((s, i) => (
        <div key={i} className="border border-border/50 rounded-lg p-4 space-y-3">
          <Field label={`Section ${i + 1} Heading`} value={s.heading} onChange={(v) => updateSection(i, "heading", v)} />
          <Field label={`Section ${i + 1} Text`} value={s.text} onChange={(v) => updateSection(i, "text", v)} multiline />
        </div>
      ))}
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Social Links</p>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Instagram URL" value={socialLinks.instagram} onChange={(v) => setSocialLinks({ ...socialLinks, instagram: v })} />
        <Field label="LinkedIn URL" value={socialLinks.linkedin} onChange={(v) => setSocialLinks({ ...socialLinks, linkedin: v })} />
        <Field label="GitHub URL" value={socialLinks.github} onChange={(v) => setSocialLinks({ ...socialLinks, github: v })} />
        <Field label="Upwork URL" value={socialLinks.upwork} onChange={(v) => setSocialLinks({ ...socialLinks, upwork: v })} />
      </div>
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Powered By</p>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Label" value={poweredByLabel} onChange={setPoweredByLabel} />
        <Field label="Logo URL (leave blank for default)" value={poweredByLogoUrl} onChange={setPoweredByLogoUrl} />
      </div>
      <ImageUpload label="Powered By Logo" value={poweredByLogoUrl} onChange={setPoweredByLogoUrl} storagePath="about/powered-by-logo" />
      <SaveButton onClick={save} saving={upsert.isPending} />
    </CMSSection>
  );
};

/* ── Contact Editor ── */
const ContactEditor = () => {
  const { getContent } = useSiteContent();
  const upsert = useUpsertContent();
  const { toast } = useToast();

  const [intro, setIntro] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [linkedinLabel, setLinkedinLabel] = useState("");

  useEffect(() => {
    setIntro(getContent("contact", "intro", "Looking to start a project or you need consultation? Feel free to contact me."));
    setLocation(getContent("contact", "location", "Manila, Philippines"));
    setEmail(getContent("contact", "email", "draecabatit@gmail.com"));
    setLinkedinUrl(getContent("contact", "linkedin_url", "https://www.linkedin.com/in/audrey-james-cabatit-252453240/"));
    setLinkedinLabel(getContent("contact", "linkedin_label", "linkedin.com/in/drae"));
  }, [getContent]);

  const save = () => {
    upsert.mutate(
      [
        { section: "contact", key: "intro", value: intro },
        { section: "contact", key: "location", value: location },
        { section: "contact", key: "email", value: email },
        { section: "contact", key: "linkedin_url", value: linkedinUrl },
        { section: "contact", key: "linkedin_label", value: linkedinLabel },
      ],
      { onSuccess: () => toast({ title: "Saved", description: "Contact content updated." }) }
    );
  };

  return (
    <CMSSection title="Contact">
      <Field label="Intro Text" value={intro} onChange={setIntro} multiline />
      <Field label="Location" value={location} onChange={setLocation} />
      <Field label="Email" value={email} onChange={setEmail} />
      <Field label="LinkedIn URL" value={linkedinUrl} onChange={setLinkedinUrl} />
      <Field label="LinkedIn Label" value={linkedinLabel} onChange={setLinkedinLabel} />
      <SaveButton onClick={save} saving={upsert.isPending} />
    </CMSSection>
  );
};

/* ── Footer Editor ── */
const FooterEditor = () => {
  const { getContent } = useSiteContent();
  const upsert = useUpsertContent();
  const { toast } = useToast();

  const [copyright, setCopyright] = useState("");

  useEffect(() => {
    setCopyright(getContent("footer", "copyright", "© 2025 Drae Cabatit. All rights reserved."));
  }, [getContent]);

  const save = () => {
    upsert.mutate(
      [{ section: "footer", key: "copyright", value: copyright }],
      { onSuccess: () => toast({ title: "Saved", description: "Footer content updated." }) }
    );
  };

  return (
    <CMSSection title="Footer">
      <Field label="Copyright Text" value={copyright} onChange={setCopyright} />
      <SaveButton onClick={save} saving={upsert.isPending} />
    </CMSSection>
  );
};

/* ── Main CMS Editor ── */
const CMSEditor = () => {
  return (
    <div className="space-y-4">
      <HeroEditor />
      <ProcessEditor />
      <ProjectsEditor />
      <AboutEditor />
      <ContactEditor />
      <FooterEditor />
    </div>
  );
};

export default CMSEditor;
