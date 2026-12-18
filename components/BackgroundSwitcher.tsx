"use client";

import { useState, type ReactNode } from "react";

const backgrounds = ["bg-white", "bg-blue-100", "bg-green-100"];

export default function BackgroundSwitcher({ children }: { children: ReactNode }) {
  const [colorIndex, setColorIndex] = useState(0);

  function changeBackground() {
    setColorIndex((current) => (current + 1) % backgrounds.length);
  }

  return (
    <div
      className={`flex-1 flex flex-col items-center justify-center gap-8 px-6 py-8 ${backgrounds[colorIndex]}`}
    >
      {children}
      <button
        type="button"
        onClick={changeBackground}
        className="rounded-lg bg-[var(--color-dark)] px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dark)]"
      >
        Hintergrundfarbe ändern
      </button>
    </div>
  );
}
