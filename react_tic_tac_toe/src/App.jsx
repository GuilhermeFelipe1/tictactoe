import { useState } from "react";
import "./index.css";

function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}

function Board({ squares, onSquareClick }) {
  return (
    <div className="board">
      {squares.map((v, i) => (
        <Square key={i} value={v} onClick={() => onSquareClick(i)} />
      ))}
    </div>
  );
}

export default function App() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove];
  const winner = calculateWinner(currentSquares);
  const xIsNext = currentMove % 2 === 0;

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function handleSquareClick(i) {
    if (currentSquares[i] || winner) return;
    const nextSquares = currentSquares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    handlePlay(nextSquares);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((_, move) => {
    const desc = move === 0 ? "Ir para o início" : `Ir para a jogada #${move}`;
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{desc}</button>
      </li>
    );
  });

  return (
    <div className="game-container">
      <div className="game-board-area">
        <h1>Jogo da Velha</h1>
        <div className="status">
          {winner ? `Vencedor: ${winner}` : `Próximo jogador: ${xIsNext ? "X" : "O"}`}
        </div>

        <Board squares={currentSquares} onSquareClick={handleSquareClick} />

        <button className="reset-button" onClick={resetGame}>Reiniciar</button>
      </div>

      <aside className="history-box">
        <h2>Histórico</h2>
        <ol>{moves}</ol>
      </aside>
    </div>
  );
}


function calculateWinner(sq) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (const [a,b,c] of lines) {
    if (sq[a] && sq[a] === sq[b] && sq[a] === sq[c]) return sq[a];
  }
  return null;
}
