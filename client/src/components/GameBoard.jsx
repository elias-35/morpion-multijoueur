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
  const renderCell = (index) => {
    const isWinningCell = winningLine && winningLine.includes(index);
    const cellValue = board[index];

    return (
      <button
        key={index}
        onClick={() => onCellClick(index)}
        disabled={gameOver || cellValue !== null || currentTurn !== playerSymbol}
        className={`
          aspect-square flex items-center justify-center text-5xl md:text-6xl font-bold rounded-lg
          transition-all duration-200 shadow-md
          ${cellValue === null && !gameOver && currentTurn === playerSymbol ? 'cell-hover cursor-pointer' : 'cursor-not-allowed'}
          ${isWinningCell ? 'winning-cell' : 'bg-white'}
          ${cellValue === 'X' ? 'text-blue-600' : 'text-green-600'}
        `}
      >
        {cellValue}
      </button>
    );
  };

  const getStatusMessage = () => {
    if (gameOver) {
      if (winner === 'draw') {
        return <span className="text-yellow-600">Match nul !</span>;
      } else if (winner === playerSymbol) {
        return <span className="text-green-600">Vous avez gagné ! 🎉</span>;
      } else {
        return <span className="text-red-600">Vous avez perdu...</span>;
      }
    } else {
      if (currentTurn === playerSymbol) {
        return <span className="text-blue-600">À votre tour de jouer</span>;
      } else {
        return <span className="text-gray-600">En attente de l'adversaire...</span>;
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-lg w-full">
      <div className="mb-6 text-center">
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm text-gray-500">
            Code: <span className="font-mono font-bold">{gameCode}</span>
          </div>
          <div className="text-sm text-gray-500">
            Vous êtes: <span className={`font-bold ${playerSymbol === 'X' ? 'text-blue-600' : 'text-green-600'}`}>{playerSymbol}</span>
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          {getStatusMessage()}
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6">
        {board.map((_, index) => renderCell(index))}
      </div>

      <div className="flex gap-3">
        {gameOver && (
          <button
            onClick={onRestart}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md"
          >
            Rejouer
          </button>
        )}
        <button
          onClick={onQuit}
          className={`${gameOver ? 'flex-1' : 'w-full'} bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200`}
        >
          Quitter
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 text-center text-sm">
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-gray-600">Joueur X</p>
          <p className="text-2xl font-bold text-blue-600">X</p>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <p className="text-gray-600">Joueur O</p>
          <p className="text-2xl font-bold text-green-600">O</p>
        </div>
      </div>
    </div>
  );
}

export default GameBoard;
