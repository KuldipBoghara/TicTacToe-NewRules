import React from "react";

function GameModeTabs({ tabs, activeTab, onChange }) {
  return (
    <div className="inline-flex w-full flex-wrap gap-3 rounded-[1.5rem] border border-slate-200 bg-slate-100/80 p-2">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`flex-1 rounded-[1.1rem] px-4 py-3 text-left text-sm font-semibold transition ${
              isActive
                ? "bg-slate-900 text-white shadow-lg shadow-slate-900/15"
                : "bg-transparent text-slate-600 hover:bg-white hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default GameModeTabs;
