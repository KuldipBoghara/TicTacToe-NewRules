import React from "react";
import ScalableCell from "./ScalableCell.jsx";

function getBoardWidth(boardSize) {
  if (boardSize <= 4) {
    return "min(100%, 34rem)";
  }

  if (boardSize <= 6) {
    return "min(100%, 38rem)";
  }

  return "min(100%, 44rem)";
}

function getCellHeight(boardSize) {
  if (boardSize <= 4) {
    return "5rem";
  }

  if (boardSize <= 6) {
    return "4.3rem";
  }

  return "3.7rem";
}

function ScalableBoardGrid({ board, boardSize, winningLine, onCellClick, disabled }) {
  return (
    <div
      className="grid gap-2 rounded-[1.75rem] bg-slate-100 p-3"
      style={{
        gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
        width: getBoardWidth(boardSize),
      }}
    >
      {board.map((value, index) => (
        <ScalableCell
          key={index}
          value={value}
          isWinning={winningLine.includes(index)}
          disabled={disabled || value !== null}
          cellHeight={getCellHeight(boardSize)}
          onClick={() => onCellClick(index)}
        />
      ))}
    </div>
  );
}

export default ScalableBoardGrid;
