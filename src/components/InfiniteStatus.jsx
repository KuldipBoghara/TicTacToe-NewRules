import React from "react";

function InfiniteStatus({ currentPlayer, winner, history }) {
  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">
            Current Scenario
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">Rotating 3-piece battle</h2>
        </div>

        {winner ? (
          <div className="rounded-[1.5rem] bg-emerald-50 px-5 py-4 text-emerald-700">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Winner</p>
            <p className="mt-2 text-3xl font-black">{winner}</p>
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
          The logic is unchanged: every player can keep only three live marks on the board.
          A fourth non-winning move removes that player&apos;s oldest mark.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            X Active Cells
          </p>
          <p className="mt-2 text-2xl font-bold text-blue-600">{history.X.length}</p>
        </div>
        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            O Active Cells
          </p>
          <p className="mt-2 text-2xl font-bold text-rose-500">{history.O.length}</p>
        </div>
      </div>
    </div>
  );
}

export default InfiniteStatus;
