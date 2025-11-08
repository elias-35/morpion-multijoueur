import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

function GameBoard({
  board,
  onCellClick,
  currentTurn,
  playerSymbol,
  gameOver,
  winner,
  winningLine,
  onRestart,
  onQuit,
  gameCode
}) {
  const [flashingCells, setFlashingCells] = useState(new Set());

  const handleCellClick = (index) => {
    if (gameOver || board[index] !== null || currentTurn !== playerSymbol) {
      return;
    }

    // Add flash effect
    setFlashingCells(new Set([...flashingCells, index]));
    setTimeout(() => {
      setFlashingCells(prev => {
        const newSet = new Set(prev);
        newSet.delete(index);
        return newSet;
      });
    }, 600);

    onCellClick(index);
  };

  const renderCell = (index) => {
    const isWinningCell = winningLine && winningLine.includes(index);
    const cellValue = board[index];
    const isFlashing = flashingCells.has(index);

    return (
      <motion.button
        key={index}
        onClick={() => handleCellClick(index)}
        disabled={gameOver || cellValue !== null || currentTurn !== playerSymbol}
        whileHover={cellValue === null && !gameOver && currentTurn === playerSymbol ? { scale: 1.05 } : {}}
        whileTap={{ scale: 0.95 }}
        className={`
          relative aspect-square flex items-center justify-center text-6xl md:text-7xl font-bold rounded-lg
          transition-all duration-300
          ${cellValue === null && !gameOver && currentTurn === playerSymbol ? 'cell-hover cursor-pointer' : 'cursor-not-allowed'}
          ${isWinningCell ? 'winning-cell' : ''}
          ${isFlashing ? 'cell-flash' : ''}
        `}
        style={{
          background: isWinningCell
            ? 'linear-gradient(90deg, #00FFFF, #8A2BE2)'
            : 'rgba(0, 255, 255, 0.05)',
          border: '1px solid rgba(0, 255, 255, 0.3)',
          boxShadow: isWinningCell
            ? '0 0 15px #00FFFF, 0 0 30px #8A2BE2'
            : cellValue === null && !gameOver && currentTurn === playerSymbol
              ? '0 0 5px rgba(0, 255, 255, 0.2)'
              : 'none'
        }}
      >
        {cellValue && (
          <motion.span
            initial={{ scale: 0, rotate: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className={cellValue === 'X' ? 'symbol-x' : 'symbol-o'}
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: 900
            }}
          >
            {cellValue}
          </motion.span>
        )}

        {isFlashing && (
          <div className="halo" />
        )}
      </motion.button>
    );
  };

  const getStatusMessage = () => {
    if (gameOver) {
      if (winner === 'draw') {
        return { text: 'MATCH NUL', color: '#FFD700', glitch: false };
      } else if (winner === playerSymbol) {
        return { text: 'VICTOIRE !', color: '#00FFFF', glitch: true };
      } else {
        return { text: 'DÉFAITE', color: '#FF00FF', glitch: false };
      }
    } else {
      if (currentTurn === playerSymbol) {
        return { text: 'VOTRE TOUR', color: '#00FFFF', glitch: false };
      } else {
        return { text: 'TOUR ADVERSE', color: '#E0E0E0', glitch: false };
      }
    }
  };

  const status = getStatusMessage();

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-cyber p-6 md:p-8 max-w-lg w-full relative overflow-hidden"
    >
      {/* Cyber grid background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 h-full">
          {[...Array(144)].map((_, i) => (
            <div key={i} className="border border-cyan-400"></div>
          ))}
        </div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4 gap-2">
            <div
              className="text-xs px-3 py-2 rounded-lg"
              style={{
                background: 'rgba(0, 255, 255, 0.1)',
                border: '1px solid rgba(0, 255, 255, 0.3)',
                color: '#00FFFF',
                fontFamily: 'Orbitron, sans-serif',
                boxShadow: '0 0 5px rgba(0, 255, 255, 0.2)'
              }}
            >
              CODE: <span className="font-bold tracking-wider">{gameCode}</span>
            </div>
            <div
              className="text-xs px-3 py-2 rounded-lg"
              style={{
                background: playerSymbol === 'X'
                  ? 'rgba(255, 0, 255, 0.1)'
                  : 'rgba(255, 215, 0, 0.1)',
                border: playerSymbol === 'X'
                  ? '1px solid rgba(255, 0, 255, 0.3)'
                  : '1px solid rgba(255, 215, 0, 0.3)',
                color: playerSymbol === 'X' ? '#FF00FF' : '#FFD700',
                fontFamily: 'Orbitron, sans-serif',
                boxShadow: playerSymbol === 'X'
                  ? '0 0 5px rgba(255, 0, 255, 0.2)'
                  : '0 0 5px rgba(255, 215, 0, 0.2)'
              }}
            >
              VOUS: <span className="text-2xl font-bold ml-1">{playerSymbol}</span>
            </div>
          </div>

          <motion.h2
            key={status.text}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-2xl md:text-3xl font-bold text-center ${status.glitch ? 'glitch-text' : ''}`}
            style={{
              color: status.color,
              textShadow: `0 0 10px ${status.color}, 0 0 20px ${status.color}`,
              fontFamily: 'Orbitron, sans-serif'
            }}
          >
            {status.text}
          </motion.h2>
        </div>

        {/* Game Grid */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-3 md:gap-4 mb-6 p-4 rounded-xl"
          style={{
            background: 'rgba(13, 14, 28, 0.5)',
            boxShadow: 'inset 0 0 20px rgba(0, 255, 255, 0.1)'
          }}
        >
          {board.map((_, index) => renderCell(index))}
        </motion.div>

        {/* Buttons */}
        <div className="flex gap-3 mb-6">
          <AnimatePresence>
            {gameOver && (
              <motion.button
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRestart}
                className="btn-cyber btn-cyber-gold flex-1 fade-slide-up"
              >
                ⟳ REJOUER
              </motion.button>
            )}
          </AnimatePresence>

          <motion.button
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onQuit}
            className={`btn-cyber ${gameOver ? 'flex-1' : 'w-full'}`}
          >
            ◄ QUITTER
          </motion.button>
        </div>

        {/* Player Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 gap-4 text-center"
        >
          <div
            className="rounded-lg p-4"
            style={{
              background: 'rgba(255, 0, 255, 0.05)',
              border: '1px solid rgba(255, 0, 255, 0.3)',
              boxShadow: '0 0 10px rgba(255, 0, 255, 0.1)'
            }}
          >
            <p className="text-xs mb-2 opacity-70" style={{ color: '#E0E0E0' }}>
              JOUEUR X
            </p>
            <p
              className="text-4xl font-bold symbol-x"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              X
            </p>
          </div>
          <div
            className="rounded-lg p-4"
            style={{
              background: 'rgba(255, 215, 0, 0.05)',
              border: '1px solid rgba(255, 215, 0, 0.3)',
              boxShadow: '0 0 10px rgba(255, 215, 0, 0.1)'
            }}
          >
            <p className="text-xs mb-2 opacity-70" style={{ color: '#E0E0E0' }}>
              JOUEUR O
            </p>
            <p
              className="text-4xl font-bold symbol-o"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              O
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default GameBoard;
