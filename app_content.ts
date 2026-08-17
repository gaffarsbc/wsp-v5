export type VisualKind =
  | "orbit"
  | "compass"
  | "architecture"
  | "community"
  | "process"
  | "value"
  | "knowledge"
  | "connection"
  | "foundation"
  | "reinforce"
  | "restructure"
  | "workflow"
  | "funding"
  | "leadership"
  | "expansion"
  | "continuity"
  | "shield";

export type Service = {
  key: string;
  title: string;
  verb: string;
  summary: string;
  promise: string;
  visual: VisualKind;
  capabilities: string[];
  signals: string[];
  engagements: string[];
  solutions: string[];
  deliverables: string[];
  outcomes: string[];
  faqs: Array<[string, string]>;
};

export type Resource = {
  key: string;
  type: string;
  title: string;
  summary: string;
  intro: string;
  points: Array<[string, string]>;
  reflection: string[];
};

export { SITE_URL, WSP_EMAIL } from "./config";

export const services: Service[] = [
  {
    key: "build",
    title: "Build",
    verb: "Start something new.",
    summary: "Move an idea from concept to a functioning organization, department, program or service line.",
    promise: "Build strong foundations. Move from idea to operating structure.",
    visual: "foundation",
    capabilities: ["Business and nonprofit formation guidance", "Mission, vision and organizational direction", "Governance and organizational structure", "Department and program development", "Policies, procedures and workflows", "Technology and administrative infrastructure", "Staffing models, roles and job descriptions", "Operational and launch readiness"],
    signals: ["You have the idea but not the operating structure", "A new department or service needs to be built", "Plans exist, but ownership and systems do not"],
    engagements: ["The Blueprint", "The Build", "Full Organizational Build"],
    solutions: ["Turn an early concept into an actionable organizational blueprint", "Connect mission, structure, staffing and systems before launch", "Coordinate the specialized resources required to establish operations"],
    deliverables: ["Organizational blueprint and implementation roadmap", "Governance, department and role structure", "Priority policies, workflows and launch-readiness plan"],
    outcomes: ["A clearer path from idea to operation", "Stronger foundational decisions", "Defined ownership and coordinated next steps"],
    faqs: [["Can WSP form the legal entity?", "WSP provides formation guidance and can coordinate qualified attorneys, CPAs and licensing professionals. Legal and regulated professional services remain with the appropriate provider."], ["Can WSP stay through implementation?", "Yes. Scope can include advisory, project delivery, implementation oversight or embedded leadership."], ["Is this only for startups?", "No. Build also applies to new departments, programs, service lines and locations inside established organizations."]],
  },
  {
    key: "strengthen",
    title: "Strengthen",
    verb: "Improve an existing organization.",
    summary: "Reinforce the systems, leadership capacity and infrastructure that support reliable performance.",
    promise: "Reinforce what works. Address the gaps limiting progress.",
    visual: "reinforce",
    capabilities: ["Organizational assessments", "Operational and workflow improvement", "Department development", "Workforce and leadership planning", "Administrative systems", "Performance management", "Technology improvements", "Funding diversification and capacity building"],
    signals: ["Growth has outpaced internal systems", "The founder is carrying too much", "The organization needs stronger management discipline"],
    engagements: ["Organizational Assessment", "Strategic Plan", "Department Buildout"],
    solutions: ["Identify the gaps between current performance and future needs", "Reinforce leadership, accountability and operational discipline", "Improve the infrastructure supporting delivery, growth and funding"],
    deliverables: ["Current-state assessment and priority map", "Capacity-building roadmap", "Department, role or performance-management design"],
    outcomes: ["More dependable execution", "Clearer leadership ownership", "Infrastructure aligned with the next stage"],
    faqs: [["Does strengthening require a complete redesign?", "Not necessarily. WSP identifies what should be retained, reinforced, simplified or redesigned."], ["Can one department be the focus?", "Yes. Engagements may address one function or the organization as a whole."], ["Will WSP help implement recommendations?", "Implementation support can be included when the scope calls for it."]],
  },
  {
    key: "restructure",
    title: "Restructure",
    verb: "Fix organizational or leadership problems.",
    summary: "Realign teams, roles, departments and operations around the organization’s current mission and reality.",
    promise: "Change the structure without losing sight of the mission.",
    visual: "restructure",
    capabilities: ["Organizational and department restructuring", "Leadership and workforce restructuring", "Operational redesign", "Founder-to-organization transition", "Governance improvement", "Turnaround and stabilization planning", "Accountability structures", "Change-management support"],
    signals: ["Operations are under pressure", "Leadership roles are unclear", "A transition, merger or growth phase requires a reset"],
    engagements: ["The Turnaround", "Organizational Blueprint", "Interim Leadership"],
    solutions: ["Stabilize priority operations before redesign begins", "Clarify decision rights, roles and reporting relationships", "Sequence structural change so implementation remains manageable"],
    deliverables: ["Stabilization and restructuring roadmap", "Future-state organizational design", "Transition, accountability and change-management plan"],
    outcomes: ["Reduced organizational friction", "Clearer accountability", "A structure aligned to present realities"],
    faqs: [["Is restructuring only for organizations in crisis?", "No. Restructuring can also prepare an organization for leadership transition, expansion or a new operating model."], ["Can the work remain confidential?", "Yes. Private engagement terms can be discussed for sensitive assignments."], ["Does WSP replace legal or HR counsel?", "No. WSP can coordinate the work while qualified professionals handle regulated advice."]],
  },
  {
    key: "optimize",
    title: "Optimize",
    verb: "Improve systems, technology and administration.",
    summary: "Reduce friction across workflows, documentation, technology, project coordination and execution.",
    promise: "Better systems create better capacity.",
    visual: "workflow",
    capabilities: ["Business process improvement", "Workflow design and process mapping", "Policies and SOP infrastructure", "Administrative and documentation systems", "Digital forms and e-signature workflows", "CRM and technology evaluation", "Project coordination", "Automation opportunities"],
    signals: ["Work is repeated or lost between teams", "Technology is fragmented", "Processes depend on one person’s memory"],
    engagements: ["Policies & SOP Infrastructure", "Digital Infrastructure", "Implementation Support"],
    solutions: ["Map how work moves through people, systems and decisions", "Remove unnecessary handoffs and administrative friction", "Create documentation and technology requirements that support consistency"],
    deliverables: ["Process maps and improvement priorities", "Policies, SOPs and workflow documentation", "Technology evaluation and implementation roadmap"],
    outcomes: ["Less operational friction", "More consistent execution", "Systems that support—not slow—the team"],
    faqs: [["Does WSP sell software?", "No. WSP evaluates needs and can help coordinate suitable technology providers without tying recommendations to one platform."], ["Can WSP improve an existing workflow?", "Yes. Optimization can focus on one high-friction process or a broader operating system."], ["Are implementation and training included?", "They may be included based on scope, users and technology requirements."]],
  },
  {
    key: "fund",
    title: "Fund",
    verb: "Connect strategy with resources.",
    summary: "Identify grants, contracts, loans, partnerships and revenue opportunities that fit the organization.",
    promise: "Connect strategy with the resources required to carry it forward.",
    visual: "funding",
    capabilities: ["Funding-readiness assessment", "Grant research, strategy and writing", "Government and private contracts", "Foundation and corporate partnerships", "Sponsorship and donor development", "Loans and financing opportunities", "Fee-for-service and consumer-pay models", "Revenue diversification and proposal development"],
    signals: ["Current revenue is too concentrated", "The organization is not ready for larger grants", "A program needs a practical funding path"],
    engagements: ["The Fund", "Funding Strategy", "Grant Proposal"],
    solutions: ["Assess whether infrastructure and evidence support the funding goal", "Prioritize realistic opportunities across grants, contracts and earned revenue", "Strengthen the strategy and materials behind competitive proposals"],
    deliverables: ["Funding-readiness assessment", "Opportunity and revenue strategy", "Proposal development or grant-readiness package"],
    outcomes: ["A more focused funding pipeline", "Better alignment between opportunity and capacity", "Stronger readiness for larger funding"],
    faqs: [["Does WSP charge a percentage of grant awards?", "No. Grant proposals are priced according to research, complexity, compliance and scope—not as a percentage of an award."], ["Does WSP guarantee funding?", "No ethical advisor can guarantee an award. WSP strengthens readiness, strategy and proposal quality."], ["Can grant writing be purchased separately?", "Yes. Proposal work may be scoped independently when the organization is ready."]],
  },
  {
    key: "lead",
    title: "Lead",
    verb: "Add executive capacity where it matters.",
    summary: "Provide executive advisory, fractional or interim leadership without an immediate permanent hire.",
    promise: "Leadership support when and where it matters.",
    visual: "leadership",
    capabilities: ["Executive and board-level advisory", "Fractional executive leadership", "Interim operational leadership", "Strategic decision support", "CEO and board alignment", "Leadership transition support", "Implementation oversight", "Project-based executive leadership"],
    signals: ["The organization needs leadership now", "A transition requires steady oversight", "Strategy needs an accountable implementation partner"],
    engagements: ["The Executive", "Fractional Leadership", "Interim Leadership"],
    solutions: ["Create decision capacity during transition or growth", "Connect strategy to accountable implementation", "Support founders, executives and boards through high-stakes decisions"],
    deliverables: ["Leadership priorities and decision cadence", "Implementation and accountability framework", "Transition, board or executive alignment support"],
    outcomes: ["More confident strategic decisions", "Clearer implementation ownership", "Executive capacity without an immediate permanent hire"],
    faqs: [["What is fractional leadership?", "Fractional leadership provides recurring executive capacity for a defined scope without a full-time appointment."], ["How is interim leadership different?", "Interim leadership typically carries more direct operating responsibility during a transition or defined period."], ["Can the engagement be private?", "Yes. WSP can discuss discreet, contract-based arrangements."]],
  },
  {
    key: "expand",
    title: "Expand",
    verb: "Launch the next stage of growth.",
    summary: "Develop new programs, departments, service lines, locations, markets and revenue streams.",
    promise: "Grow intentionally. Scale strategically.",
    visual: "expansion",
    capabilities: ["Program and service-line development", "Department creation", "Geographic and multi-location expansion", "Business development", "Strategic partnerships", "Staffing and budget models", "Implementation and launch management", "Growth infrastructure"],
    signals: ["A promising initiative needs an operating plan", "Expansion requires new capacity", "Growth is creating structural strain"],
    engagements: ["The Launch", "Program Development", "Expansion Strategy"],
    solutions: ["Test whether the opportunity fits strategy and capacity", "Design the operating, staffing and funding model for launch", "Coordinate implementation milestones across internal and external teams"],
    deliverables: ["Expansion or launch blueprint", "Staffing, budget and operating model", "Implementation roadmap and readiness review"],
    outcomes: ["More disciplined growth decisions", "A coordinated launch path", "Infrastructure prepared for expansion"],
    faqs: [["Can WSP help launch one new program?", "Yes. Expansion can focus on one program, service line, department, location or market."], ["Does WSP conduct market research?", "Relevant opportunity, stakeholder and operating analysis can be included based on scope."], ["Can vendors be coordinated?", "Yes. WSP can support identification, proposal comparison and service-provider coordination."]],
  },
  {
    key: "sustain",
    title: "Sustain",
    verb: "Build capacity that lasts.",
    summary: "Create the leadership, measurement, financial and operating infrastructure required for long-term stability.",
    promise: "Build beyond the immediate engagement.",
    visual: "continuity",
    capabilities: ["Long-term strategic and operating plans", "Financial and budget strategy", "Workforce and succession planning", "Leadership structures", "Performance metrics and KPIs", "Impact measurement and reporting", "Institutional knowledge transfer", "Organizational sustainability planning"],
    signals: ["Systems must survive leadership changes", "Results are not consistently measured", "Short-term gains need long-term infrastructure"],
    engagements: ["Strategic Plan", "Operating Plan", "Long-Term Partnership"],
    solutions: ["Convert short-term improvements into durable operating practices", "Build measurement and knowledge systems that outlast individuals", "Prepare leadership, workforce and resources for continuity"],
    deliverables: ["Sustainability and continuity roadmap", "Performance indicators and review cadence", "Succession, knowledge-transfer or operating plan"],
    outcomes: ["Stronger organizational continuity", "Better evidence for decisions", "Capacity that continues after the engagement"],
    faqs: [["Is Sustain a recurring retainer?", "It can be a defined project or a longer-term partnership, depending on what the organization must maintain."], ["Can WSP create performance metrics?", "Yes. Measures are developed around strategy, operations, impact and practical data availability."], ["Does this include succession planning?", "Workforce and leadership succession may be included when relevant to continuity."]],
  },
];

