import React from "react";

const valueStyles = {
  X: "text-blue-600",
  O: "text-red-500",
};

function Square({ value, onClick, isWinning, disabled }) {
  const base =
    "h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 rounded-2xl border border-slate-200 bg-white text-4xl sm:text-5xl md:text-6xl font-semibold shadow-sm transition-all duration-150";
  const hover = disabled
    ? "cursor-not-allowed opacity-70"
    : "cursor-pointer hover:-translate-y-1 hover:shadow-md active:scale-95";
  const highlight = isWinning ? "ring-2 ring-emerald-400 shadow-emerald-200" : "";
  const valueStyle = value ? valueStyles[value] : "text-slate-300";
  const pop = value ? "animate-pop" : "";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${hover} ${highlight} ${valueStyle} ${pop}`}
      aria-label={value ? `Square ${value}` : "Empty square"}
    >
      {value || ""}
    </button>
  );
}

export default Square;
