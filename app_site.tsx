"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { navItems, packages, resources, Service, services, VisualKind } from "./content";
import { BrandLogo } from "./components/BrandLogo";
import { SocialLinks } from "./components/SocialLinks";
import { SITE_URL, WSP_DESCRIPTOR, WSP_EMAIL, WSP_NAME, WSP_TAGLINE } from "./config";
import { socialLinks } from "./generated/social-links";

const audiences = [
  { name: "Startups & emerging organizations", summary: "Turn a promising idea into an intentional structure, operating model and path to launch.", details: ["Formation and organizational blueprint", "Governance, departments and role design", "Policies, technology and launch readiness"] },
  { name: "Established small businesses", summary: "Improve operations, leadership capacity, revenue strategy or readiness for expansion.", details: ["Workflow and management improvement", "New department or service development", "Executive advisory and growth planning"] },
  { name: "Established nonprofits", summary: "Strengthen governance, infrastructure, funding readiness, programs and long-term sustainability.", details: ["Governance and operating infrastructure", "Grant and revenue readiness", "Program, impact and sustainability planning"] },
  { name: "Growing organizations", summary: "Create the management discipline and systems required for the next stage.", details: ["Capacity and organizational assessment", "Leadership and accountability systems", "Scalable workflows and performance measures"] },
  { name: "Organizations restructuring", summary: "Realign departments, roles, decisions and leadership around present realities.", details: ["Future-state organization design", "Role and reporting-line clarification", "Transition and change implementation"] },
  { name: "Organizations in crisis", summary: "Stabilize priority operations and establish a practical path forward.", details: ["Rapid organizational assessment", "Stabilization priorities", "Turnaround and interim leadership support"] },
  { name: "Organizations preparing to expand", summary: "Plan new programs, markets, locations, departments or revenue streams.", details: ["Expansion feasibility and operating model", "Staffing, budget and launch plan", "Implementation and readiness oversight"] },
  { name: "Organizations needing interim leadership", summary: "Add experienced executive capacity during transition, change or a critical initiative.", details: ["Defined executive mandate", "Decision and accountability cadence", "Transition, stabilization and knowledge transfer"] },
];

const homeAudiences = [
  { key: "business", name: "Business", summary: "From startup structure to operational improvement, leadership and expansion.", services: ["Business formation and operating models", "Process, technology and administration", "Department, market and revenue expansion", "Fractional or interim executive support"] },
  { key: "nonprofit", name: "Nonprofit", summary: "Infrastructure, governance, funding readiness and sustainable mission delivery.", services: ["Governance and organizational assessment", "Grant readiness and funding strategy", "Program development and impact systems", "Restructuring and leadership support"] },
  { key: "human-services", name: "Human services", summary: "Stronger programs, operations and leadership for service-delivery organizations.", services: ["Program and service-line development", "Staffing, workflow and documentation systems", "Vendor, licensing and professional coordination", "Launch, expansion and sustainability planning"] },
] as const;

const practicePillars = [
  { key: "strategic", name: "Strategic", summary: "Clarify direction, priorities, risk and the decisions that matter.", details: ["Leadership and organizational assessment", "Strategic choices and priority setting", "Decision criteria, risks and implementation sequence"], result: "Leaders leave with a clearer direction and a practical decision agenda." },
  { key: "operational", name: "Operational", summary: "Translate strategy into roles, systems, processes and disciplined execution.", details: ["Department, workflow and accountability design", "Policies, SOPs and administrative infrastructure", "Technology, vendor and implementation coordination"], result: "The organization gains an operating structure capable of carrying the strategy." },
  { key: "executive", name: "Executive", summary: "Add trusted counsel or leadership capacity for high-stakes moments.", details: ["Executive and board-level decision support", "Fractional or interim leadership", "Transition, restructuring and implementation oversight"], result: "Leadership capacity is added where timing, complexity or transition requires it." },
] as const;

const operatingPrinciples = [
  { key: "clarity", name: "Clarity", summary: "Make the real issue and next decision visible.", detail: "WSP separates symptoms from structural causes, defines the decision to be made and organizes the information leaders need to act." },
  { key: "structure", name: "Structure", summary: "Define who owns what and how work moves.", detail: "Roles, reporting relationships, workflows and decision rights are designed so responsibility does not disappear between people or departments." },
  { key: "judgment", name: "Judgment", summary: "Adapt the method to the organizational context.", detail: "WSP does not force a standard template. Recommendations account for mission, capacity, timing, risk, leadership and available resources." },
  { key: "stewardship", name: "Stewardship", summary: "Use time, resources and relationships responsibly.", detail: "The engagement prioritizes work that matters, identifies dependencies early and avoids adding systems or vendors without a clear operating purpose." },
  { key: "discretion", name: "Discretion", summary: "Protect sensitive information and organizational trust.", detail: "Communication, access and attribution can be structured around the sensitivity of leadership transitions, restructuring and private assignments." },
  { key: "sustainability", name: "Sustainability", summary: "Build capacity that continues after the engagement.", detail: "Documentation, measurement, knowledge transfer and internal ownership are included so progress does not depend permanently on an outside advisor." },
] as const;

const methodSteps = [
  { key: "discover", name: "Discover", summary: "We begin by understanding the organization, leadership priorities, current challenges, opportunities and desired outcome.", work: ["Examine the situation and organizational objective", "Clarify leadership concerns and immediate priorities", "Identify existing resources and current barriers"], output: "A shared definition of the situation, objective and immediate decision agenda.", clientRole: "Provide context, evidence and access to the people closest to the work." },
  { key: "assess", name: "Assess", summary: "WSP evaluates the current state of the organization, department, program, operation or initiative.", work: ["Identify structural gaps and operational weaknesses", "Evaluate capacity constraints and process inefficiencies", "Document leadership needs, risks, dependencies and opportunities for improvement"], output: "Current-state findings and a prioritized definition of what is preventing progress.", clientRole: "Test findings against operating reality and clarify constraints." },
  { key: "design", name: "Design", summary: "We develop a practical strategy and organizational framework around the desired outcome.", work: ["Design organizational structures, operating models, departments and roles", "Define policies, procedures, workflows and technology requirements", "Develop funding strategies, program or service models and growth plans where relevant"], output: "A practical organizational design and sequenced implementation roadmap.", clientRole: "Make the choices that establish direction, ownership and acceptable tradeoffs." },
  { key: "build", name: "Build", summary: "Where the engagement calls for implementation support, WSP helps establish the infrastructure required to move forward.", work: ["Develop priority policies, procedures and operating tools", "Build roles, workflows, management routines and documentation", "Coordinate technology, vendors and professional resources"], output: "Usable organizational infrastructure aligned with the approved design.", clientRole: "Assign internal owners and participate in scheduled build reviews." },
  { key: "implement", name: "Implement", summary: "WSP may remain involved to coordinate implementation, provide executive support, manage priorities, coordinate professional resources and help leadership navigate execution.", work: ["Translate the roadmap into workstreams and milestones", "Resolve implementation issues and decision bottlenecks", "Track readiness, ownership, evidence and adoption"], output: "Coordinated implementation with visible decisions, progress and accountability.", clientRole: "Maintain access to decision-makers and act on agreed responsibilities." },
  { key: "transition", name: "Transition", summary: "When appropriate, WSP helps the organization transition the work into sustainable internal operations, permanent leadership or another long-term operating structure.", work: ["Transfer knowledge, documentation and relationships", "Confirm permanent ownership and operating cadence", "Review outcomes, remaining risks and continuity requirements"], output: "A transition and continuity plan with durable internal ownership.", clientRole: "Accept permanent ownership and maintain the disciplines established during the engagement." },
] as const;

const stages = [
  ["Build", "Start something new", "/services/build"],
  ["Strengthen", "Improve an existing organization", "/services/strengthen"],
  ["Restructure", "Fix organizational or leadership problems", "/services/restructure"],
  ["Optimize", "Improve systems, processes and technology", "/services/optimize"],
  ["Fund", "Connect strategy with resources", "/services/fund"],
  ["Lead", "Add executive capacity", "/services/lead"],
  ["Expand", "Launch the next stage of growth", "/services/expand"],
  ["Sustain", "Build capacity that lasts", "/services/sustain"],
] as const;

