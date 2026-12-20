import { useReveals, tiltCover } from "./motion";
import Knot from "./Knot";
import { useEffect, useState } from "react";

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
    name: "Swagath Multicuisine Restaurant",
    tag: "Web · Restaurant",
    status: "Built",
    desc: "Official website for Swagath Multicuisine Restaurant, Kalikiri, Andhra Pradesh — full menu, Rayalaseema cuisine, tandoori and Hyderabadi dum biryani, catering and bulk orders, bookings, gallery and staff admin.",
    tech: ["Node.js", "Static website", "Vercel"],
    repo: "https://github.com/habeebc84-create/swagath",
  },
  {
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

// Certificates issued, by name — 13 listed.
const certificates = [
  {
    name: "ProduScope 2026: The Product Case Study Competition",
    type: "Certificate of Participation",
    date: "Oct 2026",
    source: "Unstop",
  },
  {
    name: "CODEFUSION 2k26",
    type: "Certificate of Participation",
    date: "Oct 2026",
    source: "Unstop",
  },
  {
    name: "Round 1 - Assessment of TVS Credit E.P.I.C 8.0 — IT Challenge",
    type: "Certificate of Participation",
    date: "Oct 2026",
    source: "Unstop",
  },
  {
    name: "Introduction to Generative AI",
    type: "Course certificate",
    date: "Oct 2026",
    source: "Google",
  },
  {
    name: "IdeaForge of Buildathon 2026",
    type: "Certificate of Participation",
    date: "Aug 2026",
    source: "Unstop",
  },
  {
    name: "Sangyan Hackathon",
    type: "Certificate of Excellence in Submission through Unstop",
    date: "Oct 2026",
    source: "Unstop",
  },
  {
    name: "NeuraMorphix HackForge 2026",
    type: "Certificate of Participation",
    date: "Oct 2026",
    source: "Unstop",
  },
  {
    name: "Omnikon National Hackathon 2026",
    type: "Certificate of Participation",
    date: "Sep 2026",
    source: "Unstop",
  },
  {
    name: "AI Foundations",
    type: "Course certificate",
    date: "Aug 2026",
    source: "OpenAI",
  },
  {
    name: "Claude Academy: Introduction to Claude Cowork",
    type: "Course certificate",
    date: "Aug 2026",
    source: "Anthropic",
  },
  {
    name: "OOSC 4.0 Hackathon of Opportunity Open Source Conference (OOSC) - 4.0",
    type: "Certificate of Participation",
    date: "Aug 2026",
    source: "Unstop",
  },
  {
    name: "HackDevengers 1.0 of HackDevengers",
    type: "Certificate of Participation",
    date: "Aug 2026",
    source: "Unstop",
  },
  {
    name: "3SVK SEASON: 2 - Evaluation Round of “National Cloud",
    type: "Certificate of Participation",
    date: "Aug 2026",
    source: "Unstop",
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
  achievements: "Achievements",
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

function Project({ p, index }) {
  return (
    <article className={index < 2 ? "feature" : ""}>
      {index < 2 && (
        <a
          className="cover"
          onPointerMove={tiltCover}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
          href={p.repo}
          aria-label={"Open " + p.name + " on GitHub"}
        >
          <img src={index ? "./steel.svg" : "./travel.svg"} alt="" />
          <span>
            {index ? "HSN" : "Yatra"}
            <small>{index ? "CEMENT & STEEL" : "KARNATAKA · AI"}</small>
          </span>
          <i>
            <Arrow />
          </i>
        </a>
      )}
      <details>
        <summary>
          <div>
            <small>
              {p.status} &nbsp; / &nbsp; {p.tag}
            </small>
            <h3>{p.name}</h3>
          </div>
        </summary>
        <p>{p.desc}</p>
        <p className="tech">{p.tech.join(" · ")}</p>
        <div className="actions">
          {p.repo && (
            <a href={p.repo}>
              View source <Arrow />
            </a>
          )}
          {p.demo && (
            <a href={p.demo}>
              Live demo <Arrow />
            </a>
          )}
        </div>
      </details>
    </article>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All");
  useReveals(filter);
  useEffect(() => {
    const jump = () =>
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    document.fonts.ready.then(jump);
  }, []);
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setMenu(false);
            e.currentTarget.querySelector("button").focus();
          }
        }}
      >
        <nav
          className="wrap"
          onClick={(e) => {
            if (e.target.closest("a")) setMenu(false);
          }}
        >
          <a href="#home" className="logo" aria-label="C. Habeeb home">
            CH<b>.</b>
          </a>
          <div className={menu ? "links open" : "links"}>
            {Object.entries(sections).map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
          </div>
          <a href="#contact" className="talk">
            Let's talk <Arrow />
          </a>
          <button
            className="menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? "Close" : "Menu"}
          </button>
        </nav>
      </header>
      <main className="wrap">
        <section id="home">
          <div className="intro">
            <small>
              <i className="dot" />
              Available for internships
            </small>
            <h1 aria-label="C. Habeeb">
              {"C. Habeeb".split("").map((letter, i) => (
                <span aria-hidden="true" key={i} style={{ "--index": i }}>
                  {letter === " " ? "\u00a0" : letter}
                </span>
              ))}
            </h1>
            <em>AI &amp; ML Developer</em>
            <p>
              I’m a developer in Chennai building AI travel planners and
              computer vision tools.
            </p>
            <div className="actions">
              <a className="pill" href="#projects">
                Explore work <Arrow down />
              </a>
              <a href={GITHUB}>
                GitHub <Arrow />
              </a>
            </div>
          </div>
          <Knot />
        </section>
        <section id="projects">
          <div className="heading">
            <h2>
              Selected work<b>.</b>
            </h2>
            <div className="filters" role="group" aria-label="Filter projects">
              {["All", "Source available", "Concepts"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="gallery">
            {projects.map(
              (p, i) =>
                (filter === "All" ||
                  (filter === "Concepts"
                    ? p.status === "Concept"
                    : p.repo)) && <Project key={p.name} p={p} index={i} />,
            )}
          </div>
          <details>
            <summary>Ideas in development</summary>
            <p>{exploring.join(" · ")}</p>
          </details>
        </section>
        <section id="about" className="split">
          <h2>
            About me<b>.</b>
          </h2>
          <div>
            <h3>
              I’m a computer science student at Saveetha School of Engineering,
              SIMATS, Chennai.
            </h3>
            <p>
              My B.Tech focuses on artificial intelligence and machine learning.
              I enjoy turning models into tools people can use, from the first
              data experiments to the interface and deployment.
            </p>
            <small>Expected graduation · 2029</small>
            <details>
              <summary>Strengths</summary>
              <p>{strengths.join(" · ")}</p>
            </details>
          </div>
        </section>
        <section id="skills" className="split">
          <h2>
            Skills<b>.</b>
          </h2>
          <div>
            {skillGroups.map((g) => (
              <details key={g.title}>
                <summary>{g.title}</summary>
                <p>{g.items.join(" · ")}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="achievements" className="split">
          <h2>
            Achievements<b>.</b>
          </h2>
          <div>
            <h3>Shipped products</h3>
            <p>
              Karnataka Yatra AI covers 34 destinations in three languages. I
              also built a client storefront for HSN Cement &amp; Steel and a
              12-page product site for CodeSentinel AI.
            </p>
            <div id="hackathons">
              <h3>Hackathons</h3>
              <p>{hackathons.join(" · ")}</p>
            </div>
            <h3>Certificates ({certificates.length})</h3>
            {certificates.map((c) => (
              <details key={c.name}>
                <summary>{c.name}</summary>
                <p>
                  {c.type} · {c.source} · {c.date}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <small>
            <i className="dot" />
            Available for internships
          </small>
          <h2>
            Let’s <em>talk.</em>
          </h2>
          <a className="email" href="mailto:habeeb.c84@gmail.com">
            habeeb.c84@gmail.com <Arrow />
          </a>
          <div className="actions">
            {Object.entries(socials).map(([label, url]) => (
              <a key={label} href={url}>
                {label} <Arrow />
              </a>
            ))}
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
