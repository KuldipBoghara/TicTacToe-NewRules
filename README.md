# Tic Tac Toe Advanced

A modern React + Vite Tic Tac Toe playground with two gameplay modes:

- **Infinite Board Mode** — a 3x3 board where each player keeps only three active marks and the oldest mark is removed after the next valid move.
- **Scalable Board Mode** — an adjustable n x n board where the goal is to place n marks in a row horizontally, vertically, or diagonally.

## Demo

This project is built with Vite, React, and Tailwind CSS for a clean, responsive UI.

## Features

- Toggle between two game modes using custom tabs.
- Infinite 3x3 mode with rotating piece rules and active move tracking.
- Scalable board mode with configurable board size (3 to 10).
- Win detection for rows, columns, and diagonals.
- Draw detection for scalable boards.
- Restart buttons for each mode.
- Responsive board layout and polished UI using Tailwind.

## Technologies

- React 18
- Vite
- Tailwind CSS
- JavaScript (JSX)

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm or yarn

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL shown in the console to play the app.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

- `index.html` — app shell and entrypoint.
- `package.json` — project metadata, dependencies, and scripts.
- `vite.config.js` — Vite configuration.
- `tailwind.config.js` — Tailwind CSS content paths and theme extensions.
- `postcss.config.js` — PostCSS configuration for Tailwind.
- `src/main.jsx` — React DOM entrypoint.
- `src/App.jsx` — top-level application component and mode selector.
- `src/index.css` — global styling and background design.
- `src/components/` — reusable UI and game logic components.
  - `GameModeTabs.jsx`
  - `InfiniteGamePanel.jsx`
  - `InfiniteBoardGrid.jsx`
  - `InfiniteCell.jsx`
  - `InfiniteStatus.jsx`
  - `ScalableGamePanel.jsx`
  - `ScalableBoardGrid.jsx`
  - `ScalableCell.jsx`
  - `ScalableStatus.jsx`
  - `Board.jsx`
  - `Square.jsx`

## Gameplay Modes

### Infinite Board

- Classic 3x3 Tic Tac Toe board.
- Each player can place up to 3 marks.
- On the 4th valid move, the oldest mark belonging to the current player is removed.
- The game ends when either player makes a winning line.

### Scalable Board

- Create an `n x n` board by entering a value between `3` and `10`.
- The winning condition is `n` marks in a row.
- Draw detection is triggered when the board is full without a winner.

## Notes

- Current implementation is single-player style alternating turns for `X` and `O`.
- Board size validation prevents invalid inputs and keeps gameplay balanced.

## Customize

- Tailwind styles live in `src/index.css` and `tailwind.config.js`.
- Change the board size limit by updating the validation logic in `src/components/ScalableGamePanel.jsx`.

---

Enjoy the game and feel free to extend it with sound effects, AI opponents, or online multiplayer support.
