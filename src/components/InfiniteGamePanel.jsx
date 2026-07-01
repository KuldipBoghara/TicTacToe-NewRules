import React, { useEffect, useState } from "react";
import InfiniteStatus from "./InfiniteStatus.jsx";
import InfiniteBoardGrid from "./InfiniteBoardGrid.jsx";

const BOARD_SIZE = 3;
const PLAYER_SEQUENCE = ["X", "O"];
const initialBoard = Array(BOARD_SIZE * BOARD_SIZE).fill(null);
const initialHistory = { X: [], O: [] };

function getInfiniteWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }

  return { winner: null, line: [] };
}

function InfiniteGamePanel() {
  const [board, setBoard] = useState(initialBoard);
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [history, setHistory] = useState(initialHistory);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);

  useEffect(() => {
    document.title = winner
      ? `Infinite Mode Winner: ${winner}`
      : `Infinite Mode Turn: ${currentPlayer}`;
  }, [currentPlayer, winner]);

  const handleCellClick = (index) => {
    if (winner || board[index] !== null) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;

    const nextHistory = {
      ...history,
      [currentPlayer]: [...history[currentPlayer], index],
    };

    const result = getInfiniteWinner(nextBoard);
    if (result.winner) {
      setBoard(nextBoard);
      setHistory(nextHistory);
      setWinner(result.winner);
      setWinningLine(result.line);
      return;
    }

    if (nextHistory[currentPlayer].length > 3) {
      const [oldest, ...rest] = nextHistory[currentPlayer];
      nextHistory[currentPlayer] = rest;
      nextBoard[oldest] = null;
    }

    setBoard(nextBoard);
    setHistory(nextHistory);
    setCurrentPlayer(currentPlayer === PLAYER_SEQUENCE[0] ? PLAYER_SEQUENCE[1] : PLAYER_SEQUENCE[0]);
  };

  const handleRestart = () => {
    setBoard(initialBoard);
    setCurrentPlayer("X");
    setHistory(initialHistory);
    setWinner(null);
    setWinningLine([]);
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
        <InfiniteStatus currentPlayer={currentPlayer} winner={winner} history={history} />
      </div>

      <div className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
        <div className="flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Infinite Board Mode</h2>
            <p className="mt-2 text-sm text-slate-600">
              This preserves the current rule set: the board is 3 x 3, each player keeps
              only three active marks, and the oldest mark disappears on the next valid move.
            </p>
          </div>

          <InfiniteBoardGrid
            board={board}
            winningLine={winningLine}
            onCellClick={handleCellClick}
            disabled={Boolean(winner)}
          />

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex w-fit items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            Restart Infinite Mode
          </button>
        </div>
      </div>
    </section>
  );
}

export default InfiniteGamePanel;
