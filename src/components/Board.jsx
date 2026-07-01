import React from "react";
import Square from "./Square.jsx";

function Board({ board, onSquareClick, winningLine, disabled }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          isWinning={winningLine?.includes(index)}
          disabled={disabled || value !== null}
        />
      ))}
    </div>
  );
}

export default Board;
