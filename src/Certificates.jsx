import { useEffect, useRef, useState } from "react";
import { useReveals } from "./motion";
import "./certificates.css";

const perPage = 6;
const displayDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const dateOf = (record) => displayDate.format(new Date(record.issued));
const imageOf = (record) => "./certificates/" + record.id + ".png";
const original = (record) =>
  "https://unstop.com/certificate-preview/" + record.id;

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <svg
        width="17"
        height="17"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <path d="M4 16 16 4M4 4h12v12" />
      </svg>
    </a>
  );
}

export default function Certificates({ records, profile }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  useReveals(".certificate", `${page}:${query}`);
  const [selected, setSelected] = useState(null);
  const [missing, setMissing] = useState(new Set());
  function markMissing(id) {
    setMissing((previous) => new Set(previous).add(id));
  }
  const results = useRef(null);
  const viewer = useRef(null);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const filtered = records.filter((record) => {
    const text = [record.title, record.issuer, record.type, dateOf(record)]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => text.includes(term));
  });
  const start = page * perPage;
  const current = filtered.slice(start, start + perPage);
  const active = selected === null ? null : filtered[selected];

  useEffect(() => {
    if (!active) return;
    if (!viewer.current.open) viewer.current.showModal();
    viewer.current.scrollTop = 0;
  }, [active]);

  function search(text) {
    setPage(0);
    setQuery(text);
  }
  function changePage(delta) {
    setPage(page + delta);
    results.current.focus({ preventScroll: true });
    results.current.scrollIntoView({ block: "start" });
  }
  function step(delta) {
    if (filtered.length < 2) return;
    setSelected((selected + delta + filtered.length) % filtered.length);
  }
  return (
    <div id="certificates">
      <div className="heading">
        <div>
          <small>04 / Achievements</small>
          <h2>
            Certificates<span>.</span>
          </h2>
        </div>
        <ExternalLink href={profile}>View Unstop profile</ExternalLink>
      </div>
      <div className="cert-tools" ref={results} tabIndex={-1}>
        <h3>
          Unstop <span>({records.length})</span>
        </h3>
        <label className="cert-search">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            aria-label="Search Unstop certificates"
            placeholder="Search certificates or issuers"
            value={query}
            onChange={(event) => search(event.target.value)}
          />
        </label>
      </div>
      <div className="cert-grid">
        {current.map((record, index) => (
          <button
            className="certificate"
            key={record.id}
            aria-haspopup="dialog"
            onClick={() => setSelected(start + index)}
          >
            {missing.has(record.id) ? (
              <span className="preview-missing">Preview unavailable</span>
            ) : (
              <img
                loading="lazy"
                decoding="async"
                src={imageOf(record)}
                onError={() => markMissing(record.id)}
                alt=""
              />
            )}
            <span className="cert-summary">
              <small>
                {record.type} · {dateOf(record)}
              </small>
              <strong>{record.title}</strong>
              <span className="cert-issuer">{record.issuer}</span>
              <span className="cert-open">
                View certificate <span aria-hidden="true">→</span>
              </span>
            </span>
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="no-certs" role="status">
          <p>No certificates match this search.</p>
          <button className="secondary" onClick={() => search("")}>
            Clear search
          </button>
        </div>
      ) : (
        <div className="cert-pages">
          <button
            className="secondary"
            disabled={!page}
            onClick={() => changePage(-1)}
          >
            Previous
          </button>
          <span role="status">
            {start + 1}–{start + current.length} of {filtered.length}
          </span>
          <button
            className="secondary"
            disabled={start + perPage >= filtered.length}
            onClick={() => changePage(1)}
          >
            Next
          </button>
        </div>
      )}
      <dialog
        className="cert-viewer"
        ref={viewer}
        aria-labelledby="cert-title"
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
        onClose={() => setSelected(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div>
          <div className="cert-controls">
            <button
              disabled={filtered.length < 2}
              onClick={() => step(-1)}
              aria-label="Previous certificate"
            >
              ←
            </button>
            <span aria-live="polite">
              {selected + 1} of {filtered.length}
            </span>
            <button
              disabled={filtered.length < 2}
              onClick={() => step(1)}
              aria-label="Next certificate"
            >
              →
            </button>
            <button
              aria-label="Close certificate"
              onClick={() => viewer.current.close()}
            >
              ×
            </button>
          </div>
          {active && (
            <>
              {missing.has(active.id) ? (
                <div className="preview-missing" role="status">
                  Open the original certificate on Unstop.
                </div>
              ) : (
                <img
                  key={active.id}
                  src={imageOf(active)}
                  onError={() => markMissing(active.id)}
                  alt={"Certificate of " + active.type + " for " + active.title}
                />
              )}
              <div key={"detail-" + active.id} className="cert-detail">
                <h3 id="cert-title">{active.title}</h3>
                <p>
                  {active.issuer} · {dateOf(active)}
                </p>
                <div className="actions">
                  <ExternalLink href={original(active)}>
                    Open on Unstop
                  </ExternalLink>
                  {!missing.has(active.id) && (
                    <ExternalLink href={imageOf(active)}>
                      View full size
                    </ExternalLink>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
