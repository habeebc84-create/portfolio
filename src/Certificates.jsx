import { useLayoutEffect, useRef, useState } from "react";
import { useReveals } from "./motion";
import "./certificates.css";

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
  useReveals(".certificate");
  const [selected, setSelected] = useState(null);
  const [missing, setMissing] = useState(new Set());
  function markMissing(id) {
    setMissing((previous) => new Set(previous).add(id));
  }
  const viewer = useRef(null);
  const [direction, setDirection] = useState(0);
  const active = selected === null ? null : records[selected];

  useLayoutEffect(() => {
    if (!active) return;
    if (!viewer.current.open) viewer.current.showModal();
    viewer.current.scrollTop = 0;
  }, [active]);

  function step(delta) {
    if (records.length < 2) return;
    setDirection(delta);
    setSelected((index) => (index + delta + records.length) % records.length);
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
        <ExternalLink href={profile}>View all on Unstop</ExternalLink>
      </div>
      <div className="cert-grid">
        {records.map((record, index) => (
          <button
            className="certificate"
            key={record.id}
            aria-haspopup="dialog"
            onClick={() => setSelected(index)}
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
              {index === 0 && (
                <span className="cert-featured">Featured certificate</span>
              )}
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
      <dialog
        className="cert-viewer"
        data-direction={direction}
        ref={viewer}
        aria-labelledby="cert-title"
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
        onClose={() => {
          setSelected(null);
          setDirection(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div>
          <div className="cert-controls">
            <button
              disabled={records.length < 2}
              onClick={() => step(-1)}
              aria-label="Previous certificate"
            >
              ←
            </button>
            <span aria-live="polite">
              {selected + 1} of {records.length}
            </span>
            <button
              disabled={records.length < 2}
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
            <div className="cert-slide" key={active.id}>
              {missing.has(active.id) ? (
                <div className="preview-missing" role="status">
                  Open the original certificate on Unstop.
                </div>
              ) : (
                <img
                  src={imageOf(active)}
                  onError={() => markMissing(active.id)}
                  alt={"Certificate of " + active.type + " for " + active.title}
                />
              )}
              <div className="cert-detail">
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
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
