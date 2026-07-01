import React, { useEffect, useMemo, useState } from "react";
import ScalableBoardGrid from "./ScalableBoardGrid.jsx";
import ScalableStatus from "./ScalableStatus.jsx";

function createBoard(size) {
  return Array(size * size).fill(null);
}

function getScalableWinner(board, size) {
  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const startIndex = row * size + col;
      const player = board[startIndex];

      if (!player) {
        continue;
      }

      for (const [rowStep, colStep] of directions) {
        const line = [startIndex];

        for (let offset = 1; offset < size; offset += 1) {
          const nextRow = row + rowStep * offset;
          const nextCol = col + colStep * offset;

          if (nextRow < 0 || nextRow >= size || nextCol < 0 || nextCol >= size) {
            break;
          }

          const nextIndex = nextRow * size + nextCol;
          if (board[nextIndex] !== player) {
            break;
          }

          line.push(nextIndex);
        }

        if (line.length === size) {
          return { winner: player, line };
        }
      }
    }
  }

  return { winner: null, line: [] };
}

function ScalableGamePanel() {
  const [pendingSize, setPendingSize] = useState("4");
  const [boardSize, setBoardSize] = useState(4);
  const [board, setBoard] = useState(() => createBoard(4));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);

  const filledCount = useMemo(
    () => board.reduce((count, value) => count + (value ? 1 : 0), 0),
    [board]
  );
  const isDraw = !winner && filledCount === board.length;

  useEffect(() => {
    document.title = winner
      ? `Scalable Mode Winner: ${winner}`
      : `Scalable ${boardSize}x${boardSize} Turn: ${currentPlayer}`;
  }, [boardSize, currentPlayer, winner]);

  const startNewBoard = (event) => {
    event.preventDefault();

    const nextSize = Number.parseInt(pendingSize, 10);
    if (Number.isNaN(nextSize) || nextSize < 3 || nextSize > 10) {
      return;
    }

    setBoardSize(nextSize);
    setBoard(createBoard(nextSize));
    setCurrentPlayer("X");
    setWinner(null);
    setWinningLine([]);
  };

  const handleCellClick = (index) => {
    if (winner || board[index] !== null) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;

    const result = getScalableWinner(nextBoard, boardSize);
    setBoard(nextBoard);

    if (result.winner) {
      setWinner(result.winner);
      setWinningLine(result.line);
      return;
    }

    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const handleRestart = () => {
    setBoard(createBoard(boardSize));
    setCurrentPlayer("X");
    setWinner(null);
    setWinningLine([]);
  };

  const parsedSize = Number.parseInt(pendingSize, 10);
  const sizeError =
    pendingSize.trim() === ""
      ? ""
      : Number.isNaN(parsedSize) || parsedSize < 3 || parsedSize > 10
        ? "Enter a value from 3 to 10."
        : "";

  return (
    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
        <ScalableStatus
          boardSize={boardSize}
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
          filledCount={filledCount}
        />
      </div>

      <div className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
        <div className="flex flex-col gap-6">
          <div className="space-y-3">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Scalable Board Mode</h2>
              <p className="mt-2 text-sm text-slate-600">
                Enter a size, generate the board, and play a full game where the winning
                condition is {boardSize} marks in a row.
              </p>
            </div>

            <form className="flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={startNewBoard}>
              <label className="flex flex-1 flex-col gap-2">
                <span className="text-sm font-semibold text-slate-700">Board size (n)</span>
                <input
                  type="number"
                  min="3"
                  max="10"
                  value={pendingSize}
                  onChange={(event) => setPendingSize(event.target.value)}
                  className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base font-medium text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white"
                />
              </label>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-cyan-600 px-6 text-sm font-semibold text-white transition hover:bg-cyan-500"
              >
                Create Board
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Restart Current
              </button>
            </form>

            {sizeError ? <p className="text-sm font-medium text-rose-600">{sizeError}</p> : null}
          </div>

          <ScalableBoardGrid
            board={board}
            boardSize={boardSize}
            winningLine={winningLine}
            onCellClick={handleCellClick}
            disabled={Boolean(winner)}
          />
        </div>
      </div>
    </section>
  );
}

export default ScalableGamePanel;
