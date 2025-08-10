// src/components/recreation/TicTacToe.jsx
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useRecreationStats } from '../../contexts/RecreationStatsContext';

export default function TicTacToe() {
  const { incrementWins } = useRecreationStats();

  // state
  const [board, setBoard] = useState(Array(9).fill(null));
  const [current, setCurrent] = useState('X');              // 'X' or 'O'
  const [winner, setWinner] = useState(null);               // 'X' | 'O' | 'draw' | null
  const [winningLine, setWinningLine] = useState(null);     // [a,b,c] when win
  const [isCpu, setIsCpu] = useState(true);
  const [isLocked, setIsLocked] = useState(false);          // lock during CPU turn

  // all lines
  const lines = useMemo(
    () => [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6],
    ],
    []
  );

  // helpers
  const getWinningLine = useCallback((b) => {
    for (const [a, b2, c] of lines) {
      if (b[a] && b[a] === b[b2] && b[a] === b[c]) return [a, b2, c];
    }
    return null;
  }, [lines]);

  const checkWinner = useCallback((b) => {
    const wline = getWinningLine(b);
    if (wline) return b[wline[0]];
    return b.every(Boolean) ? 'draw' : null;
  }, [getWinningLine]);

  const emptyIndices = (b) => b.map((v, i) => (v ? null : i)).filter((x) => x !== null);

  // CPU move (win → block → center → corners → sides)
  const cpuBestMove = useCallback((b) => {
    const me = 'O';
    const you = 'X';
    const empties = emptyIndices(b);

    // try win
    for (const i of empties) {
      const copy = b.slice(); copy[i] = me;
      if (checkWinner(copy) === me) return i;
    }
    // block
    for (const i of empties) {
      const copy = b.slice(); copy[i] = you;
      if (checkWinner(copy) === you) return i;
    }
    if (b[4] === null) return 4;
    const corners = [0, 2, 6, 8].filter((i) => b[i] === null);
    if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
    const sides = [1, 3, 5, 7].filter((i) => b[i] === null);
    if (sides.length) return sides[Math.floor(Math.random() * sides.length)];
    return null;
  }, [checkWinner]);

  // user move
  const handleCellClick = async (i) => {
    if (winner || board[i] || (isCpu && isLocked)) return;

    const next = board.slice();
    next[i] = 'X';
    const w = checkWinner(next);
    setBoard(next);

    if (w) {
      setWinner(w);
      setWinningLine(getWinningLine(next));
      setCurrent('X');
      if (w === 'X') await incrementWins('ticTacToe');
      return;
    }

    setCurrent('O');

    if (isCpu) {
      setIsLocked(true);
      setTimeout(() => {
        setBoard((prev) => {
          const idx = cpuBestMove(prev);
          if (idx === null) return prev;

          const cpuNext = prev.slice();
          cpuNext[idx] = 'O';
          const w2 = checkWinner(cpuNext);

          if (w2) {
            setWinner(w2);
            setWinningLine(getWinningLine(cpuNext));
            setCurrent('O');
          } else {
            setCurrent('X');
          }
          setIsLocked(false);
          return cpuNext;
        });
      }, 300);
    }
  };

  // reset
  const reset = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinningLine(null);
    setCurrent('X');
    setIsLocked(false);
  };

  // trigger CPU if toggled on while it's O's turn
  useEffect(() => {
    if (!isCpu || winner) return;
    if (current === 'O' && !isLocked) {
      setIsLocked(true);
      setTimeout(() => {
        setBoard((prev) => {
          const idx = cpuBestMove(prev);
          if (idx === null) return prev;

          const cpuNext = prev.slice();
          cpuNext[idx] = 'O';
          const w2 = checkWinner(cpuNext);

          if (w2) {
            setWinner(w2);
            setWinningLine(getWinningLine(cpuNext));
            setCurrent('O');
          } else {
            setCurrent('X');
          }
          setIsLocked(false);
          return cpuNext;
        });
      }, 300);
    }
  }, [isCpu, current, winner, isLocked, cpuBestMove, checkWinner, getWinningLine]);

  // status text
  const statusText = winner
    ? winner === 'draw'
      ? 'Draw!'
      : winner === 'X'
        ? 'You win!'
        : 'CPU wins!'
    : isCpu
      ? (isLocked || current === 'O') ? 'CPU is thinking…' : 'Your turn'
      : `${current}'s turn`;

  return (
    <div className="game-modal-body">
      {/* minimal local styles */}
      <style>{`
        .tic-topbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; }
        .tic-grid { display:grid; grid-template-columns: repeat(3, 88px); gap:12px; justify-content:center; padding:6px 0 2px; }
        @media (min-width: 768px) { .tic-grid { grid-template-columns: repeat(3, 96px); } }
        .tic-cell { width:88px; height:88px; border-radius:12px; border:2px solid #d0d7de; background:#fff; font-weight:800; font-size:32px; line-height:1; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(16,24,40,.08); transition: transform .08s, background .2s, border-color .2s, box-shadow .2s; user-select:none; }
        @media (min-width: 768px) { .tic-cell { width:96px; height:96px; font-size:36px; } }
        .tic-cell:hover:not(:disabled) { transform: translateY(-2px); }
        .tic-cell:disabled { cursor:default; }
        .tic-cell.x { color:#0d6efd; }
        .tic-cell.o { color:#dc3545; }
        .tic-cell.win { border-color:#198754; background:#e8f5ec; box-shadow:0 4px 10px rgba(25,135,84,.2); }
      `}</style>

      <div className="tic-topbar">
        <div className="fw-semibold" aria-live="polite">{statusText}</div>
        <div className="d-flex gap-2 align-items-center">
          <Form.Check
            type="switch"
            id="cpu-toggle"
            label="CPU Opponent"
            checked={isCpu}
            onChange={(e) => setIsCpu(e.target.checked)}
          />
          <Button size="sm" variant="outline-secondary" onClick={reset}>Reset</Button>
        </div>
      </div>

      <div className="tic-grid">
        {board.map((val, idx) => {
          const isWin = winningLine?.includes(idx);
          const cls = [
            'tic-cell',
            val === 'X' ? 'x' : val === 'O' ? 'o' : '',
            isWin ? 'win' : ''
          ].join(' ').trim();

          return (
            <button
              key={idx}
              className={cls}
              onClick={() => handleCellClick(idx)}
              disabled={!!winner || !!val || (isCpu && isLocked)}
              aria-label={`Cell ${idx + 1}, ${val ?? 'empty'}`}
            >
              {val}
            </button>
          );
        })}
      </div>
    </div>
  );
}
