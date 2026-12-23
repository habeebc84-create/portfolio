import Certificates from "./Certificates";
import unstop from "./unstop.json";
import {
  useReveals,
  tiltCover,
  resetTilt,
  useSectionIndicator,
} from "./motion";
import Passage from "./Passage";
import Galaxy from "./Galaxy";
import { useRef, useEffect, useState } from "react";

const GITHUB = "https://github.com/habeebc84-create";

const skillGroups = [
  {
    title: "Programming",
    items: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Vite",
      "HTML5 / CSS3",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Responsive UI/UX",
    ],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "FastAPI", "Flask", "MongoDB", "Firebase", "Supabase"],
  },
  {
    title: "AI / ML",
    items: [
      "ML model development",
      "Random Forest",
      "SVM",
      "KNN",
      "CNN-LSTM",
      "Computer vision",
      "Facial expression recognition",
      "Deepfake & image authenticity detection",
    ],
  },
  {
    title: "Data & Visualisation",
    items: [
      "Data preprocessing",
      "Exploratory analysis",
      "Data visualisation",
      "Recharts",
      "Weather & rainfall analysis",
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Git & GitHub",
      "VS Code",
      "Google AI Studio",
      "Ollama",
      "OpenRouter",
      "Vercel",
      "Netlify",
      "Figma",
    ],
  },
  {
    title: "APIs",
    items: [
      "Open-Meteo",
      "OpenWeather",
      "IMD data sources",
      "Geocoding APIs",
      "REST API integration",
    ],
  },
];

const projects = [
  {
    photo: "plans",
    summary:
      "A multilingual trip planner that turns a travel budget and interests into a day-by-day route through Karnataka.",
    name: "Karnataka Yatra AI",
    tag: "Generative AI · Travel",
    status: "Built",
    desc: "An AI-powered travel planner that generates personalised, day-wise itineraries across Karnataka from interests, budget, trip duration and destination preferences — with route guidance, estimated expenses and accommodation suggestions.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "AI integration",
      "Mapping",
      "Weather APIs",
    ],
    repo: "https://github.com/habeebc84-create/tripplanner",
  },
  {
    photo: "build",
    name: "HSN Cement & Steel",
    tag: "Full-Stack · E-Commerce",
    status: "Built",
    desc: "A construction-material commerce platform for cement and steel products, with a product catalogue, dynamic pricing, brand-priority management, admin controls, order workflow and invoice generation.",
    tech: [
      "React",
      "JavaScript / TypeScript",
      "Tailwind CSS",
      "Backend & database",
      "Deployment",
    ],
    repo: "https://github.com/habeebc84-create/2027",
  },
  {
    photo: "code",
    name: "CodeSentinel AI",
    tag: "AI · Code Review · SaaS",
    status: "Built",
    desc: "AI-powered code review and vulnerability detection platform — a Next.js 15 marketing site with a static dashboard preview, covering features, how it works, pricing, docs and blog.",
    tech: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Recharts",
    ],
    repo: "https://github.com/habeebc84-create/ai-powerd-check",
    demo: "https://ai-powerd-check.vercel.app",
  },
  {
    photo: "food",
    name: "Swagath Multicuisine Restaurant",
    tag: "Web · Restaurant",
    status: "Built",
    desc: "Official website for Swagath Multicuisine Restaurant, Kalikiri, Andhra Pradesh — full menu, Rayalaseema cuisine, tandoori and Hyderabadi dum biryani, catering and bulk orders, bookings, gallery and staff admin.",
    tech: ["Node.js", "Static website", "Vercel"],
    repo: "https://github.com/habeebc84-create/swagath",
  },
  {
    photo: "weather",
    summary:
      "A proposed dashboard for comparing live weather conditions with rainfall predictions across districts.",
    name: "Smart Weather Dashboard & Rainfall Prediction",
    tag: "AI · Weather Analytics",
    status: "Concept",
    desc: "A proposed dashboard combining weather APIs, meteorological data, machine learning and visualisation for current weather, rainfall prediction, district-level analytics and water-resource insights.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Python",
      "ML",
      "Open-Meteo",
      "OpenWeather",
    ],
  },
  {
    photo: "network",
    name: "Cloud-Based Cyber Threat Detection",
    tag: "Cybersecurity · AI",
    status: "Concept",
    desc: "A proposed SOC-style monitoring system that analyses network traffic with ML models to classify malicious activity, with a threat dashboard, alert details and model-performance visualisation.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "Random Forest",
      "SVM",
      "KNN",
      "CNN-LSTM",
      "NSL-KDD",
      "CICIDS2017",
    ],
  },
  {
    photo: "face",
    name: "Facial Expression Recognition",
    tag: "Computer Vision · Deep Learning",
    status: "Project",
    desc: "A computer vision project classifying facial expressions — happiness, sadness, anger, surprise, fear, disgust and neutral — from images or video frames, with confidence-score visualisation.",
    tech: [
      "Python",
      "OpenCV",
      "ML / Deep learning",
      "React interface (planned)",
    ],
  },
  {
    photo: "invoice",
    name: "AI Invoice & Document Processing for Indian SMBs",
    tag: "AI Automation · FinTech",
    status: "Concept",
    desc: "A concept for extracting invoice data with OCR, identifying suppliers and invoice numbers, and validating GST fields (GSTIN, CGST, SGST, IGST) with human review for uncertain extractions.",
    tech: [
      "Python",
      "OCR",
      "Document models",
      "REST APIs",
      "Databases",
      "Web dashboard",
    ],
  },
  {
    photo: "ride",
    name: "ReturnRoute — Return-Trip Matching",
    tag: "Smart Mobility · Android",
    status: "Built",
    desc: "Three separately installable Android apps from shared code — Passenger, Rider/Driver and Admin — for matching return journeys for passengers and parcels, with Firebase Google, phone and email sign-in.",
    tech: ["Kotlin", "Android", "Firebase Auth"],
    repo: "https://github.com/habeebc84-create/return-route",
  },
];