export const resources: Resource[] = [
  {
    key: "organizational-readiness-checklist",
    type: "Executive checklist",
    title: "Organizational Readiness Checklist",
    summary: "A practical review of strategy, structure, operations, leadership, funding and measurement before the next major move.",
    intro: "Use this checklist before launching a program, pursuing expansion, restructuring or making a major investment. It is a conversation starter—not a substitute for a full organizational assessment.",
    points: [["Strategic clarity", "Leaders can explain the priority, intended result, affected groups and tradeoffs in language the operating team can use."], ["Decision ownership", "A named person or governing group has authority to make decisions, resolve conflicts and accept the result."], ["Operating capacity", "Staffing, management attention, systems and workflows can absorb the additional demand without weakening essential work."], ["Financial readiness", "The organization understands startup and recurring costs, cash timing, funding assumptions and the consequences if revenue arrives late."], ["Risk and compliance", "Legal, regulatory, insurance, privacy, licensing and policy requirements have qualified owners and realistic timelines."], ["Measurement", "The organization has defined success indicators, data sources, review dates and the person responsible for using the evidence."]],
    reflection: ["Which assumption would create the greatest disruption if it proves wrong?", "What work must stop, change or receive more capacity before this initiative begins?", "Who has authority to make the next decision?"],
  },
  {
    key: "funding-readiness-checklist",
    type: "Funding tool",
    title: "Funding Readiness Checklist",
    summary: "A focused review of the infrastructure, evidence and discipline needed before pursuing larger grants or contracts.",
    intro: "Strong proposals begin before the writing. Review the organizational conditions that funders and contracting partners may expect to see.",
    points: [["Program definition", "The need, population, delivery model, activities and intended outcomes are specific enough to support a credible proposal."], ["Budget logic", "Personnel, operating and indirect costs connect to the work, and the organization understands how the program continues after the award."], ["Evidence", "Relevant results, demand, service data or community context can be documented without overstating what the organization knows."], ["Governance", "Required approvals, financial oversight, segregation of duties and grant-accountability responsibilities are understood."], ["Compliance", "Registrations, policies, insurance, recordkeeping and reporting capacity are in place or have funded implementation plans."], ["Delivery capacity", "The organization can recruit, supervise, deliver, document and measure the funded work within the proposed period."]],
    reflection: ["Is the opportunity aligned with the organization’s strategy or only with the availability of money?", "What evidence can be supplied now, and what still needs to be collected?", "Who will own compliance and reporting after an award?"],
  },
  {
    key: "when-to-restructure",
    type: "Strategic briefing",
    title: "When Is It Time to Restructure?",
    summary: "Signals that the current roles, departments or decision model no longer fit the organization’s reality.",
    intro: "Restructuring is not only a response to crisis. It can be a deliberate move when growth, leadership transition or a changed strategy makes the current design ineffective.",
    points: [["Decisions stall", "Authority is unclear, approvals move through unnecessary layers or routine decisions repeatedly return to one leader."], ["Work falls between teams", "Critical responsibilities have no durable owner, or handoffs depend on informal relationships rather than a defined process."], ["Growth creates friction", "New demand exposes gaps in management capacity, communication, technology, quality control or supervision."], ["Roles no longer match reality", "Job descriptions, reporting lines and titles do not reflect the decisions and work people actually perform."], ["Performance varies widely", "Departments use different standards, tools, definitions or accountability practices, making consistent delivery difficult."], ["Strategy changed", "The structure still supports an earlier mission, market, funding model or operating approach rather than the organization’s current direction."]],
    reflection: ["Is the problem primarily structural, leadership-related, procedural or a combination?", "What must remain stable while roles and reporting lines change?", "Which decision rights need to be explicit in the future structure?"],
  },
  {
    key: "fractional-vs-interim-leadership",
    type: "Leadership guide",
    title: "Fractional vs. Interim Executive Leadership",
    summary: "A concise guide to choosing recurring executive capacity or temporary operating leadership.",
    intro: "Both models add experienced leadership without an immediate permanent hire, but they solve different capacity problems.",
    points: [["Fractional leadership", "Ongoing, part-time executive capacity for a defined portfolio of priorities while permanent operating ownership remains inside the organization."], ["Interim leadership", "Temporary authority and direct operating responsibility during a vacancy, transition, turnaround or time-limited change."], ["Best fractional fit", "The team needs recurring strategic leadership, decision support and implementation oversight but does not require a full-time appointment."], ["Best interim fit", "The organization needs someone to step in, stabilize operations, make defined decisions and prepare the role or team for transition."], ["Scope question", "Define authority, time commitment, decision rights, access, internal reporting and matters reserved for the board or permanent executive."], ["Transition question", "Clarify how knowledge, relationships, open decisions, documentation and responsibilities will transfer at the end."]],
    reflection: ["Does the need require advice, recurring executive capacity or temporary operating authority?", "Which decisions may the external executive make independently?", "What conditions will show that the transition is complete?"],
  },
];

