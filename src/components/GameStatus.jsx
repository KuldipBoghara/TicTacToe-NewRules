import React from "react";

function GameStatus({ currentPlayer, winner }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      {winner ? (
        <div className="text-xl sm:text-2xl font-semibold text-emerald-600">
          Winner: {winner}
        </div>
      ) : (
        <div className="text-lg sm:text-xl font-medium text-slate-700">
          Current Turn:{" "}
          <span className={currentPlayer === "X" ? "text-blue-600" : "text-red-500"}>
            {currentPlayer}
          </span>
        </div>
      )}
      <p className="text-sm text-slate-500">
        Each player may have only 3 active pieces. The oldest piece is removed on a
        4th non-winning move.
      </p>
    </div>
  );
}

export default GameStatus;
