import React from "react";

function ScalableStatus({ boardSize, currentPlayer, winner, isDraw, filledCount }) {
  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">
            Configurable Game
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {boardSize} x {boardSize} board
          </h2>
        </div>

        {winner ? (
          <div className="rounded-[1.5rem] bg-emerald-50 px-5 py-4 text-emerald-700">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Winner</p>
            <p className="mt-2 text-3xl font-black">{winner}</p>
          </div>
        ) : isDraw ? (
          <div className="rounded-[1.5rem] bg-amber-50 px-5 py-4 text-amber-700">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Result</p>
            <p className="mt-2 text-3xl font-black">Draw</p>
          </div>
        ) : (
          <div className="rounded-[1.5rem] bg-slate-100 px-5 py-4 text-slate-700">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Turn</p>
            <p className={`mt-2 text-3xl font-black ${currentPlayer === "X" ? "text-blue-600" : "text-rose-500"}`}>
              {currentPlayer}
            </p>
          </div>
        )}

        <p className="text-sm leading-6 text-slate-600">
          This mode builds a fresh board from your input. The target is to complete a full
          line of length {boardSize} horizontally, vertically, or diagonally.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Total Cells
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{boardSize * boardSize}</p>
        </div>
        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Filled Cells
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{filledCount}</p>
        </div>
      </div>
    </div>
  );
}

export default ScalableStatus;
