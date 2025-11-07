import { useState } from 'react';

function HomePage({ onCreateGame, onJoinGame, error }) {
  const [gameCode, setGameCode] = useState('');
  const [showJoinInput, setShowJoinInput] = useState(false);

  const handleJoinGame = (e) => {
    e.preventDefault();
    if (gameCode.trim().length === 6) {
      onJoinGame(gameCode.toUpperCase());
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-gray-800 mb-2">Morpion</h1>
        <p className="text-gray-600">Jouez en temps réel avec un ami</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <button
          onClick={onCreateGame}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Créer une partie
        </button>

        {!showJoinInput ? (
          <button
            onClick={() => setShowJoinInput(true)}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Rejoindre une partie
          </button>
        ) : (
          <form onSubmit={handleJoinGame} className="space-y-3">
            <input
              type="text"
              value={gameCode}
              onChange={(e) => setGameCode(e.target.value.toUpperCase())}
              placeholder="Entrez le code (6 caractères)"
              maxLength={6}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none text-center text-xl font-mono tracking-widest uppercase"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={gameCode.length !== 6}
                className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Rejoindre
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowJoinInput(false);
                  setGameCode('');
                }}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Annuler
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="mt-8 text-center text-sm text-gray-500">
        <p>Créez une partie et partagez le code avec un ami,</p>
        <p>ou rejoignez une partie existante !</p>
      </div>
    </div>
  );
}

export default HomePage;
