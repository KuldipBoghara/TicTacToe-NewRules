import React from "react";
import InfiniteCell from "./InfiniteCell.jsx";

function InfiniteBoardGrid({ board, winningLine, onCellClick, disabled }) {
  return (
    <div className="grid w-fit grid-cols-3 gap-3 rounded-[1.75rem] bg-slate-100 p-3">
      {board.map((value, index) => (
        <InfiniteCell
          key={index}
          value={value}
          isWinning={winningLine.includes(index)}
          disabled={disabled || value !== null}
          onClick={() => onCellClick(index)}
        />
      ))}
    </div>
  );
}

export default InfiniteBoardGrid;
