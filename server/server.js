import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*", // Allow all origins for development
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Storage for active games
const games = new Map();

// Generate unique game code
function generateGameCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code;
  do {
    code = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  } while (games.has(code));
  return code;
}

// Check win condition
function checkWinner(board) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }

  // Check for draw
  if (board.every(cell => cell !== null)) {
    return { winner: 'draw', line: null };
  }

  return null;
}

// Initialize new game
function createGame(code, playerSocketId) {
  return {
    code,
    players: {
      X: playerSocketId,
      O: null
    },
    board: Array(9).fill(null),
    currentTurn: 'X',
    gameStatus: 'waiting', // waiting, playing, finished
    winner: null,
    winningLine: null
  };
}

io.on('connection', (socket) => {
  console.log(`Player connected: ${socket.id}`);

  // Create new game
  socket.on('create-game', () => {
    const code = generateGameCode();
    const game = createGame(code, socket.id);
    games.set(code, game);

    socket.join(code);
    socket.emit('game-created', { code, symbol: 'X' });
    console.log(`Game created: ${code}`);
  });

  // Join existing game
  socket.on('join-game', (code) => {
    const game = games.get(code);

    if (!game) {
      socket.emit('error', { message: 'Code de partie invalide' });
      return;
    }

    if (game.players.O) {
      socket.emit('error', { message: 'La partie est déjà complète' });
      return;
    }

    game.players.O = socket.id;
    game.gameStatus = 'playing';
    socket.join(code);

    socket.emit('game-joined', { code, symbol: 'O' });
    io.to(code).emit('game-start', {
      board: game.board,
      currentTurn: game.currentTurn
    });

    console.log(`Player joined game: ${code}`);
  });

  // Handle player move
  socket.on('make-move', ({ code, index }) => {
    const game = games.get(code);

    if (!game) {
      socket.emit('error', { message: 'Partie introuvable' });
      return;
    }

    // Determine player symbol
    const playerSymbol = game.players.X === socket.id ? 'X' : 'O';

    // Validate move
    if (game.gameStatus !== 'playing') {
      socket.emit('error', { message: 'La partie n\'est pas en cours' });
      return;
    }

    if (game.currentTurn !== playerSymbol) {
      socket.emit('error', { message: 'Ce n\'est pas votre tour' });
      return;
    }

    if (game.board[index] !== null) {
      socket.emit('error', { message: 'Case déjà occupée' });
      return;
    }

    // Make move
    game.board[index] = playerSymbol;

    // Check for winner
    const result = checkWinner(game.board);

    if (result) {
      game.gameStatus = 'finished';
      game.winner = result.winner;
      game.winningLine = result.line;

      io.to(code).emit('game-over', {
        board: game.board,
        winner: result.winner,
        winningLine: result.line
      });
    } else {
      // Switch turn
      game.currentTurn = game.currentTurn === 'X' ? 'O' : 'X';

      io.to(code).emit('move-made', {
        board: game.board,
        currentTurn: game.currentTurn,
        lastMove: { index, symbol: playerSymbol }
      });
    }
  });

  // Restart game
  socket.on('restart-game', (code) => {
    const game = games.get(code);

    if (!game) {
      return;
    }

    // Check if requester is one of the players
    if (game.players.X !== socket.id && game.players.O !== socket.id) {
      return;
    }

    game.board = Array(9).fill(null);
    game.currentTurn = 'X';
    game.gameStatus = 'playing';
    game.winner = null;
    game.winningLine = null;

    io.to(code).emit('game-restarted', {
      board: game.board,
      currentTurn: game.currentTurn
    });
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log(`Player disconnected: ${socket.id}`);

    // Find and cleanup games where this player was involved
    for (let [code, game] of games.entries()) {
      if (game.players.X === socket.id || game.players.O === socket.id) {
        io.to(code).emit('player-disconnected');
        games.delete(code);
        console.log(`Game ${code} deleted due to player disconnect`);
      }
    }
  });
});

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