const exploring = [
  "Deepfake Detection & Image Authenticity Verification",
  "Smart Expense Tracker & Budget Management",
  "AI-Powered Food Platform — CuisineAI",
  "AI Translation App — LinguaFlow",
  "Lexicon Dictionary Application",
  "Meeting Carbon Footprint Calculator",
  "SmartTravel System using YOLOv8 for obstacle detection",
];

const hackathons = [
  "Kannada Digital Innovation Hackathon 2026",
  "Omnikon National Hackathon 2026",
  "NeuraMorphix HackForge 2026",
  "Buildathon 2026",
  "OOSC 4.0 Hackathon",
];

const courses = [
  {
    name: "Introduction to Generative AI",
    date: "Oct 2026",
    source: "Google",
  },
  {
    name: "AI Foundations",
    date: "Aug 2026",
    source: "OpenAI",
  },
  {
    name: "Claude Academy: Introduction to Claude Cowork",
    date: "Aug 2026",
    source: "Anthropic",
  },
];

const strengths = [
  "Problem-solving and analytical thinking",
  "AI-powered software development",
  "Responsive, interactive user interfaces",
  "Real-world applications of machine learning",
  "API integration and data-driven design",
  "Rapid prototyping and hackathon-oriented development",
  "Continuous learning and experimentation",
];

const socials = {
  GitHub: GITHUB,
  LinkedIn: "https://www.linkedin.com/in/habeeb-c-727a34385/",
  Unstop: "https://unstop.com/u/habeec96039",
  Instagram: "https://instagram.com/c_habeeb_12",
  "Portfolio source": GITHUB + "/portfolio",
};
const sections = {
  projects: "Work",
  about: "About",
  skills: "Skills",
  certificates: "Certificates",
};
const Arrow = ({ down = false }) => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    style={{ transform: down ? "rotate(135deg)" : "" }}
  >
    <path d="M4 20 20 4M5 4h15v15" />
  </svg>
);

