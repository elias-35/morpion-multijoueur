import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import HomePage from './components/HomePage';
import GameBoard from './components/GameBoard';
import WaitingRoom from './components/WaitingRoom';

// Automatically detect server URL
const getServerUrl = () => {
  const hostname = window.location.hostname;

  // If using Cloudflare Tunnel
  if (hostname.includes('trycloudflare.com')) {
    return 'https://highlights-determination-offered-purchased.trycloudflare.com';
  }

  // If using localhost on different port
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:3000';
  }

  // Production: use environment variable
  if (import.meta.env.PROD && import.meta.env.VITE_SERVER_URL) {
    return import.meta.env.VITE_SERVER_URL;
  }

  // Local development
  return 'http://localhost:3000';
};

const socket = io(getServerUrl());

function App() {
  const [gameState, setGameState] = useState('home'); // home, waiting, playing
  const [gameCode, setGameCode] = useState('');
  const [playerSymbol, setPlayerSymbol] = useState('');
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentTurn, setCurrentTurn] = useState('X');
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    // Listen for game created
    socket.on('game-created', ({ code, symbol }) => {
      setGameCode(code);
      setPlayerSymbol(symbol);
      setGameState('waiting');
      setError('');
    });

    // Listen for game joined
    socket.on('game-joined', ({ code, symbol }) => {
      setGameCode(code);
      setPlayerSymbol(symbol);
      setError('');
    });

    // Listen for game start
    socket.on('game-start', ({ board, currentTurn }) => {
      setBoard(board);
      setCurrentTurn(currentTurn);
      setGameState('playing');
      setGameOver(false);
      setWinner(null);
      setWinningLine(null);
    });

    // Listen for moves
    socket.on('move-made', ({ board, currentTurn }) => {
      setBoard(board);
      setCurrentTurn(currentTurn);
    });

    // Listen for game over
    socket.on('game-over', ({ board, winner, winningLine }) => {
      setBoard(board);
      setGameOver(true);
      setWinner(winner);
      setWinningLine(winningLine);
    });

    // Listen for game restart
    socket.on('game-restarted', ({ board, currentTurn }) => {
      setBoard(board);
      setCurrentTurn(currentTurn);
      setGameOver(false);
      setWinner(null);
      setWinningLine(null);
    });

    // Listen for player disconnect
    socket.on('player-disconnected', () => {
      alert('L\'autre joueur s\'est déconnecté');
      resetGame();
    });

    // Listen for errors
    socket.on('error', ({ message }) => {
      setError(message);
    });

    return () => {
      socket.off('game-created');
      socket.off('game-joined');
      socket.off('game-start');
      socket.off('move-made');
      socket.off('game-over');
      socket.off('game-restarted');
      socket.off('player-disconnected');
      socket.off('error');
    };
  }, []);

  const createGame = () => {
    socket.emit('create-game');
  };

  const joinGame = (code) => {
    socket.emit('join-game', code);
  };

  const makeMove = (index) => {
    if (gameOver || board[index] || currentTurn !== playerSymbol) {
      return;
    }
    socket.emit('make-move', { code: gameCode, index });
  };

  const restartGame = () => {
    socket.emit('restart-game', gameCode);
  };

  const resetGame = () => {
    setGameState('home');
    setGameCode('');
    setPlayerSymbol('');
    setBoard(Array(9).fill(null));
    setCurrentTurn('X');
    setGameOver(false);
    setWinner(null);
    setWinningLine(null);
    setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {gameState === 'home' && (
        <HomePage onCreateGame={createGame} onJoinGame={joinGame} error={error} />
      )}

      {gameState === 'waiting' && (
        <WaitingRoom gameCode={gameCode} onCancel={resetGame} />
      )}

      {gameState === 'playing' && (
        <GameBoard
          board={board}
          onCellClick={makeMove}
          currentTurn={currentTurn}
          playerSymbol={playerSymbol}
          gameOver={gameOver}
          winner={winner}
          winningLine={winningLine}
          onRestart={restartGame}
          onQuit={resetGame}
          gameCode={gameCode}
        />
      )}
    </div>
  );
}

export default App;
