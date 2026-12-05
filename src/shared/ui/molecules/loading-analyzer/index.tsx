import React from "react";
import styled from "styled-components";

/**
 * Web performance analyzer loader.
 * - ViewBox is cropped tightly around the content (no more dead padding).
 * - Four metric probes (TTFB, LCP, CLS, TBT) stream data into the page.
 * - A scan beam sweeps the page while the status line cycles through checks.
 */

const PROBES = [
  {
    id: "ttfb",
    label: "TTFB",
    color: "#00ccff",
    chip: [20, 219],
    d: "M84 230 H130 V300 H200",
    end: [200, 300],
  },
  {
    id: "lcp",
    label: "LCP",
    color: "#a78bfa",
    chip: [716, 169],
    d: "M716 180 H670 V250 H600",
    end: [600, 250],
  },
  {
    id: "cls",
    label: "CLS",
    color: "#34d399",
    chip: [228, 478],
    d: "M260 478 V430 H300 V370",
    end: [300, 370],
  },
  {
    id: "tbt",
    label: "TBT",
    color: "#fbbf24",
    chip: [488, 18],
    d: "M520 40 V70 H480 V100",
    end: [480, 100],
  },
];

const STATUS = [
  "Measuring server response…",
  "Painting largest content…",
  "Checking layout shifts…",
  "Profiling main thread…",
];