const lifecyclePhases = [
  {
    key: "start", label: "Start", service: "Build",
    headline: "Turn an idea into an operating foundation.",
    description: "WSP helps founders and leadership teams define what the organization is, how it should operate and what must exist before launch.",
    actions: ["Clarify mission, direction and operating priorities", "Design governance, departments, roles and decision rights", "Build policies, workflows, technology requirements and launch milestones"],
    outcome: "A practical organizational blueprint with clear ownership and an implementation sequence.", href: "/services/build",
  },
  {
    key: "strengthen", label: "Strengthen", service: "Strengthen",
    headline: "Reinforce the organization behind the mission.",
    description: "WSP assesses where growth, workload or leadership demands have exceeded the current infrastructure, then prioritizes the capacity that must be strengthened.",
    actions: ["Assess organizational, departmental and leadership capacity", "Improve accountability, management rhythms and performance practices", "Develop missing systems, roles or administrative infrastructure"],
    outcome: "More dependable execution, clearer ownership and stronger readiness for the next stage.", href: "/services/strengthen",
  },
  {
    key: "restructure", label: "Restructure", service: "Restructure",
    headline: "Realign the structure with present reality.",
    description: "When roles, departments or leadership arrangements no longer work, WSP helps stabilize priority operations and design a more effective future state.",
    actions: ["Identify structural friction, duplicated work and decision bottlenecks", "Redesign roles, reporting lines, departments and accountability", "Plan the transition, communication and implementation sequence"],
    outcome: "A workable structure that reduces friction without losing sight of mission, people or continuity.", href: "/services/restructure",
  },
  {
    key: "optimize", label: "Optimize", service: "Optimize",
    headline: "Make systems, workflows and technology work together.",
    description: "WSP examines how work actually moves through the organization and removes the process, documentation and technology friction that consumes capacity.",
    actions: ["Map priority processes, handoffs and decision points", "Develop SOPs, forms, documentation and administrative standards", "Evaluate technology, automation and vendor requirements"],
    outcome: "Simpler workflows, more consistent delivery and systems that support the team rather than slow it down.", href: "/services/optimize",
  },
  {
    key: "scale", label: "Scale", service: "Expand + Sustain",
    headline: "Grow without outrunning the organization.",
    description: "WSP connects expansion decisions to the staffing, funding, leadership, measurement and continuity required to support sustainable growth.",
    actions: ["Design programs, departments, locations or revenue streams", "Build staffing, budget, launch and performance models", "Establish measurement, knowledge transfer and sustainability plans"],
    outcome: "A disciplined growth path supported by the infrastructure and leadership capacity needed to maintain it.", href: "/services/expand",
  },
] as const;

const engagementModels = [
  {
    key: "advisory", name: "Advisory", summary: "Focused analysis, planning and executive decision support.",
    bestFor: "A leader or board needs an independent strategic perspective before making a consequential decision.",
    work: ["Leadership discovery and issue framing", "Assessment of options, risks and dependencies", "Strategic recommendations and decision sessions"],
    outputs: ["Decision brief", "Priority recommendations", "Executive action agenda"], cadence: "Focused sessions or a defined advisory period.",
  },
  {
    key: "project", name: "Project-based", summary: "Defined work around one initiative or organizational problem.",
    bestFor: "The organization needs a specific result, clear deliverables and a beginning-to-end project structure.",
    work: ["Confirm scope, workstreams, milestones and owners", "Develop the required strategy, structure or infrastructure", "Coordinate reviews, decisions and final handoff"],
    outputs: ["Project workplan", "Defined deliverables", "Implementation roadmap"], cadence: "Milestone-based work with scheduled leadership reviews.",
  },
  {
    key: "implementation", name: "Implementation", summary: "Hands-on support turning approved decisions into operating reality.",
    bestFor: "The strategy is clear, but the organization needs capacity and coordination to put it into practice.",
    work: ["Translate decisions into workstreams and assignments", "Coordinate teams, vendors, systems and documentation", "Track issues, decisions, readiness and adoption"],
    outputs: ["Implementation plan", "Operational tools and workflows", "Readiness and progress reviews"], cadence: "Active working cadence tied to implementation milestones.",
  },
  {
    key: "embedded", name: "Embedded", summary: "Ongoing strategic and operational partnership alongside leadership.",
    bestFor: "Several connected priorities require continuity, context and a partner who can work across functions.",
    work: ["Participate in recurring leadership and planning rhythms", "Advise across organizational, operational and growth decisions", "Coordinate initiatives and maintain cross-functional follow-through"],
    outputs: ["Integrated priority agenda", "Decision and accountability cadence", "Ongoing implementation oversight"], cadence: "Recurring weekly or monthly involvement defined by scope.",
  },
  {
    key: "fractional", name: "Fractional / interim", summary: "Executive capacity without an immediate permanent appointment.",
    bestFor: "The organization needs senior leadership during growth, transition, vacancy, restructuring or stabilization.",
    work: ["Assume a defined executive mandate and decision authority", "Align leadership, board and operating priorities", "Lead implementation, transition or stabilization work"],
    outputs: ["Executive priorities", "Operating and decision cadence", "Transition or continuity plan"], cadence: "Recurring fractional capacity or time-bound interim leadership.",
  },
  {
    key: "partnership", name: "Long-term partnership", summary: "Strategic support that evolves with the organization.",
    bestFor: "Leadership wants continuity across multiple stages rather than separate, disconnected consulting projects.",
    work: ["Reassess priorities as the organization changes", "Sequence connected strategy, capacity and growth initiatives", "Support executive decisions, measurement and adaptation"],
    outputs: ["Evolving strategic agenda", "Periodic organizational reviews", "Continuity across major initiatives"], cadence: "A defined long-term relationship with periodic scope reviews.",
  },
] as const;

function useReveal(path: string) {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -7%" });

    nodes.forEach((node) => {
      node.classList.remove("is-visible");
    });

    // Arm motion on the next frame so route changes and first-load reveals
    // both replay reliably. Elements remain fully readable before this runs.
    const frame = window.requestAnimationFrame(() => {
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) node.classList.add("is-visible");
        else observer.observe(node);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [path]);
}

function MotionControl() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    // WSP intentionally starts with its brand motion enabled. The visible
    // control remains the explicit, persistent way to pause the experience.
    document.documentElement.classList.add("motion-enabled");
    document.documentElement.classList.remove("motion-paused");
    return () => {
      document.documentElement.classList.remove("motion-enabled", "motion-paused");
    };
  }, []);

  function toggleMotion() {
    const next = !paused;
    setPaused(next);
    document.documentElement.classList.toggle("motion-paused", next);
  }
  return <button className={`motion-toggle ${paused ? "paused" : ""}`} type="button" onClick={toggleMotion} aria-pressed={paused} aria-label={paused ? "Resume website animation" : "Pause website animation"} title={paused ? "Resume motion" : "Pause motion"}><span className="motion-icon"><i /><b /></span><em>{paused ? "Play motion" : "Pause motion"}</em></button>;
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      });
    };
    const initialFrame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(initialFrame);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const active = (href: string) => path === href.slice(1) || path.startsWith(`${href.slice(1)}/`);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    if (open) requestAnimationFrame(() => menuPanel.current?.querySelector<HTMLAnchorElement>("a")?.focus());
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", close);
    };
  }, [open]);
  return <header className="site-header">
    <div className="nav-shell">
      <Link className="brand" href="/" aria-label="Wallace Strategic Partners home">
        <BrandLogo variant="light" width={92} height={48} priority />
        <span><b>Wallace Strategic</b><em>Partners</em></span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map(([label, href]) => <Link key={href} aria-current={active(href) ? "page" : undefined} className={active(href) ? "active" : ""} href={href}>{label}</Link>)}
      </nav>
      <MotionControl />
      <Link className="button button-small desktop-cta" href="/contact#inquiry">Request an assessment</Link>
      <button ref={menuButton} className={`menu-button ${open ? "open" : ""}`} type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}><span /><span /><span /></button>
    </div>
    {open && <div ref={menuPanel} id="mobile-navigation" className="mobile-panel open">
      <nav aria-label="Mobile navigation">{navItems.map(([label, href]) => <Link key={href} onClick={() => setOpen(false)} className={active(href) ? "active" : ""} href={href}>{label}<span>↗</span></Link>)}<Link href="/private-engagements" onClick={() => setOpen(false)}>Private engagements<span>↗</span></Link></nav>
      <div className="mobile-contact"><p>Email is WSP’s preferred way of communication.</p><a href={`mailto:${WSP_EMAIL}`}>{WSP_EMAIL}</a><SocialLinks /><Link className="button" href="/contact#inquiry" onClick={() => setOpen(false)}>Request an assessment</Link></div>
    </div>}
    <ScrollProgress />
    {open && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
  </header>;
}

function AbstractMark({ kind = "orbit" }: { kind?: VisualKind }) {
  return <div className={`abstract-mark visual-${kind}`} aria-hidden="true">
    <span className="rotor rotor-a"><i className="satellite satellite-a" /></span>
    <span className="rotor rotor-b"><i className="satellite satellite-b" /></span>
    <span className="rotor rotor-c"><i className="satellite satellite-c" /></span>
    <span className="halo halo-a" /><span className="halo halo-b" /><span className="halo halo-c" />
    <span className="axis axis-a" /><span className="axis axis-b" />
    <i className="node node-a" /><i className="node node-b" /><i className="node node-c" /><i className="node node-d" />
    <b className="block block-a" /><b className="block block-b" /><b className="block block-c" /><b className="block block-d" />
    <span className="scanner" />
    <em className="pulse" />
  </div>;
}

function PageHero({ eyebrow, title, text, kind = "orbit", action, breadcrumb }: { eyebrow: string; title: ReactNode; text: string; kind?: VisualKind; action?: ReactNode; breadcrumb?: ReactNode }) {
  return <section className="page-hero">
    <div className="hero-copy" data-reveal>{breadcrumb}<p className="eyebrow">{eyebrow}</p><h1>{title}</h1><div className="gold-rule" /><p className="hero-text">{text}</p>{action}</div>
    <AbstractMark kind={kind} />
    <WSPWatermark />
  </section>;
}

function WSPWatermark() {
  return <div className="watermark" aria-hidden="true">WSP</div>;
}

function Breadcrumb({ items }: { items: Array<[string, string?]> }) {
  return <nav className="breadcrumb" aria-label="Breadcrumb">{items.map(([label, href], index) => <span key={label}>{href ? <Link href={href}>{label}</Link> : label}{index < items.length - 1 && <i>/</i>}</span>)}</nav>;
}