export const packages = [
  { name: "The Blueprint", price: "$2,500–$5,000", description: "Assessment, organizational analysis, strategic recommendations and an implementation roadmap.", includes: ["Leadership discovery", "Current-state analysis", "Prioritized roadmap"], separate: ["Hands-on implementation", "Third-party professional fees"] },
  { name: "The Build", price: "$5,000–$15,000+", description: "Establish the structure, departments, policies, systems, technology and workflows behind the organization.", includes: ["Infrastructure design", "Priority policies and workflows", "Implementation sequence"], separate: ["Legal or accounting work", "Software and vendor fees"] },
  { name: "The Launch", price: "$7,500–$25,000+", description: "Launch a new program, department, service line or human-services operation.", includes: ["Launch blueprint", "Staffing and operating model", "Readiness milestones"], separate: ["Ongoing program management", "Licensing and vendor fees"] },
  { name: "The Fund", price: "$3,500–$15,000+", description: "Funding assessment, opportunity identification, strategy, readiness and revenue planning.", includes: ["Readiness review", "Opportunity strategy", "Revenue roadmap"], separate: ["Grant proposals when appropriate", "Percentage-based compensation—never charged"] },
  { name: "The Executive", price: "$3,500–$15,000+/month", description: "Fractional or interim leadership, executive advisory and implementation oversight.", includes: ["Defined executive mandate", "Leadership cadence", "Decision and implementation support"], separate: ["Permanent executive placement", "Unrelated operating functions"] },
  { name: "The Turnaround", price: "$7,500–$30,000+", description: "Organizational assessment, stabilization, restructuring, implementation and leadership support.", includes: ["Rapid assessment", "Stabilization priorities", "Restructuring roadmap"], separate: ["Regulated professional advice", "Extended interim leadership"] },
];

export const navItems = [["About", "/about"], ["Services", "/services"], ["Who We Serve", "/who-we-serve"], ["How We Work", "/how-we-work"], ["Pricing", "/pricing"], ["Resources", "/resources"]] as const;
