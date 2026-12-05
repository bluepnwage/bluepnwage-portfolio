"use client";

import { useState } from "react";
import { STUDIES, studyAt, studyIndex } from "./studies";
import "./controls.css";

export function StudyControls({
  study,
  onChange
}: {
  study: number;
  onChange: (n: number) => void;
}) {
  const [copied, setCopied] = useState(false);
  const current = studyAt(studyIndex(study));
  const config = `study: ${current.n} ${current.name}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(config);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      className="proto-controls"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="proto-controls-label" htmlFor="proto-study">
        <span>Study</span>
        <span className="proto-controls-value">
          {String(current.n).padStart(2, "0")} {current.name}
        </span>
      </label>
      <input
        id="proto-study"
        type="range"
        min={0}
        max={STUDIES.length - 1}
        step={1}
        value={studyIndex(study)}
        aria-valuetext={`${current.n} ${current.name}`}
        onChange={(event) => onChange(studyAt(Number(event.target.value)).n)}
      />
      <button
        type="button"
        className="proto-controls-copy"
        onClick={copy}
      >
        {copied ? "Copied" : "Copy config"}
      </button>
    </form>
  );
}