function SectionHeading({ eyebrow, title, text, align = "left" }: { eyebrow?: string; title: string; text?: string; align?: "left" | "center" }) {
  return <div className={`section-heading ${align === "center" ? "center" : ""}`} data-reveal>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function breadcrumbSchema(items: Array<[string, string?]>) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, href], index) => ({ "@type": "ListItem", position: index + 1, name, ...(href ? { item: new URL(href, SITE_URL).toString() } : {}) })) };
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-lead">
      <div className="footer-identity"><BrandLogo variant="light" width={126} height={68} /><div><p className="footer-brand-name">Wallace Strategic Partners</p><p className="eyebrow">{WSP_DESCRIPTOR}</p><h2>Strategy. Structure. Leadership.<br />Execution. Growth.</h2></div></div>
      <Link className="footer-cta" href="/contact#inquiry"><span>Request an organizational assessment</span><b>↗</b></Link>
    </div>
    <div className="footer-grid">
      <div><p className="eyebrow">Practice</p><Link href="/about">About WSP</Link><Link href="/services">Services</Link><Link href="/who-we-serve">Who we serve</Link><Link href="/pricing">Pricing</Link></div>
      <div><p className="eyebrow">Engage</p><Link href="/how-we-work">How we work</Link><Link href="/private-engagements">Private engagements</Link><Link href="/resources">Resources</Link><Link href="/contact">Contact</Link></div>
      <div><p className="eyebrow">Service lifecycle</p>{stages.slice(0, 4).map(([name, , href]) => <Link href={href} key={name}>{name}</Link>)} </div>
      <div><p className="eyebrow">Continue</p>{stages.slice(4).map(([name, , href]) => <Link href={href} key={name}>{name}</Link>)}</div>
      <div className="footer-contact-block"><p className="eyebrow">Contact & location</p><a className="footer-email" href={`mailto:${WSP_EMAIL}`}>{WSP_EMAIL}</a><p>Email is WSP’s preferred way of communication.</p><p className="location"><span className="location-pin" aria-hidden="true" />Remote / Mobile<br />United States of America</p><SocialLinks /></div>
    </div>
    <div className="footer-bottom"><span>© 2026 Wallace Strategic Partners. All rights reserved.</span><span>{WSP_DESCRIPTOR}</span><span>Client confidentiality matters.</span></div>
  </footer>;
}

function Shell({ path, children }: { path: string; children: ReactNode }) {
  useReveal(path);
  const sameAs = Object.values(socialLinks).filter((value): value is string => Boolean(value));
  const organizationSchema = { "@context": "https://schema.org", "@type": "Organization", name: WSP_NAME, alternateName: "WSP", url: SITE_URL, logo: `${SITE_URL}/brand/logo/monogram.svg`, email: WSP_EMAIL, slogan: WSP_TAGLINE, areaServed: "United States of America", founder: { "@type": "Person", name: "Lee C. Wallace", jobTitle: "Founder, Managing Partner & Chief Executive Officer" }, contactPoint: { "@type": "ContactPoint", contactType: "client inquiries", email: WSP_EMAIL, areaServed: "US", availableLanguage: "English" }, ...(sameAs.length ? { sameAs } : {}) };
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header path={path} /><main id="main-content"><div className="route-enter" key={path}>{children}</div></main><Footer />{(path === "home" || path === "about") && <JsonLd data={[organizationSchema, { "@context": "https://schema.org", "@type": "WebSite", name: WSP_NAME, url: SITE_URL }]} />}</>;
}

function HomeLifecycleExplorer() {
  const [activeKey, setActiveKey] = useState<(typeof lifecyclePhases)[number]["key"]>("start");
  const active = lifecyclePhases.find((phase) => phase.key === activeKey) ?? lifecyclePhases[0];
  return <section className="home-lifecycle" aria-label="WSP organizational lifecycle">
    <div className="home-stage-tabs" role="tablist" aria-label="Select a stage">
      {lifecyclePhases.map((phase) => <button type="button" role="tab" key={phase.key} aria-selected={active.key === phase.key} className={active.key === phase.key ? "active" : ""} onClick={() => setActiveKey(phase.key)} onFocus={() => setActiveKey(phase.key)}><span>{phase.label}</span><i /></button>)}
    </div>
    <article key={active.key} className="home-stage-panel panel-swap" role="tabpanel">
      <div><p className="eyebrow">{active.label} · {active.service}</p><h2>{active.headline}</h2><p>{active.description}</p></div>
      <ul>{active.actions.map((action) => <li key={action}>{action}</li>)}</ul>
      <Link className="text-link" href={active.href}>See how WSP helps ↗</Link>
    </article>
  </section>;
}

function HomeAudienceExplorer() {
  const [activeKey, setActiveKey] = useState<(typeof homeAudiences)[number]["key"]>("business");
  return <div className="home-audience-grid">{homeAudiences.map((audience, index) => {
    const active = activeKey === audience.key;
    return <article key={audience.key} className={`home-audience-card ${active ? "active" : ""}`} onMouseEnter={() => setActiveKey(audience.key)} data-reveal><button type="button" aria-expanded={active} onFocus={() => setActiveKey(audience.key)} onClick={() => setActiveKey(audience.key)}><span>0{index + 1}</span><h3>{audience.name}</h3><p>{audience.summary}</p></button><div className="audience-reveal"><strong>WSP may support</strong><ul>{audience.services.map((service) => <li key={service}>{service}</li>)}</ul><Link href="/who-we-serve">Explore this client group ↗</Link></div></article>;
  })}</div>;
}

