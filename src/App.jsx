import React, { useState } from "react";
import GameModeTabs from "./components/GameModeTabs.jsx";
import InfiniteGamePanel from "./components/InfiniteGamePanel.jsx";
import ScalableGamePanel from "./components/ScalableGamePanel.jsx";

const tabs = [
  {
    id: "infinite",
    label: "Infinite Board",
    title: "Current rotating-piece mode",
    description: "Keeps the existing 3x3 scenario with only three active pieces per player.",
  },
  {
    id: "scalable",
    label: "Scalable Board",
    title: "Choose your board size",
    description: "Enter n to generate an n x n board and win by placing n in a row.",
  },
];

function App() {
  const [activeTab, setActiveTab] = useState("infinite");

  const activeConfig = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="rounded-[2rem] border border-slate-200/80 bg-white/85 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="flex flex-col gap-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-700">
                Tic Tac Toe Playground
              </p>
              <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                    Switch between the existing infinite mode and a scalable board.
                  </h1>
                  <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
                    The original scenario stays available as-is. The second tab creates a
                    fresh n x n game from a size entered by the player.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-600">
                  <span className="font-semibold text-slate-900">{activeConfig.title}</span>
                  <p className="mt-1">{activeConfig.description}</p>
                </div>
              </div>
            </div>

            <GameModeTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
          </div>
        </header>

        <main>
          {activeTab === "infinite" ? <InfiniteGamePanel /> : <ScalableGamePanel />}
        </main>
      </div>
    </div>
  );
}

export default App;
