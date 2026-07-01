import React from "react";

function ScalableCell({ value, isWinning, disabled, cellHeight, onClick }) {
  const valueTone = value === "X" ? "text-blue-600" : value === "O" ? "text-rose-500" : "text-slate-300";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{ height: cellHeight }}
      className={`flex items-center justify-center rounded-[1.1rem] border text-[clamp(1.4rem,3vw,2.6rem)] font-black transition ${
        isWinning
          ? "border-emerald-300 bg-emerald-50 shadow-[0_0_0_2px_rgba(16,185,129,0.24)]"
          : "border-slate-200 bg-white"
      } ${disabled ? "cursor-not-allowed opacity-80" : "hover:-translate-y-0.5 hover:shadow-md"} ${valueTone}`}
      aria-label={value ? `Cell ${value}` : "Empty cell"}
    >
      {value || ""}
    </button>
  );
}

export default ScalableCell;