function ServiceModelRail() {
  const [activeKey, setActiveKey] = useState(services[0].key);
  return <div className="service-rail">{services.map((service, index) => {
    const active = activeKey === service.key;
    return <article key={service.key} className={`service-rail-item ${active ? "active" : "inactive"}`} onMouseEnter={() => setActiveKey(service.key)} onFocus={() => setActiveKey(service.key)}>
      <button type="button" aria-expanded={active} onClick={() => setActiveKey(service.key)}><span>{String(index + 1).padStart(2, "0")}</span><strong>{service.title}</strong><small>{service.verb}</small><i>+</i></button>
      <div className="service-rail-detail"><p>{service.summary}</p><ul>{service.capabilities.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul><Link className="text-link" href={`/services/${service.key}`}>Explore {service.title} ↗</Link></div>
    </article>;
  })}</div>;
}

function HomePage() {
  const problems = ["Growth has outpaced the current structure.", "The founder or executive is carrying too much.", "Operations are fragmented or inconsistent.", "A department, program or revenue stream needs to launch.", "The organization needs funding readiness—not just a proposal.", "A transition requires trusted interim leadership."];
  return <>
    <PageHero eyebrow={WSP_DESCRIPTOR} title={<span className="hero-lines"><span>Strategic support.</span><span>Operational clarity.</span><span>Executive partnership.</span></span>} text="WSP helps leaders build the structure, capacity and execution needed to move their organizations forward." kind="orbit" action={<div className="hero-actions"><Link className="button" href="/contact#inquiry">Request an organizational assessment</Link><Link className="text-link" href="/contact">Start a conversation ↗</Link></div>} />
    <HomeLifecycleExplorer />
    <WspPerspective />
    <section className="section problem-section"><div className="sticky-intro"><p className="eyebrow">When the organization hits a wall</p><h2>The problem is rarely a lack of ambition. It is often a gap in structure, capacity or execution.</h2><Link className="text-link" href="/who-we-serve">See who WSP serves ↗</Link></div><div className="problem-list">{problems.map((problem, index) => <article key={problem} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><p>“{problem}”</p></article>)}</div></section>
    <section className="band"><SectionHeading eyebrow="Who WSP serves" title="Three client groups. Different operating realities." text="Hover on desktop or tap on mobile to see the types of strategic, operational and executive support WSP may provide." /><HomeAudienceExplorer /></section>
    <section className="section service-model-section"><SectionHeading eyebrow="The WSP service model" title="One strategic partner. Eight points of entry." text="Select a service pathway to see the organizational need it addresses and a concise view of the work behind it." /><ServiceModelRail /></section>
    <section className="band outcomes-band"><SectionHeading eyebrow="The WSP difference" title="Advisory that connects decisions to implementation." text="WSP is structured to help leaders think, build, coordinate and lead—not simply deliver recommendations that stop at the presentation." /><div className="four-grid">{[["Strategic clarity", "Priorities and decisions aligned to the organization’s actual context."], ["Operational structure", "Roles, systems, workflows and infrastructure that support execution."], ["Executive capacity", "Trusted advisory, fractional or interim leadership when needed."], ["Coordinated delivery", "Professional resources and vendors organized around the work."]].map(([title, text], index) => <article className="outcome-card" key={title} data-reveal><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <HowEngagementWorks />
    <section className="section"><SectionHeading eyebrow="Signature engagements" title="Built around a defined organizational outcome." text="These starting ranges frame the conversation. Final scope reflects complexity, duration, dependencies, deliverables and WSP’s level of involvement." /><div className="three-grid featured-packages">{packages.slice(0, 3).map((item) => <Link href="/pricing" className="package-card compact home-package" key={item.name} data-reveal><p className="eyebrow">Signature package</p><h3>{item.name}</h3><p>{item.description}</p><strong>{item.price}</strong><div className="home-package-details"><small>Commonly included</small>{item.includes.map((feature) => <span key={feature}>✓ {feature}</span>)}</div><b>Review package ↗</b></Link>)}</div></section>
    <CoordinationSection />
    <ExperienceSection />
    <FounderProfile compact />
    <SelectedEngagements />
    <section className="band"><SectionHeading eyebrow="Executive resources" title="Prepare for the decision before the meeting." /><div className="resource-preview">{resources.slice(0, 3).map((resource) => <Link href={`/resources/${resource.key}`} key={resource.key}><span>{resource.type}</span><h3>{resource.title}</h3><b>Read resource ↗</b></Link>)}</div></section>
    <StartWithChallenge />
  </>;
}

function LifecycleExplorer() {
  const [activeKey, setActiveKey] = useState<(typeof lifecyclePhases)[number]["key"]>(lifecyclePhases[0].key);
  const active = lifecyclePhases.find((phase) => phase.key === activeKey) ?? lifecyclePhases[0];
  return <section className="band lifecycle-explorer">
    <SectionHeading eyebrow="WSP across the organizational lifecycle" title="Select the organizational moment." text="WSP can enter at the beginning, at a pressure point or before the next stage of growth. Select a stage to see the focus, work and expected result." />
    <div className="lifecycle-tabs" role="tablist" aria-label="Organizational lifecycle stages">
      {lifecyclePhases.map((phase, index) => <button key={phase.key} id={`lifecycle-tab-${phase.key}`} type="button" role="tab" aria-selected={active.key === phase.key} aria-controls="lifecycle-panel" className={active.key === phase.key ? "active" : ""} onClick={() => setActiveKey(phase.key)} onMouseEnter={() => setActiveKey(phase.key)} onFocus={() => setActiveKey(phase.key)}><span>0{index + 1}</span><strong>{phase.label}</strong><small>{phase.service}</small><i aria-hidden="true" /></button>)}
    </div>
    <article key={active.key} id="lifecycle-panel" className="lifecycle-panel panel-swap" role="tabpanel" aria-labelledby={`lifecycle-tab-${active.key}`}>
      <div className="panel-lead"><p className="eyebrow">{active.label} · {active.service}</p><h3>{active.headline}</h3><p>{active.description}</p><Link className="text-link" href={active.href}>Explore {active.service} services ↗</Link></div>
      <div className="panel-work"><p className="eyebrow">What WSP may do</p><ul>{active.actions.map((action) => <li key={action}>{action}</li>)}</ul></div>
      <div className="panel-outcome"><p className="eyebrow">Expected direction</p><strong>{active.outcome}</strong></div>
    </article>
  </section>;
}

function EngagementModelExplorer() {
  const [activeKey, setActiveKey] = useState<(typeof engagementModels)[number]["key"]>(engagementModels[0].key);
  const active = engagementModels.find((model) => model.key === activeKey) ?? engagementModels[0];
  return <section className="band engagement-explorer">
    <SectionHeading eyebrow="Engagement models" title="Choose the level of involvement the work requires." text="Select or hover over a model to see when it fits, how WSP participates and what the engagement may produce." />
    <div className="model-layout">
      <div className="model-tabs" role="tablist" aria-label="WSP engagement models">
        {engagementModels.map((model, index) => <button key={model.key} id={`model-tab-${model.key}`} type="button" role="tab" aria-selected={active.key === model.key} aria-controls="model-panel" className={active.key === model.key ? "active" : ""} onClick={() => setActiveKey(model.key)} onMouseEnter={() => setActiveKey(model.key)} onFocus={() => setActiveKey(model.key)}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{model.name}</strong><small>{model.summary}</small></div><i aria-hidden="true">↗</i></button>)}
      </div>
      <article key={active.key} id="model-panel" className="model-panel panel-swap" role="tabpanel" aria-labelledby={`model-tab-${active.key}`}>
        <div className="model-heading"><p className="eyebrow">Selected model</p><h3>{active.name}</h3><p>{active.summary}</p></div>
        <div className="model-fit"><p className="eyebrow">Best when</p><p>{active.bestFor}</p></div>
        <div className="model-columns"><div><p className="eyebrow">What WSP does</p><ul>{active.work.map((item) => <li key={item}>{item}</li>)}</ul></div><div><p className="eyebrow">Common outputs</p><ul>{active.outputs.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
        <div className="model-cadence"><span>Working cadence</span><strong>{active.cadence}</strong></div>
        <Link className="button" href="/contact">Discuss this model</Link>
      </article>
    </div>
  </section>;
}

function PracticeExplorer() {
  const [activeKey, setActiveKey] = useState<(typeof practicePillars)[number]["key"]>(practicePillars[0].key);
  return <div className="practice-explorer">{practicePillars.map((pillar, index) => {
    const active = pillar.key === activeKey;
    return <article key={pillar.key} className={`practice-card ${active ? "active" : ""}`} onMouseEnter={() => setActiveKey(pillar.key)} data-reveal>
      <button type="button" aria-expanded={active} onClick={() => setActiveKey(pillar.key)} onFocus={() => setActiveKey(pillar.key)}><span>0{index + 1}</span><h3>{pillar.name}</h3><p>{pillar.summary}</p></button>
      <div className="practice-reveal"><ul>{pillar.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><strong>{pillar.result}</strong></div>
    </article>;
  })}</div>;
}

function PrinciplesExplorer() {
  const [activeKey, setActiveKey] = useState<(typeof operatingPrinciples)[number]["key"]>(operatingPrinciples[0].key);
  return <div className="principles-explorer">{operatingPrinciples.map((principle, index) => {
    const active = principle.key === activeKey;
    return <article key={principle.key} className={`principle-card ${active ? "active" : ""}`} onMouseEnter={() => setActiveKey(principle.key)} data-reveal>
      <button type="button" aria-expanded={active} onClick={() => setActiveKey(principle.key)} onFocus={() => setActiveKey(principle.key)}><span>0{index + 1}</span><h3>{principle.name}</h3><p>{principle.summary}</p><i aria-hidden="true">+</i></button>
      <div className="principle-reveal"><p>{principle.detail}</p></div>
    </article>;
  })}</div>;
}

function AboutPage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "WSP organizational lifecycle", itemListElement: lifecyclePhases.map((phase, index) => ({ "@type": "ListItem", position: index + 1, name: phase.label, description: phase.description, url: `${SITE_URL}${phase.href}` })) }} />
    <PageHero eyebrow={`About ${WSP_NAME}`} title="Built from experience. Designed for execution." text="WSP comes alongside organizations when they are starting, changing, struggling, growing or preparing for their next level—and provides the strategic, operational and executive capacity needed to move forward." kind="compass" action={<Link className="button" href="/how-we-work">Explore How WSP Works</Link>} />
    <section className="statement-panel why-panel" data-reveal><p className="eyebrow">Why WSP exists</p><h2>Built from experience. Designed for execution.</h2><div><p>Wallace Strategic Partners was founded by Mr. Lee C. Wallace, an organizational strategist and executive leader with experience across business, nonprofit, human-services and operational environments.</p><p>His work has included organizational development, executive leadership, program and service development, operations, housing and human services, administration, professional coordination, business and nonprofit strategy, and the development of systems that help organizations move from ideas and challenges to practical execution.</p><p>WSP was established to provide leaders with something many organizations struggle to access: trusted strategic and operational capacity without immediately having to build an entire internal executive infrastructure.</p></div></section>
    <WspPerspective expanded />
    <section className="section"><SectionHeading eyebrow="The practice" title="Advisor in the room. Partner in the work." text="Select a pillar to see how WSP connects strategic counsel, operating structure and executive capacity." /><PracticeExplorer /></section>
    <FounderProfile />
    <ExperienceSection />
    <section className="section"><SectionHeading eyebrow="Operating principles" title="Premium advisory without unnecessary theater." text="Hover, focus or tap a principle to see how it shapes the work and the client experience." /><PrinciplesExplorer /></section>
    <LifecycleExplorer />
    <SelectedEngagements />
    <CtaStrip title="Bring the organizational challenge into focus." text="Begin with a direct, confidential conversation about what is changing and what needs to happen next." label="Request an organizational assessment" href="/contact#inquiry" />
  </>;
}

function CoordinationSection() {
  const cards = [
    { title: "Vendor & Professional Resource Coordination", summary: "Identify the disciplines the work requires, clarify responsibilities and keep specialist contributions connected to the organizational objective.", items: ["Attorneys and licensing professionals", "CPAs, bookkeepers and insurance professionals", "IT professionals and web developers", "Graphic designers, architects and marketers", "HR professionals and specialized consultants"], note: "Professional and regulated services are performed by the appropriately qualified provider; WSP may coordinate the work." },
    { title: "Procurement & Vendor Management", summary: "Create a more disciplined path from need identification to provider selection, coordination and performance management.", items: ["Define requirements and vendor criteria", "Identify vendors and solicit proposals", "Compare scope, service, risk and value", "Support selection and contract coordination", "Manage provider communication and delivery"], note: "Final legal, financial and contractual decisions remain with the client and its qualified professionals." },
  ];
  return <section className="band coordination-section"><SectionHeading eyebrow="Connected execution" title="Coordinate the expertise around the result." text="Complex organizational work may involve several professional disciplines. WSP helps leaders define what is needed, connect the right resources and keep decisions, providers and implementation moving toward the same outcome." /><div className="two-grid coordination-grid">{cards.map((card, index) => <article className="coordination-card" key={card.title} data-reveal><span>0{index + 1}</span><h3>{card.title}</h3><p>{card.summary}</p><ul>{card.items.map((item) => <li key={item}>{item}</li>)}</ul><small>{card.note}</small></article>)}</div></section>;
}

function WspPerspective({ expanded = false }: { expanded?: boolean }) {
  const needs = ["Clearer direction", "Stronger organizational structure", "Better systems and workflows", "Defined leadership responsibilities", "Improved operational capacity", "Coordinated professional resources", "Funding and growth readiness", "An experienced partner who can help move the work forward"];
  const roles = ["Strategic Advisor", "Organizational Development Partner", "Executive Advisor", "Fractional Executive", "Interim Leadership Resource", "Implementation Partner"];
  return <section className={`section perspective-section ${expanded ? "expanded" : ""}`}><div data-reveal><p className="eyebrow">The WSP perspective</p><h2>Organizations do not always need more ideas.</h2><p>They often need clearer direction, stronger structure and experienced capacity to move work from decision to execution.</p><strong>That is where WSP operates.</strong></div><div className="perspective-needs" data-reveal>{needs.map((need, index) => <p key={need}><span>{String(index + 1).padStart(2, "0")}</span>{need}</p>)}</div>{expanded && <article className="role-spectrum" data-reveal><p className="eyebrow">More than recommendations</p><h3>Consultant + Executive Advisor + Organizational Architect + Implementation Partner</h3><p>WSP does not approach every engagement as a traditional consulting assignment. The objective is to understand the organization, identify what is preventing progress, determine what needs to change, and help leadership establish a practical path toward implementation.</p><p>Depending on the engagement, WSP may serve as a:</p><div>{roles.map((role) => <span key={role}>{role}</span>)}</div></article>}</section>;
}

function FounderProfile({ compact = false }: { compact?: boolean }) {
  const areas = ["Organizational development", "Executive leadership", "Programs and services", "Operations and administration", "Housing and human services", "Professional coordination", "Business and nonprofit strategy", "Implementation systems"];
  return <section className={`section founder-profile ${compact ? "compact" : ""}`}><div className="founder-visual" aria-label="Wallace Strategic Partners leadership"><BrandLogo variant="light" width={210} height={112} decorative /><AbstractMark kind="leadership" /></div><article data-reveal><p className="eyebrow">Founder & executive leadership</p><h2>Lee C. Wallace</h2><p className="role">Founder, Managing Partner & Chief Executive Officer</p><blockquote>“WSP helps organizations build, improve, solve, operate, lead, adapt and grow.”</blockquote><p>WSP brings an executive-level perspective to organizational decisions while recognizing that every organization has different resources, constraints, people, risks and opportunities.</p>{!compact && <><p>Mr. Wallace’s experience spans organizational development, executive leadership, program and service development, operations, housing and human services, administration, professional coordination, business and nonprofit strategy, and implementation-focused systems.</p><p>This multidisciplinary perspective helps WSP connect executive decisions with the structure, resources and implementation conditions required to move them forward.</p><div className="founder-areas">{areas.map((area) => <span key={area}>{area}</span>)}</div></>}<Link className="button button-outline" href="/about">Read the WSP leadership profile</Link></article></section>;
}

function ExperienceSection() {
  const areas = [
    ["Organizational Development", "Developing structures, departments, roles, responsibilities and operating frameworks that support organizational objectives."],
    ["Executive & Leadership", "Supporting founders, executives and leadership teams with strategic decisions, organizational priorities, operational challenges and growth planning."],
    ["Operations", "Improving workflows, administrative systems, documentation, coordination, processes and day-to-day organizational execution."],
    ["Programs & Services", "Developing programs, service lines and operating models designed around the population, market or organizational objective being served."],
    ["Housing & Human Services", "Experience with housing-related operations, human-services environments, direct-support models and organizations serving vulnerable and underserved populations."],
    ["Business & Nonprofit Strategy", "Helping organizations clarify direction, establish infrastructure, strengthen operations, pursue opportunities and prepare for sustainable growth."],
    ["Funding Readiness", "Helping organizations understand the infrastructure, strategy, documentation and organizational capacity needed to pursue grants, contracts, partnerships and other funding opportunities."],
    ["Professional Coordination", "Connecting organizational needs with qualified attorneys, CPAs, insurance professionals, technology providers, developers, marketers, HR professionals and other specialists when additional expertise is required."],
  ];
  return <section className="band experience-section"><SectionHeading eyebrow="Experience Across Organizational Environments" title="Experience that informs the work." text="WSP’s capabilities are informed by experience working across multiple organizational environments, including business, nonprofit, human-services, housing, administrative and operational settings. These are experience areas—not fabricated client outcomes or performance claims." /><div className="experience-grid">{areas.map(([name, text], index) => <article key={name} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{text}</p></article>)}</div><div className="wsp-advantage"><p className="eyebrow">The WSP advantage</p><strong>WSP brings these disciplines together around the organizational objective rather than treating each issue as an isolated problem.</strong></div></section>;
}

function SelectedEngagements() {
  return <section className="section selected-engagements"><SectionHeading eyebrow="Selected Engagements" title="From organizational challenge to measurable progress." text="WSP engagements are built around defined organizational outcomes. Where appropriate and with client permission, selected engagements may be presented to demonstrate the types of challenges WSP helps organizations address." /><div className="case-framework" data-reveal><div><span>01</span><strong>Challenge</strong><p>The verified organizational situation and the result the client needed.</p></div><i>→</i><div><span>02</span><strong>WSP Focus / Intervention</strong><p>The approved scope, role and work WSP performed.</p></div><i>→</i><div><span>03</span><strong>Organizational Outcome</strong><p>The accurate, permission-reviewed result supported by available evidence.</p></div></div><aside className="confidentiality-note"><span aria-hidden="true">◇</span><div><strong>Client confidentiality matters.</strong><p>WSP does not disclose confidential client information without authorization. Case studies and client outcomes are presented only when appropriate and permitted. No public case study is displayed until the engagement, wording and permission have been verified.</p></div></aside></section>;
}

function StartWithChallenge() {
  const prompts = ["What you are building", "What is not working", "What has changed", "Where you are trying to go", "What decision you are facing", "What support you believe you need"];
  return <section className="cta-conversion"><div><p className="eyebrow">Start With the Challenge</p><h2>Your organization does not need another generic answer.</h2><p>Whether you are building something new, strengthening an existing organization, restructuring operations, preparing for growth or navigating a complex transition, WSP starts with the situation in front of you.</p><strong>Tell us what you are trying to accomplish. You do not need to know exactly what service you need before contacting WSP.</strong></div><div><p className="eyebrow">Tell us</p><ul>{prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}</ul><p>WSP will help determine whether there is a strategic fit and what type of engagement may be appropriate.</p><div className="conversion-actions"><Link className="button" href="/contact#inquiry">Request an organizational assessment</Link><Link className="button button-outline" href="/contact">Start a conversation</Link></div><small>Engagements are subject to availability, fit, scope and applicable terms.</small></div></section>;
}

function ServicesPage() {
  const pairings = [["Build + Fund", "Create the operating foundation and the funding-readiness path."], ["Strengthen + Optimize", "Reinforce capacity while removing workflow and technology friction."], ["Restructure + Lead", "Realign the organization with accountable executive support."], ["Expand + Sustain", "Launch growth with the systems and measures required to maintain it."]];
  return <>
    <PageHero eyebrow="Organizational strategy, operations & executive support" title="Eight ways WSP can enter the work." text="WSP can build, improve, fix, fund, lead or scale—without forcing the engagement into a standard consulting template." kind="architecture" action={<Link className="button" href="/contact">Discuss your organizational need</Link>} />
    <section className="section"><SectionHeading eyebrow="Service pathways" title="Select the need. See the work behind it." text="Each pathway can stand alone or combine with another as the organization’s needs evolve." /><div className="flip-grid">{services.map((service, index) => <Link className="flip-card" href={`/services/${service.key}`} key={service.key} data-reveal><div className="flip-inner"><div className="flip-face flip-front"><span>{String(index + 1).padStart(2, "0")}</span><AbstractMark kind={service.visual} /><h3>{service.title}</h3><p>{service.verb}</p><b>Hover or focus to explore</b></div><div className="flip-face flip-back"><span>{service.title}</span><p>{service.summary}</p><ul>{service.capabilities.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul><b>Open service ↗</b></div></div></Link>)}</div></section>
    <section className="band"><SectionHeading eyebrow="Decision guide" title="Start with the organizational moment—not the service label." /><div className="decision-table" role="table" aria-label="Organizational need to WSP service guide"><div className="table-row table-head" role="row"><span role="columnheader">When the organization needs to…</span><span role="columnheader">Begin with</span></div>{stages.map(([name, description, href]) => <div className="table-row" role="row" key={name}><span role="cell">{description}</span><span role="cell"><Link href={href}>{name} ↗</Link></span></div>)}</div></section>
    <section className="section"><SectionHeading eyebrow="Common combinations" title="Complex work rarely stays in one lane." /><div className="four-grid">{pairings.map(([name, text]) => <article className="outcome-card" key={name} data-reveal><h3>{name}</h3><p>{text}</p></article>)}</div></section>
    <CoordinationSection />
    <CtaStrip title="Customized engagements begin with the organization—not a preset package." text="WSP will help identify the most useful point of entry." label="Explore pricing" href="/pricing" />
  </>;
}

function ServiceDetail({ service }: { service: Service }) {
  const index = services.findIndex((item) => item.key === service.key);
  const related = services.filter((item) => item.key !== service.key).slice(index % 5, index % 5 + 3);
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: service.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };
  const crumbs: Array<[string, string?]> = [["Home", "/"], ["Services", "/services"], [service.title]];
  return <>
    <JsonLd data={[{ "@context": "https://schema.org", "@type": "Service", name: `${service.title} — ${service.verb}`, description: service.summary, provider: { "@type": "Organization", name: WSP_NAME, url: SITE_URL }, areaServed: "United States of America", url: `${SITE_URL}/services/${service.key}` }, breadcrumbSchema(crumbs), faqData]} />
    <PageHero eyebrow={`Service ${String(index + 1).padStart(2, "0")} · ${service.title}`} title={service.promise} text={service.summary} kind={service.visual} breadcrumb={<Breadcrumb items={crumbs} />} action={<Link className="button" href="/contact#inquiry">Request an organizational assessment</Link>} />
    <section className="section service-overview"><div className="sticky-intro" data-reveal><p className="eyebrow">What this service solves</p><h2>{service.verb}</h2><p>{service.summary}</p><div className="mini-nav"><span>Common engagement fit</span>{service.engagements.map((item) => <b key={item}>{item}</b>)}</div></div><div><div className="solution-grid">{service.solutions.map((item, idx) => <article key={item} data-reveal><span>0{idx + 1}</span><p>{item}</p></article>)}</div><article className="signal-panel" data-reveal><p className="eyebrow">When organizations call WSP</p>{service.signals.map((item) => <blockquote key={item}>“{item}.”</blockquote>)}</article></div></section>
    <section className="band service-work-grid"><div><SectionHeading eyebrow="Core capabilities" title="The work behind the service." /><ul className="feature-list">{service.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></div><div><SectionHeading eyebrow="What WSP may deliver" title="Tangible direction for the next move." /><ul className="deliverable-list">{service.deliverables.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul><div className="outcome-box"><p className="eyebrow">Expected outcomes</p>{service.outcomes.map((item) => <p key={item}>{item}</p>)}</div></div></section>
    <HowEngagementWorks />
    <section className="band"><SectionHeading eyebrow="Related pathways" title="The next need may sit beside this one." /><div className="three-grid">{related.map((item) => <Link className="number-card" href={`/services/${item.key}`} key={item.key}><span>{item.title}</span><h3>{item.verb}</h3><p>{item.summary}</p><b>↗</b></Link>)}</div></section>
    <FaqSection faqs={service.faqs} />
    <CtaStrip title={`${service.title} is tailored to context, scope and level of involvement.`} text="Start with the situation and the result the organization needs." label="Request an organizational assessment" href="/contact#inquiry" />
  </>;
}

function WhoPage() {
  return <>
    <PageHero eyebrow="Who WSP serves" title="Built for organizations at a turning point." text="Whether launching a new organization, strengthening an established business, restructuring a nonprofit or preparing for the next stage of growth, WSP provides the strategic, operational and executive support needed to move forward." kind="community" action={<Link className="button" href="/contact">Talk about your organization</Link>} />
    <section className="section"><SectionHeading eyebrow="Primary client groups" title="Different missions. Shared organizational realities." text="Choose a client group to see only the support most relevant to that operating environment." /><ClientGroupExplorer /></section>
    <section className="band"><SectionHeading eyebrow="Client contexts" title="WSP can enter before, during or after a major change." text="Hover, focus or tap a context to see the capabilities WSP may bring to that moment." /><ClientContextExplorer /></section>
    <section className="section"><SectionHeading eyebrow="A strong WSP fit" title="The organization is already operating—but has hit a wall." /><div className="quote-grid">{["We’re making money, but our operations are a mess.", "We’ve grown faster than our structure.", "Our founder is doing everything.", "We need funding and a stronger revenue mix.", "We need someone to step in and lead.", "We want to launch a new program or market."].map((quote) => <blockquote key={quote}>{quote}</blockquote>)}</div></section>
    <section className="band"><SectionHeading eyebrow="Support by stage" title="What WSP can do as the organization changes." /><div className="stage-map">{stages.map(([name, description, href]) => <Link href={href} key={name}><span>{name}</span><p>{description}</p><b>↗</b></Link>)}</div></section>
    <CtaStrip title="The best starting point is the organizational reality." text="WSP will help translate that reality into a focused engagement." />
  </>;
}

function ClientGroupExplorer() {
  const [activeKey, setActiveKey] = useState<(typeof homeAudiences)[number]["key"]>(homeAudiences[0].key);
  const active = homeAudiences.find((group) => group.key === activeKey) ?? homeAudiences[0];
  return <div className="client-group-explorer">
    <div className="client-group-tabs" role="tablist" aria-label="Primary client groups">{homeAudiences.map((group, index) => <button key={group.key} id={`client-tab-${group.key}`} type="button" role="tab" aria-selected={active.key === group.key} aria-controls="client-group-panel" className={active.key === group.key ? "active" : ""} onClick={() => setActiveKey(group.key)} onFocus={() => setActiveKey(group.key)}><span>0{index + 1}</span><strong>{group.name}</strong><small>{group.summary}</small></button>)}</div>
    <article key={active.key} id="client-group-panel" className="client-group-panel panel-swap" role="tabpanel" aria-labelledby={`client-tab-${active.key}`}><div><p className="eyebrow">Selected client group</p><h3>{active.name}</h3><p>{active.summary}</p></div><div><p className="eyebrow">WSP may support</p><ul>{active.services.map((service) => <li key={service}>{service}</li>)}</ul></div><Link className="button" href="/contact">Discuss this context</Link></article>
  </div>;
}

function ClientContextExplorer() {
  const [activeName, setActiveName] = useState(audiences[0].name);
  return <div className="context-explorer">{audiences.map((audience, index) => {
    const active = activeName === audience.name;
    return <article key={audience.name} className={`context-card ${active ? "active" : ""}`} onMouseEnter={() => setActiveName(audience.name)} data-reveal><button type="button" aria-expanded={active} onClick={() => setActiveName(audience.name)} onFocus={() => setActiveName(audience.name)}><span>{String(index + 1).padStart(2, "0")}</span><h3>{audience.name}</h3><p>{audience.summary}</p><i aria-hidden="true">+</i></button><div className="context-reveal"><ul>{audience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></article>;
  })}</div>;
}

function HowEngagementWorks() {
  return <section className="section journey-section"><SectionHeading eyebrow="How WSP Works" title="From challenge to execution." text="Every organization is different. WSP therefore begins with the organization—not a predetermined solution." /><div className="journey-line journey-six">{methodSteps.map((step, index) => <article key={step.name} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.name}</h3><p>{step.summary}</p><small><b>Common output</b>{step.output}</small></article>)}</div><div className="process-objective"><strong>Clarity → Structure → Execution → Capacity → Growth</strong><span>WSP’s role may change throughout an engagement, but the objective remains the same: help the organization become more capable of achieving what it is trying to accomplish.</span></div></section>;
}

function MethodExplorer() {
  const [activeKey, setActiveKey] = useState<(typeof methodSteps)[number]["key"]>(methodSteps[0].key);
  const active = methodSteps.find((step) => step.key === activeKey) ?? methodSteps[0];
  return <div className="method-explorer"><div className="method-tabs" role="tablist" aria-label="WSP method">{methodSteps.map((step, index) => <button key={step.key} id={`method-tab-${step.key}`} type="button" role="tab" aria-selected={active.key === step.key} aria-controls="method-panel" className={active.key === step.key ? "active" : ""} onClick={() => setActiveKey(step.key)} onMouseEnter={() => setActiveKey(step.key)} onFocus={() => setActiveKey(step.key)}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step.name}</strong><small>{step.summary}</small></button>)}</div><article key={active.key} id="method-panel" className="method-panel panel-swap" role="tabpanel" aria-labelledby={`method-tab-${active.key}`}><div><p className="eyebrow">Selected method phase</p><h3>{active.name}</h3><p>{active.summary}</p></div><div><p className="eyebrow">What happens</p><ul>{active.work.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="method-output"><span>Common output</span><strong>{active.output}</strong></div><div className="method-output"><span>Client participation</span><strong>{active.clientRole}</strong></div></article></div>;
}

function ApproachPage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "HowTo", name: "How WSP Works: From challenge to execution", description: "WSP follows a six-step engagement process: Discover, Assess, Design, Build, Implement and Transition.", step: methodSteps.map((step, index) => ({ "@type": "HowToStep", position: index + 1, name: step.name, text: step.summary })) }} />
    <PageHero eyebrow="How WSP Works" title="From challenge to execution." text="Every organization is different. WSP therefore begins with the organization—not a predetermined solution." kind="process" action={<Link className="button" href="/contact#inquiry">Request an organizational assessment</Link>} />
    <section className="section"><SectionHeading eyebrow="The six-step engagement process" title="Discover. Assess. Design. Build. Implement. Transition." text="Select a phase to see the work, common output and client participation behind it. WSP’s role may change throughout an engagement, but the objective remains the same: help the organization become more capable of achieving what it is trying to accomplish." /><MethodExplorer /></section>
    <EngagementModelExplorer />
    <section className="section measurement-section"><SectionHeading eyebrow="Measurement & adaptation" title="Use evidence to keep the plan relevant." text="Measurement is designed around decisions—not reporting for its own sake. WSP helps establish a practical learning loop that leaders and teams can maintain." /><div className="measurement-grid">{[["Define", "Name the outcome, responsible owner and evidence that would show meaningful progress."], ["Observe", "Use practical indicators, operating feedback and stakeholder evidence to understand what is changing."], ["Review", "Create scheduled decision points where leaders interpret performance, risk and emerging constraints."], ["Adapt", "Revise priorities, sequence or support when evidence shows that the original plan needs to change."]].map(([name, text], index) => <article key={name} data-reveal><span>0{index + 1}</span><h3>{name}</h3><p>{text}</p></article>)}</div><aside>Continuity matters: measures, review routines and decisions are documented so internal owners can continue the discipline after the engagement.</aside></section>
    <CtaStrip title="Start with the organizational challenge—not a predetermined solution." text="Discuss the outcome, constraints and level of involvement your situation requires." label="Request an organizational assessment" href="/contact#inquiry" />
  </>;
}

function PricingPage() {
  const levels = [
    ["Level 1 · Advisory", "For leaders who need focused thinking, assessment or a strategic decision.", [["Strategic Consultation", "$175–$250/hour"], ["Executive Strategy Session", "$250–$500/session"], ["Organizational Assessment", "$1,500–$5,000"]]],
    ["Level 2 · Project-based", "Defined outcomes, practical deliverables and implementation support.", [["Startup & Formation", "$3,500–$10,000+"], ["Organizational Blueprint", "$3,500–$10,000"], ["Department Buildout", "$5,000–$20,000+"], ["Program Development & Launch", "$5,000–$25,000+"], ["Policies & SOP Infrastructure", "$3,500–$15,000+"], ["Strategic Plan", "$5,000–$20,000+"], ["Website / Digital Infrastructure", "$3,000–$15,000+"], ["Funding Strategy", "$3,500–$15,000+"]]],
    ["Level 3 · Specialized", "Proposal and funding work priced for research, compliance and complexity.", [["Local / small foundation grant", "$1,000–$2,500"], ["Medium / complex proposal", "$2,500–$5,000"], ["Major government / federal proposal", "$5,000–$10,000+"]]],
    ["Level 4 · Embedded leadership", "Fractional or interim leadership calibrated to time, authority and organizational need.", [["Light engagement", "$3,500–$5,000/month"], ["Embedded leadership", "$5,000–$8,500/month"], ["High-involvement / interim leadership", "$8,500–$15,000+/month"]]],
  ];
  const factors = [["Scope", "Number and depth of workstreams."], ["Complexity", "Stakeholders, risk, compliance and uncertainty."], ["Involvement", "Advisory, project, implementation or executive responsibility."], ["Duration", "Timeline, cadence and sustained capacity required."]];
  return <>
    <PageHero eyebrow="WSP engagement pricing" title="Clear starting points. Customized engagements." text="WSP pricing reflects organizational needs, scope, complexity, duration, risk and level of involvement—not a one-size-fits-all rate card." kind="value" action={<Link className="button" href="/contact">Request a scoped conversation</Link>} />
    <section className="section pricing-intro"><p className="eyebrow">Positioning</p><h2>WSP is selling organizational transformation—not hours.</h2><p>Public ranges help frame an initial conversation. A written scope and fee structure are developed after WSP understands the organization, the work and the result required.</p></section>
    <section className="band"><SectionHeading eyebrow="What shapes the investment" title="The same goal can require a different engagement." /><div className="four-grid">{factors.map(([name, text], index) => <article className="outcome-card" key={name} data-reveal><span>0{index + 1}</span><h3>{name}</h3><p>{text}</p></article>)}</div></section>
    <section className="section pricing-levels">{levels.map(([name, description, items], levelIndex) => <article className="pricing-level" key={String(name)} data-reveal><div><span>0{levelIndex + 1}</span><h2>{String(name)}</h2><p>{String(description)}</p></div><div className="price-list">{(items as string[][]).map(([label, price]) => <div key={label}><strong>{label}</strong><span>{price}</span></div>)}</div></article>)}</section>
    <section className="band"><SectionHeading eyebrow="Signature packages" title="Engagements built around a defined outcome." text="Included items show the typical center of each package. Items marked separately may be added, coordinated or scoped through qualified providers when appropriate." /><div className="package-grid">{packages.map((item, index) => <article className={`package-card detailed ${index === 4 ? "featured" : ""}`} key={item.name} data-reveal>{index === 4 && <span className="featured-label">Embedded leadership</span>}<p className="eyebrow">Signature package</p><h3>{item.name}</h3><p>{item.description}</p><strong>{item.price}</strong><div className="package-features"><h4>Commonly included</h4>{item.includes.map((feature) => <p className="included" key={feature}>{feature}</p>)}<h4>Scoped separately</h4>{item.separate.map((feature) => <p className="separate" key={feature}>{feature}</p>)}</div><Link className="text-link" href="/contact">Discuss this package ↗</Link></article>)}<article className="package-card detailed premium" data-reveal><p className="eyebrow">Comprehensive transformation</p><h3>Build My Organization With Me</h3><p>Move from idea through formation, structure, departments, programs, policies, staffing, technology, website, funding, operations, leadership and growth.</p><strong>$15,000–$50,000+</strong><div className="package-features"><h4>Designed to include</h4><p className="included">Multi-phase organizational blueprint</p><p className="included">Coordinated build and implementation</p><p className="included">Executive decision and progress cadence</p><h4>Scoped separately</h4><p className="separate">Third-party, legal and regulated fees</p><p className="separate">Long-term embedded leadership beyond scope</p></div><Link className="text-link" href="/contact">Discuss the full build ↗</Link></article></div></section>
    <section className="section pricing-faq"><SectionHeading eyebrow="Pricing questions" title="What the public ranges mean." /><FaqList faqs={[["Are the listed prices fixed?", "No. They are starting ranges. WSP confirms a written scope after understanding the work, timeline, complexity and level of involvement."], ["When is project pricing more appropriate?", "Project pricing fits work with defined outcomes and deliverables. Monthly structures fit recurring advisory, embedded or executive responsibility."], ["Are grant proposals included in The Fund?", "Proposal development may be priced separately when appropriate. WSP does not charge a percentage of a grant award."], ["Can outside vendor fees be included?", "WSP can coordinate professional resources and vendors. Third-party fees and regulated services are identified separately in the scope."]]} /></section>
    <section className="pricing-note"><p>Public message: customized engagements based on organizational needs, scope, complexity and level of involvement.</p><Link className="text-link" href="/contact">Discuss scope and fit ↗</Link></section>
  </>;
}

function PrivatePage() {
  return <>
    <PageHero eyebrow="Private engagements" title="Confidential. Discreet. Results-driven." text="Request a confidential conversation with WSP. Initial conversations are focused on understanding the organizational challenge, desired outcome and potential scope of support." kind="shield" action={<div className="hero-actions"><Link className="button" href="/contact#inquiry">Request a confidential executive discovery</Link><a className="text-link" href={`mailto:${WSP_EMAIL}`}>Email WSP directly ↗</a></div>} />
    <section className="section"><SectionHeading eyebrow="Private engagement options" title="Visibility on your terms." /><div className="three-grid">{[["Embedded advisor", "Work alongside the team while maintaining a defined, discreet presence."], ["Fractional executive", "Add recurring executive capacity without a full-time appointment."], ["Interim leader", "Stabilize a transition or lead a defined period of change."]].map(([name, text], index) => <article className="pillar-card" key={name} data-reveal><span>0{index + 1}</span><h3>{name}</h3><p>{text}</p></article>)}</div></section>
    <section className="band private-grid"><article data-reveal><p className="eyebrow">Built for confidentiality</p><h2>Client confidentiality matters.</h2><p>WSP does not disclose confidential client information without authorization. Engagement terms can define communication, information access, attribution, decision rights and how sensitive work is documented. Case studies and client outcomes are presented only when appropriate and permitted.</p><p>Lee C. Wallace brings an executive-level perspective to organizational decisions while recognizing that each assignment has different resources, people, risks and constraints.</p></article><ul className="check-list"><li>Defined information and decision access</li><li>Discreet strategic and executive counsel</li><li>Behind-the-scenes implementation support</li><li>Clear communication and attribution terms</li><li>Transition and knowledge-transfer planning</li></ul></section>
    <section className="section relocation"><p className="eyebrow">Remote, mobile & on-site assignments</p><h2>When the assignment requires WSP to be there, discuss it.</h2><p>WSP is based remotely and works across the United States. Travel, extended on-site involvement or temporary relocation may be considered when the scope and assignment warrant a sustained physical presence.</p></section>
    <CtaStrip title="Sensitive work deserves a direct conversation." text="Keep the initial message high-level if needed; scope, access and confidentiality terms can be discussed privately." label="Request confidential executive discovery" href="/contact#inquiry" />
  </>;
}

function ResourcesPage() {
  return <>
    <PageHero eyebrow="WSP executive resources" title="Practical insight. Strategic impact." text="WSP resources help leaders assess readiness, recognize structural pressure and make a more informed next decision." kind="knowledge" action={<a className="button" href="#resource-library">Browse the resource library</a>} />
    <section id="resource-library" className="section"><SectionHeading eyebrow="Resource library" title="Decision support for the work in front of you." text="Use these briefings and checklists to frame a leadership conversation, surface gaps and determine whether deeper assessment is needed. Each resource includes practical prompts leaders can use immediately." /><div className="resource-grid">{resources.map((resource, index) => <Link className="resource-card" href={`/resources/${resource.key}`} key={resource.key} data-reveal><span>0{index + 1} · {resource.type}</span><h3>{resource.title}</h3><p>{resource.summary}</p><div className="resource-card-topics"><small>Inside the resource</small>{resource.points.slice(0, 2).map(([title]) => <em key={title}>{title}</em>)}</div><b>Open resource ↗</b></Link>)}</div></section>
    <section className="band"><SectionHeading eyebrow="WSP can enter at any point" title="There is no single starting line." /><div className="entry-grid">{["An idea needs structure", "Operations need improvement", "Leadership needs capacity", "A strategy needs implementation", "Programs need funding", "Growth requires restructuring", "A challenge needs a path forward", "Success is ready to scale"].map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}</div></section>
    <CtaStrip title="A checklist can surface the question. WSP can help structure the answer." text="Use the resource, then start a conversation about what the organization needs next." />
  </>;
}

function ResourceDetail({ resource }: { resource: (typeof resources)[number] }) {
  const crumbs: Array<[string, string?]> = [["Home", "/"], ["Resources", "/resources"], [resource.title]];
  const related = resources.filter((item) => item.key !== resource.key).slice(0, 3);
  return <>
    <JsonLd data={[{ "@context": "https://schema.org", "@type": "Article", headline: resource.title, description: resource.summary, mainEntityOfPage: `${SITE_URL}/resources/${resource.key}`, author: { "@type": "Organization", name: WSP_NAME, url: SITE_URL }, publisher: { "@type": "Organization", name: WSP_NAME, logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo/monogram.svg` } } }, breadcrumbSchema(crumbs)]} />
    <PageHero eyebrow={resource.type} title={resource.title} text={resource.summary} kind="knowledge" breadcrumb={<Breadcrumb items={crumbs} />} action={<a className="button" href="#resource-content">Use the resource</a>} />
    <section id="resource-content" className="section resource-detail"><div data-reveal><p className="eyebrow">How to use this resource</p><h2>Bring the right questions into the room.</h2><p>{resource.intro}</p><aside>This resource provides general strategic information and does not constitute legal, accounting, insurance or other regulated professional advice.</aside></div><div className="resource-points">{resource.points.map(([title, text], index) => <article key={title} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
    <section className="band resource-reflection resource-reflection-full"><div><p className="eyebrow">Leadership reflection</p><h2>Use the checklist to identify the decision that needs structure.</h2></div><ul>{resource.reflection.map((question) => <li key={question}>{question}</li>)}</ul><Link className="button" href="/contact#inquiry">Request an organizational assessment</Link></section>
    <section className="section related-resources"><SectionHeading eyebrow="Related resources" title="Continue the leadership review." text="Each resource addresses a different organizational decision. Open the guide most closely connected to the next conversation your team needs to have." /><div className="three-grid">{related.map((item) => <Link className="number-card" href={`/resources/${item.key}`} key={item.key}><span>{item.type}</span><h3>{item.title}</h3><p>{item.summary}</p><b>↗</b></Link>)}</div></section>
    <CtaStrip title="Turn the observations into a prioritized path forward." text="Share the organizational context and the result you need." label="Start a conversation" href="/contact" />
  </>;
}

function ContactPage() {
  const [formState, setFormState] = useState<{ type: "initial" | "submitting" | "success" | "error"; message: string }>({ type: "initial", message: "" });
  const [startedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setFormState({ type: "submitting", message: "Sending your inquiry securely…" });
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(form.entries()), startedAt, turnstileToken }) });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "The inquiry could not be sent.");
      event.currentTarget.reset();
      setFormState({ type: "success", message: result.message || "Your inquiry has been sent to Wallace Strategic Partners." });
    } catch (error) {
      setFormState({ type: "error", message: error instanceof Error ? error.message : "The inquiry could not be sent. Please try again." });
    }
  }
  return <>
    <PageHero eyebrow={`${WSP_NAME} · ${WSP_DESCRIPTOR}`} title="Start with the challenge." text="Tell WSP what you are trying to accomplish. You do not need to know exactly what service you need before contacting the practice." kind="connection" action={<div className="hero-actions"><a className="button" href="#inquiry">Request an organizational assessment</a><a className="text-link" href={`mailto:${WSP_EMAIL}`}>Email WSP directly ↗</a></div>} />
    <section id="inquiry" className="section contact-layout"><form className="inquiry-form" onSubmit={submit} data-reveal><p className="eyebrow">Organizational assessment inquiry</p><h2>Provide enough context to begin.</h2><p className="form-intro">WSP uses this information to understand the organizational situation, desired outcome and possible scope. Client confidentiality matters; do not include highly sensitive information in the initial submission.</p><div className="form-grid"><label htmlFor="contact-name">Full name <span aria-hidden="true">*</span><input id="contact-name" required minLength={2} name="name" autoComplete="name" /></label><label htmlFor="contact-organization">Organization<input id="contact-organization" name="organization" autoComplete="organization" /></label><label htmlFor="contact-email">Email <span aria-hidden="true">*</span><input id="contact-email" required type="email" name="email" autoComplete="email" /></label><label htmlFor="contact-phone">Phone <small>Optional</small><input id="contact-phone" type="tel" name="phone" autoComplete="tel" /></label></div><label htmlFor="contact-building">What are you building?<textarea id="contact-building" name="building" rows={3} /></label><label htmlFor="contact-not-working">What is not working?<textarea id="contact-not-working" name="notWorking" rows={3} /></label><label htmlFor="contact-changed">What has changed?<textarea id="contact-changed" name="changed" rows={3} /></label><label htmlFor="contact-destination">Where are you trying to go?<textarea id="contact-destination" name="destination" rows={3} /></label><label htmlFor="contact-decision">What decision are you facing? <span aria-hidden="true">*</span><textarea id="contact-decision" required minLength={10} name="decision" rows={4} /></label><label htmlFor="contact-support">What support do you believe you need?<textarea id="contact-support" name="support" rows={3} /></label><label htmlFor="contact-details">Additional details<textarea id="contact-details" name="details" rows={4} /></label><label className="form-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label><TurnstileField onToken={setTurnstileToken} /><div className={`form-status ${formState.type}`} role={formState.type === "error" ? "alert" : "status"} aria-live="polite">{formState.message}</div><div className="form-submit"><button className="button" type="submit" disabled={formState.type === "submitting"}>{formState.type === "submitting" ? "Sending inquiry…" : "Send assessment inquiry"}</button><span>Engagements are subject to availability, fit, scope and applicable terms.</span></div></form>
      <aside className="contact-aside"><article className="contact-direct" data-reveal><span>Preferred contact</span><h3>Email WSP</h3><a href={`mailto:${WSP_EMAIL}`}>{WSP_EMAIL}</a><p>Email allows WSP to review the context and respond thoughtfully.</p></article>{[["02", "Confidential by design", "Keep the first message high-level if the work is sensitive. Private engagement terms can be discussed."], ["03", "Customized scope", "WSP considers the objective, urgency, complexity and level of involvement before recommending an engagement."], ["04", "Remote / Mobile", "Wallace Strategic Partners serves organizations across the United States of America."]].map(([number, heading, text]) => <article key={number} data-reveal><span>{number}</span><h3>{heading}</h3><p>{text}</p></article>)}</aside></section>
  </>;
}

function TurnstileField({ onToken }: { onToken: (token: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    if (!siteKey || !container.current) return;
    const turnstileWindow = window as typeof window & { turnstile?: { render: (target: HTMLElement, options: { sitekey: string; callback: (token: string) => void; "expired-callback": () => void }) => string } };
    const render = () => container.current && turnstileWindow.turnstile?.render(container.current, { sitekey: siteKey, callback: onToken, "expired-callback": () => onToken("") });
    if (turnstileWindow.turnstile) { render(); return; }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = render;
    document.head.appendChild(script);
    return () => script.remove();
  }, [onToken, siteKey]);
  return siteKey ? <div className="turnstile-field" ref={container} aria-label="Spam protection" /> : null;
}

function FaqList({ faqs }: { faqs: Array<[string, string]> }) {
  return <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>;
}

function FaqSection({ faqs }: { faqs: Array<[string, string]> }) {
  return <section className="section faq-section"><SectionHeading eyebrow="Frequently asked questions" title="Before the first conversation." /><FaqList faqs={faqs} /></section>;
}

function CtaStrip({ title, text, label = "Contact WSP", href = "/contact" }: { title: string; text?: string; label?: string; href?: string }) {
  return <section className="cta-strip"><div><h2>{title}</h2>{text && <p>{text}</p>}</div><Link className="button" href={href}>{label}</Link></section>;
}

function NotFoundPage() {
  return <section className="not-found"><p className="eyebrow">404 · Page not found</p><h1>This page is not part of the WSP site.</h1><p>Return to the practice overview or continue to the service pathways.</p><div><Link className="button" href="/">Go home</Link><Link className="text-link" href="/services">Explore services ↗</Link></div></section>;
}

export function WspSite({ path }: { path: string }) {
  const normalized = useMemo(() => path.replace(/^\/+|\/+$/g, "") || "home", [path]);
  let content: ReactNode;
  if (normalized === "home") content = <HomePage />;
  else if (normalized === "about") content = <AboutPage />;
  else if (normalized === "services") content = <ServicesPage />;
  else if (normalized === "who-we-serve") content = <WhoPage />;
  else if (normalized === "how-we-work") content = <ApproachPage />;
  else if (normalized === "pricing") content = <PricingPage />;
  else if (normalized === "private-engagements") content = <PrivatePage />;
  else if (normalized === "resources") content = <ResourcesPage />;
  else if (normalized === "contact") content = <ContactPage />;
  else if (normalized.startsWith("services/")) {
    const service = services.find((item) => item.key === normalized.split("/")[1]);
    content = service ? <ServiceDetail service={service} /> : <NotFoundPage />;
  } else if (normalized.startsWith("resources/")) {
    const resource = resources.find((item) => item.key === normalized.split("/")[1]);
    content = resource ? <ResourceDetail resource={resource} /> : <NotFoundPage />;
  } else content = <NotFoundPage />;
  return <Shell path={normalized}>{content}</Shell>;
}
