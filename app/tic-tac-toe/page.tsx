"use client";

import { useState } from "react";
import styles from "./page.module.css";

type SquareValue = "X" | "O" | null;

export default function TicTacToe() {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);

  const handleClick = (index: number) => {
    if (squares[index] || calculateWinner(squares)) {
      return;
    }

    const newSquares = squares.slice();
    newSquares[index] = isXNext ? "X" : "O";
    setSquares(newSquares);
    setIsXNext(!isXNext);
  };

  const winner = calculateWinner(squares);
  const status = winner
    ? `The winner is: ${winner}`
    : squares.every((square) => square !== null)
    ? "Tie!"
    : `The turn is: ${isXNext ? "X" : "O"}`;

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Tic Tac Toe</h1>
      <div className={styles.status}>{status}</div>
      <div className={styles.board}>
        {squares.map((value, index) => (
          <button
            key={index}
            className={styles.square}
            onClick={() => handleClick(index)}
            disabled={!!value || !!winner}
          >
            {value}
          </button>
        ))}
      </div>
      <button className={styles.resetButton} onClick={resetGame}>
        New Game
      </button>
    </main>
  );
}

function calculateWinner(squares: SquareValue[]): SquareValue {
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

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}