const LoaderAnalyzer = () => {
  return (
    <StyledWrapper>
      <div className="main-container">
        <svg
          className="loader"
          viewBox="0 0 800 520"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Analyzing web performance"
        >
          <defs>
            <pattern
              id="gridPattern"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path d="M20 0 H0 V20" className="grid-line" />
            </pattern>
            <radialGradient id="gridFade" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#fff" stopOpacity="1" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="gridMask">
              <rect width="800" height="520" fill="url(#gridFade)" />
            </mask>
            <radialGradient id="halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00ccff" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#00ccff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00ccff" stopOpacity="0" />
              <stop offset="85%" stopColor="#00ccff" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#7df3ff" stopOpacity="0.9" />
            </linearGradient>
            <clipPath id="pageClip">
              <rect x="200" y="130" width="400" height="240" />
            </clipPath>
          </defs>

          {/* ambient background */}
          <rect
            width="800"
            height="520"
            fill="url(#gridPattern)"
            mask="url(#gridMask)"
          />
          <ellipse cx="400" cy="235" rx="320" ry="200" fill="url(#halo)" />

          {/* traces */}
          <g>
            {PROBES.map((p) => (
              <g key={p.id} style={{ color: p.color }}>
                <path d={p.d} className="trace-base" />
                <path
                  d={p.d}
                  className={`trace-flow ${p.id}`}
                  pathLength={100}
                />
                <circle
                  cx={p.end[0]}
                  cy={p.end[1]}
                  r="3"
                  className="trace-end"
                />
                <circle
                  cx={p.end[0]}
                  cy={p.end[1]}
                  r="3"
                  className={`trace-ping ${p.id}`}
                />
                <g transform={`translate(${p.chip[0]} ${p.chip[1]})`}>
                  <rect width="64" height="22" rx="11" className="chip" />
                  <circle
                    cx="13"
                    cy="11"
                    r="3"
                    className={`chip-dot ${p.id}`}
                  />
                  <text x="23" y="15" className="chip-text">
                    {p.label}
                  </text>
                </g>
              </g>
            ))}
          </g>

          {/* browser */}
          <g id="browser">
            <rect
              x="200"
              y="100"
              width="400"
              height="270"
              rx="10"
              className="browser-frame"
            />
            <path
              d="M200 110 a10 10 0 0 1 10 -10 H590 a10 10 0 0 1 10 10 V130 H200 Z"
              className="browser-top"
            />
            <circle cx="218" cy="115" r="3.5" fill="#ff5f57" />
            <circle cx="231" cy="115" r="3.5" fill="#febc2e" />
            <circle cx="244" cy="115" r="3.5" fill="#28c840" />
            <rect
              x="262"
              y="107"
              width="320"
              height="16"
              rx="8"
              className="url-pill"
            />
            {STATUS.map((s, i) => (
              <text
                key={s}
                x="276"
                y="118"
                className="status"
                style={{ animationDelay: `${i * 2}s` }}
              >
                {s}
              </text>
            ))}

            {/* skeleton page */}
            <g>
              <rect
                x="220"
                y="146"
                width="360"
                height="64"
                className="skeleton"
                style={{ animationDelay: "0s" }}
              />
              <rect
                x="220"
                y="222"
                width="220"
                height="10"
                className="skeleton"
                style={{ animationDelay: "0.15s" }}
              />
              <rect
                x="220"
                y="240"
                width="300"
                height="10"
                className="skeleton"
                style={{ animationDelay: "0.3s" }}
              />
              <rect
                x="220"
                y="266"
                width="110"
                height="58"
                className="skeleton"
                style={{ animationDelay: "0.45s" }}
              />
              <rect
                x="345"
                y="266"
                width="110"
                height="58"
                className="skeleton"
                style={{ animationDelay: "0.6s" }}
              />
              <rect
                x="470"
                y="266"
                width="110"
                height="58"
                className="skeleton"
                style={{ animationDelay: "0.75s" }}
              />
            </g>

            {/* progress */}
            <rect
              x="220"
              y="344"
              width="360"
              height="4"
              rx="2"
              className="progress-track"
            />
            <rect
              x="220"
              y="344"
              width="360"
              height="4"
              rx="2"
              className="progress-fill"
            />

            {/* scan beam */}
            <g clipPath="url(#pageClip)">
              <rect
                x="200"
                y="90"
                width="400"
                height="44"
                fill="url(#beam)"
                className="beam"
              />
            </g>
          </g>
        </svg>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .main-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    overflow: hidden;
  }

  .loader {
    width: 100%;
    height: 100%;
    max-width: 720px;
    display: block;
  }

  .grid-line {
    stroke: #2a3340;
    stroke-width: 0.6;
    fill: none;
  }

  .browser-frame {
    fill: #0d1117;
    stroke: #3a4452;
    stroke-width: 1;
    filter: drop-shadow(0 0 18px rgba(0, 204, 255, 0.12))
      drop-shadow(0 8px 16px rgba(0, 0, 0, 0.7));
  }

  .browser-top {
    fill: #161b22;
  }

  .url-pill {
    fill: #0d1117;
    stroke: #2a3340;
    stroke-width: 0.8;
  }

  .status {
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-size: 9px;
    fill: #7df3ff;
    opacity: 0;
    animation: statusCycle 8s linear infinite;
  }

  @keyframes statusCycle {
    0% {
      opacity: 0;
    }
    3% {
      opacity: 1;
    }
    22% {
      opacity: 1;
    }
    25% {
      opacity: 0;
    }
    100% {
      opacity: 0;
    }
  }

  .skeleton {
    fill: #222a35;
    rx: 4;
    ry: 4;
    animation: pulse 1.8s ease-in-out infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      fill: #222a35;
    }
    50% {
      fill: #3a4656;
    }
  }

  .progress-track {
    fill: #1c232d;
  }

  .progress-fill {
    fill: #00ccff;
    transform-box: fill-box;
    transform-origin: left center;
    animation: progress 8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    filter: drop-shadow(0 0 4px #00ccff);
  }

  @keyframes progress {
    0% {
      transform: scaleX(0.02);
    }
    90% {
      transform: scaleX(1);
    }
    100% {
      transform: scaleX(1);
      opacity: 0;
    }
  }

  .beam {
    animation: scan 2.6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
  }

  @keyframes scan {
    0% {
      transform: translateY(0);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(238px);
      opacity: 0;
    }
  }

  /* traces */
  .trace-base {
    fill: none;
    stroke: currentColor;
    stroke-width: 1;
    opacity: 0.18;
    stroke-linejoin: round;
  }

  .trace-flow {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 18 82;
    stroke-dashoffset: 100;
    animation: flow 2.4s linear infinite;
    filter: drop-shadow(0 0 5px currentColor);
  }
  .trace-flow.lcp {
    animation-delay: -0.6s;
  }
  .trace-flow.cls {
    animation-delay: -1.2s;
  }
  .trace-flow.tbt {
    animation-delay: -1.8s;
  }

  @keyframes flow {
    from {
      stroke-dashoffset: 100;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  .trace-end {
    fill: currentColor;
  }

  .trace-ping {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.2;
    transform-box: fill-box;
    transform-origin: center;
    animation: ping 2.4s ease-out infinite;
  }
  .trace-ping.lcp {
    animation-delay: -0.6s;
  }
  .trace-ping.cls {
    animation-delay: -1.2s;
  }
  .trace-ping.tbt {
    animation-delay: -1.8s;
  }

  @keyframes ping {
    0%,
    70% {
      transform: scale(1);
      opacity: 0;
    }
    75% {
      opacity: 0.9;
    }
    100% {
      transform: scale(4.5);
      opacity: 0;
    }
  }

  /* metric chips */
  .chip {
    fill: #0d1117;
    stroke: currentColor;
    stroke-opacity: 0.5;
    stroke-width: 1;
  }

  .chip-dot {
    fill: currentColor;
    animation: blink 1.2s ease-in-out infinite;
  }
  .chip-dot.lcp {
    animation-delay: -0.3s;
  }
  .chip-dot.cls {
    animation-delay: -0.6s;
  }
  .chip-dot.tbt {
    animation-delay: -0.9s;
  }

  @keyframes blink {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.25;
    }
  }

  .chip-text {
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    fill: #e6edf3;
  }

  @media (prefers-reduced-motion: reduce) {
    .beam,
    .trace-flow,
    .trace-ping,
    .skeleton,
    .chip-dot,
    .progress-fill {
      animation: none;
    }
    .status:first-of-type {
      opacity: 1;
    }
    .trace-flow {
      stroke-dashoffset: 0;
      stroke-dasharray: none;
      opacity: 0.6;
    }
    .progress-fill {
      transform: scaleX(0.5);
    }
  }
`;

export default LoaderAnalyzer;
