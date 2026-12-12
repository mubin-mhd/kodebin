import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FavoritesIcon } from "@shared/ui/icons/favorite-icon";

// Posisi ujung cursor (rem) dihitung dari sisi kanan & atas area aksen
const TARGETS = [
  { x: 13.5, y: 1.7 }, // 0: button
  { x: 11.5, y: 4.8 }, // 1: search input
  { x: 18.5, y: 7.8 }, // 2: revenue card
  { x: 3.0, y: 8.7 }, //  3: toggle
];
const WORDS = ["dropdown", "modal", "table"];
const CURSOR_SIZE = 1; // rem

export default function HeroCard() {
  const [step, setStep] = useState(0);
  const [pressed, setPressed] = useState(false);
  const [clickId, setClickId] = useState(0);
  const [typed, setTyped] = useState("");
  const [progress, setProgress] = useState(66);
  const [toggleOn, setToggleOn] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(setTimeout(resolve, ms));
      });
    const click = async () => {
      setPressed(true);
      setClickId((n) => n + 1);
      await wait(180);
      setPressed(false);
    };

    (async () => {
      let round = 0;
      while (!cancelled) {
        // 0: klik button
        setStep(0);
        await wait(1000);
        await click();
        await wait(900);

        // 1: klik search lalu mengetik
        setStep(1);
        await wait(1000);
        await click();
        const word = WORDS[round % WORDS.length];
        for (let i = 1; i <= word.length; i++) {
          setTyped(word.slice(0, i));
          await wait(120);
        }
        await wait(1100);
        setTyped("");

        // 2: klik card, progress bertambah
        setStep(2);
        await wait(1000);
        await click();
        setProgress(96);
        await wait(1400);
        setProgress(66);

        // 3: klik toggle
        setStep(3);
        await wait(1000);
        await click();
        setToggleOn((v) => !v);
        await wait(1000);

        round++;
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  const target = TARGETS[step];

  return (
    <div className="relative isolate overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-white via-[#f4f7fd] to-[#ebe9fb] p-6 shadow-sm">
      {/* Gradasi lembut tambahan (pastel, tanpa glow) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(110% 90% at 100% 100%, rgba(124,92,255,0.10), transparent 60%), radial-gradient(90% 80% at 0% 0%, rgba(46,168,207,0.10), transparent 55%)",
        }}
      />

      {/* Aksen mini UI elements */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block"
      >
        <div
          className={`kb-float absolute right-44 top-5 flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#5b3fd0] to-[#7c5cff] px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-slate-300/60 transition-[filter] duration-150 [animation-delay:0s] ${
            pressed && step === 0 ? "brightness-90" : ""
          }`}
        >
          <span>⚡</span> button
        </div>

        <div
          className={`kb-float absolute right-16 top-16 flex w-40 items-center gap-2 rounded-full border bg-white px-3 py-1.5 text-xs shadow-sm transition-colors duration-200 [animation-delay:1.2s] ${
            step === 1 ? "border-[#7c5cff]/60" : "border-slate-200"
          }`}
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-slate-300" />
          <span className={typed ? "text-slate-700" : "text-slate-400"}>
            {typed || "Search..."}
          </span>
          {step === 1 && typed && (
            <span className="kb-blink -ml-1.5 h-3 w-px bg-slate-700" />
          )}
        </div>

        <div className="kb-float absolute right-60 top-24 w-32 rounded-lg bg-slate-900 p-2.5 shadow-md shadow-slate-300/60 [animation-delay:2.4s]">
          <div className="h-1.5 w-10 rounded bg-white/30" />
          <div className="mt-2 h-3 w-16 rounded bg-white/80" />
          <div className="mt-2 h-1 w-full rounded bg-white/10">
            <div
              className="h-1 rounded bg-[#7c5cff] transition-[width] duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div
          className={`kb-float absolute right-8 top-32 h-5 w-9 rounded-full p-0.5 transition-colors duration-300 [animation-delay:3.2s] ${
            toggleOn ? "bg-[#2ea8cf]" : "bg-slate-300"
          }`}
        >
          <div
            className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${
              toggleOn ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </div>

        {/* Cursor animasi */}
        <div
          className="absolute z-10 transition-[right,top] duration-700 ease-in-out"
          style={{
            right: `${target.x - CURSOR_SIZE}rem`,
            top: `${target.y}rem`,
          }}
        >
          {clickId > 0 && (
            <span
              key={clickId}
              className="kb-ripple absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-slate-500/40"
            />
          )}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            className={`relative origin-top-left transition-transform duration-150 drop-shadow ${
              pressed ? "scale-90" : "scale-100"
            }`}
          >
            <path
              d="M4 2l16 9-7 2-3 7z"
              fill="#0f172a"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Konten */}
      <div className="relative flex items-start justify-between gap-4">
        <h1 className="text-4xl font-bold leading-tight text-slate-900">
          Build interfaces
          <span className="block">With atomic design</span>
        </h1>
      </div>

      <p className="relative mt-3 max-w-xl text-lg text-slate-600">
        Explore reusable UI components, patterns, and ready-to-use source code.
      </p>

      <style>{`
        @keyframes kb-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes kb-ripple {
          0% { transform: scale(0.4); opacity: 0.9; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes kb-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .kb-float { animation: kb-float 6s ease-in-out infinite; }
        .kb-ripple { animation: kb-ripple 0.6s ease-out forwards; }
        .kb-blink { animation: kb-blink 0.9s steps(1) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .kb-float, .kb-ripple, .kb-blink { animation: none; }
        }
      `}</style>
    </div>
  );
}
