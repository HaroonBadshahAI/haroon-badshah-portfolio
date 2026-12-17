"use client";

import { useState } from "react";

interface Props {
  name: string;
  live?: string;
  preview?: string;
  repo: string;
}

/**
 * Live-view gallery preview for a project card.
 * Shows a real screenshot of the live site (or the GitHub repo preview
 * image when there is no live deployment). "Live view" swaps the
 * screenshot for the actual site in an iframe — the live sites send no
 * X-Frame-Options / frame-ancestors block (checked 2026-12-18), and the
 * screenshot + Live link remain the fallback.
 */
export default function ProjectPreview({ name, live, preview, repo }: Props) {
  const [liveView, setLiveView] = useState(false);
  const repoPath = repo.replace("https://github.com/", "");
  const img = preview ?? `https://opengraph.githubassets.com/1/${repoPath}`;
  const host = live ? new URL(live).hostname : `github.com/${repoPath}`;

  return (
    <div className="preview">
      <div className="preview-bar" aria-hidden="true">
        <span className="preview-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="preview-host">{host}</span>
        <span className={`preview-badge${live ? " is-live" : ""}`}>
          {live ? "● Live" : "GitHub"}
        </span>
      </div>
      <div className="preview-frame">
        {liveView && live ? (
          <iframe
            src={live}
            title={`${name} — live view`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img}
              alt={`${name} ${live ? "live site" : "GitHub repository"} preview`}
              loading="lazy"
            />
            {live ? (
              <button
                type="button"
                className="preview-play"
                onClick={() => setLiveView(true)}
                aria-label={`Open live view of ${name}`}
              >
                ▶ Live view
              </button>
            ) : null}
          </>
        )}
      </div>
      {liveView && live ? (
        <button
          type="button"
          className="preview-close"
          onClick={() => setLiveView(false)}
        >
          ✕ Close live view
        </button>
      ) : null}
    </div>
  );
}