const email = "habeeb.c84@gmail.com";
function Mark() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="14" />
      <ellipse cx="20" cy="20" rx="20" ry="6" transform="rotate(-36 20 20)" />
      <circle cx="32" cy="8" r="2.5" fill="currentColor" />
    </svg>
  );
}
const scenes = ["Eclipse", "Aurora", "Starlight"];
function Welcome() {
  const [scene, setScene] = useState(0);
  const enter = useRef(null);
  const [entering, setEntering] = useState(false);

  function onEnter(event) {
    // Keep native fragment navigation, focus transfer and browser history.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    setEntering(true);
  }

  useEffect(() => {
    function onKey(event) {
      if (
        event.key === "Enter" &&
        !event.repeat &&
        !event.isComposing &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.defaultPrevented &&
        event.target === document.body &&
        window.scrollY < innerHeight / 2
      ) {
        event.preventDefault();
        enter.current.click();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <section
        id="welcome"
        data-scene={scenes[scene]}
        className={entering ? "departing" : undefined}
        aria-labelledby="welcome-name"
      >
        <picture>
          <source
            media="(max-width: 600px)"
            srcSet="./photos/mountains-mobile.webp"
          />
          <img
            className="landscape"
            fetchpriority="high"
            src="./photos/mountains.webp"
            alt=""
            width="1920"
            height="1281"
          />
        </picture>
        <div className="sun" aria-hidden="true">
          <i />
        </div>
        <div className="meteors" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="welcome-bar">
          <div className="brand">
            <Mark />
            Habeeb
          </div>
          <div className="shortcuts">
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#certificates">Certificates</a>
          </div>
          <a className="availability" href="#contact">
            <i /> Open to internships
          </a>
        </div>
        <div className="welcome-title">
          <small>AI &amp; ML Developer</small>
          <h1 id="welcome-name">
            C. <em>Habeeb</em>
            <span>.</span>
          </h1>
          <p>I build web apps and machine learning tools in Chennai, India.</p>
          <a ref={enter} href="#home" className="enter" onClick={onEnter}>
            Enter Portfolio <Arrow down />
          </a>
        </div>
        <div className="welcome-bar">
          <div className="scene-picker" role="group" aria-label="Choose sky">
            {scenes.map((name, index) => (
              <button
                key={name}
                aria-label={name}
                title={name}
                aria-pressed={scene === index}
                onClick={() => setScene(index)}
              >
                <span />
              </button>
            ))}
            <small aria-live="polite">{scenes[scene]}</small>
          </div>
          <a href={GITHUB}>
            GitHub <Arrow />
          </a>
          <a href={socials.LinkedIn}>
            LinkedIn <Arrow />
          </a>
        </div>
      </section>
      {entering && <Passage finish={setEntering} />}
    </>
  );
}
function Cover({ p }) {
  return (
    <div className="art" aria-hidden="true">
      <img
        alt=""
        loading="lazy"
        decoding="async"
        fetchpriority="low"
        src={"./photos/" + p.photo + ".webp"}
      />
    </div>
  );
}
function Work() {
  const [filter, setFilter] = useState("All");
  const [selected, select] = useState(null);
  const dialog = useRef(null);
  useReveals("#projects article", filter);
  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);
  const choices = ["All", "Source available", "Concepts"];
  const visible = projects.filter(
    (p) =>
      filter === "All" ||
      (filter === "Concepts" ? p.status === "Concept" : p.repo),
  );
  return (
    <section id="projects" className="wrap">
      <div className="heading">
        <div>
          <small>01 / Portfolio</small>
          <h2>
            Selected <em>work</em>
            <span>.</span>
          </h2>
        </div>
        <div className="filters">
          {choices.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {visible.map((p, index) => (
          <article
            key={p.name}
            className={index === 0 ? "featured" : undefined}
          >
            <button
              className="card"
              aria-haspopup="dialog"
              onClick={() => select(p)}
              onPointerMove={tiltCover}
              onPointerLeave={resetTilt}
              onPointerCancel={resetTilt}
              onBlur={resetTilt}
            >
              <Cover p={p} />
              <span className="project-number" aria-hidden="true">
                {String(projects.indexOf(p) + 1).padStart(2, "0")}
              </span>
              <div className="caption">
                <small>
                  {p.status} · {p.tag}
                </small>
                <h3>{p.name}</h3>
                {index === 0 && <p>{p.summary || p.desc}</p>}
                <div className="stack">
                  {p.tech.slice(0, 3).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <span className="project-arrow" aria-hidden="true">
                <Arrow />
              </span>
            </button>
          </article>
        ))}
      </div>
      <details>
        <summary>More ideas I’m exploring</summary>
        {exploring.map((x) => (
          <p key={x}>{x}</p>
        ))}
      </details>
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClose={() => select(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {selected && (
          <div>
            <button
              className="close"
              aria-label="Close project"
              onClick={() => dialog.current.close()}
            >
              ×
            </button>
            <Cover p={selected} />
            <div className="info">
              <small>
                {selected.status} · {selected.tag}
              </small>
              <h3 id="project-title">{selected.name}</h3>
              <p>{selected.desc}</p>
              <Tags items={selected.tech} />
              <div className="actions">
                {selected.repo && (
                  <a className="primary" href={selected.repo}>
                    View source <Arrow />
                  </a>
                )}
                {selected.demo && (
                  <a href={selected.demo}>
                    Live demo <Arrow />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  );
}
function Profile() {
  const [group, setGroup] = useState(skillGroups[0]);
  return (
    <>
      <section className="wrap split" id="about">
        <div>
          <small>02 / About</small>
          <h2>
            Behind the <em>code</em>
            <span>.</span>
          </h2>
          <p>
            I’m Habeeb, a computer science student at Saveetha School of
            Engineering in Chennai. My B.Tech focuses on artificial intelligence
            and machine learning.
          </p>
          <p>
            I like working across the whole application. For Karnataka Yatra,
            that meant turning destination data into daily itineraries,
            estimating travel costs and building an interface in three
            languages.
          </p>
          <details>
            <summary>What I bring to a team</summary>
            <Tags items={strengths} />
          </details>
        </div>
        <div className="stats">
          {[
            [projects.length, "Portfolio projects"],
            [projects.filter((p) => p.repo).length, "Linked repositories"],
            [unstop.length + courses.length, "Certificates"],
            ["2029", "Expected graduation"],
          ].map(([n, label]) => (
            <div key={label}>
              <strong>{n}</strong>
              {label}
            </div>
          ))}
        </div>
      </section>
      <section className="wrap split" id="skills">
        <div>
          <small>03 / Skills</small>
          <h2>
            My <em>toolkit</em>
            <span>.</span>
          </h2>
          <div className="categories">
            {skillGroups.map((g) => (
              <button
                key={g.title}
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
              >
                {g.title}
                <Arrow />
              </button>
            ))}
          </div>
        </div>
        <div className="toolbox" aria-live="polite">
          <div className="tool-head">
            <Mark />
            <small>
              {String(skillGroups.indexOf(group) + 1).padStart(2, "0")} / 07
            </small>
          </div>
          <div key={group.title}>
            <h3>{group.title}</h3>
            <Tags items={group.items} />
          </div>
        </div>
      </section>
      <section className="wrap" id="achievements">
        <Certificates records={unstop} profile={socials.Unstop} />
        <div className="split credentials-extra">
          <div>
            <h3>Other course certificates</h3>
            {courses.map((c) => (
              <div className="record" key={c.name}>
                <small>
                  {c.source} / {c.date}
                </small>
                <h4>{c.name}</h4>
              </div>
            ))}
          </div>
          <div id="hackathons">
            <h3>Hackathons</h3>
            {hackathons.map((h) => (
              <p key={h}>{h}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function Contact() {
  const [status, setStatus] = useState("");
  const timer = useRef();
  const address = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      clearTimeout(timer.current);
      setStatus("Copied!");
      timer.current = setTimeout(() => setStatus(""), 2200);
    } catch {
      clearTimeout(timer.current);
      setStatus("Select and copy the email address below.");
      requestAnimationFrame(() => address.current?.select());
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <small>05 / Contact</small>
        <h2>
          Let’s build{" "}
          <span>
            <em>together.</em>
          </span>
        </h2>
        <div className="actions">
          <a href={"mailto:" + email}>
            {email} <Arrow />
          </a>
          <button className="secondary" onClick={copy} aria-live="polite">
            {status === "Copied!" ? status : "Copy email"}
          </button>
        </div>
        {status && status !== "Copied!" && (
          <label className="manual" role="status">
            {status}
            <input
              ref={address}
              readOnly
              value={email}
              onFocus={(e) => e.target.select()}
            />
          </label>
        )}
        <div className="social">
          {Object.entries(socials).map(([name, url]) => (
            <a key={name} href={url}>
              {name}
              <Arrow />
            </a>
          ))}
          <a href="#welcome">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
export default function App() {
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  useSectionIndicator(nav);
  useReveals(
    ".intro > *, .heading, .split > :not(.stats), .stats > div, footer .wrap",
  );
  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    // Scroll events queued before the click can arrive after the menu opens.
    const openedAt = window.scrollY;
    const onScroll = () => {
      if (window.scrollY !== openedAt) close();
    };
    const outside = (e) => {
      if (!nav.current?.contains(e.target)) close();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  useEffect(() => {
    // Reserve space only where a visible scrollbar would shift the layout
    // when a dialog locks the document.
    const root = document.documentElement;
    if (root.clientWidth < window.innerWidth)
      root.style.scrollbarGutter = "stable";

    // Back/Forward can change the section while a native dialog has the
    // rest of the page inert. Release it before the browser restores scroll.
    const closeOverlays = () => {
      setOpen(false);
      document.querySelector("dialog[open]")?.close();
    };
    window.addEventListener("popstate", closeOverlays);
    window.addEventListener("hashchange", closeOverlays);

    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    const initialY = window.scrollY;
    let cancelled = false;
    if (target)
      document.fonts.ready.then(() => {
        if (
          !cancelled &&
          location.hash.slice(1) === id &&
          window.scrollY === initialY
        )
          target.scrollIntoView({ behavior: "instant" });
      });
    return () => {
      cancelled = true;
      root.style.removeProperty("scrollbar-gutter");
      window.removeEventListener("popstate", closeOverlays);
      window.removeEventListener("hashchange", closeOverlays);
    };
  }, []);
  return (
    <>
      <Welcome />
      <header
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            setOpen(false);
            e.currentTarget.querySelector("button").focus();
          }
        }}
      >
        <nav
          ref={nav}
          aria-label="Main"
          className="wrap"
          onClick={(e) => {
            if (e.target.closest("a")) setOpen(false);
          }}
        >
          <a className="brand" href="#home">
            <Mark />
            Habeeb
          </a>
          <button
            className="menu"
            aria-controls="section-links"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <div id="section-links" className={"links " + (open ? "open" : "")}>
            {Object.entries(sections).map(([id, name]) => (
              <a href={"#" + id} key={id}>
                {name}
              </a>
            ))}
          </div>
          <a className="secondary" href="#contact">
            Let’s talk <Arrow />
          </a>
        </nav>
      </header>
      <main>
        <section id="home" tabIndex={-1} aria-label="Introduction">
          <Galaxy />
          <div className="wrap intro">
            <small>
              <i />
              Open to internships
            </small>
            <h2>
              <span>AI &amp; ML</span>{" "}
              <span>
                <em>Developer.</em>
              </span>
            </h2>
            <p>
              I study computer science at Saveetha and build tools for travel
              planning and computer vision.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                Explore work <Arrow down />
              </a>
              <a className="secondary" href={GITHUB}>
                GitHub <Arrow />
              </a>
            </div>
          </div>
          <div className="base wrap">
            <small>Chennai, India &nbsp; / &nbsp; IST</small>
            <a href="#projects">Scroll to explore ↓</a>
          </div>
        </section>
        <Work />
        <Profile />
      </main>
      <Contact />
    </>
  );
}
