import React from "react";

function InfiniteCell({ value, isWinning, disabled, onClick }) {
  const valueTone = value === "X" ? "text-blue-600" : value === "O" ? "text-rose-500" : "text-slate-300";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex h-24 w-24 items-center justify-center rounded-[1.35rem] border text-5xl font-black transition sm:h-28 sm:w-28 ${
        isWinning
          ? "border-emerald-300 bg-emerald-50 shadow-[0_0_0_2px_rgba(16,185,129,0.24)]"
          : "border-slate-200 bg-white"
      } ${disabled ? "cursor-not-allowed opacity-80" : "hover:-translate-y-1 hover:shadow-lg"} ${valueTone}`}
      aria-label={value ? `Cell ${value}` : "Empty cell"}
    >
      {value || ""}
    </button>
  );
}

export default InfiniteCell;
