function WaitingRoom({ gameCode, onCancel }) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(gameCode);
    alert('Code copié dans le presse-papier !');
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">En attente d'un adversaire...</h2>

        <div className="mb-6">
          <div className="inline-block animate-pulse">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-gray-600 mb-3">Partagez ce code avec votre ami :</p>
          <div
            onClick={copyToClipboard}
            className="bg-blue-50 border-2 border-blue-500 rounded-lg p-4 cursor-pointer hover:bg-blue-100 transition-colors duration-200"
          >
            <p className="text-4xl font-bold text-blue-600 tracking-widest font-mono">
              {gameCode}
            </p>
            <p className="text-sm text-gray-500 mt-2">Cliquez pour copier</p>
          </div>
        </div>

        <p className="text-gray-500 text-sm mb-6">
          Vous êtes le joueur <span className="font-bold text-blue-600">X</span>
        </p>

        <button
          onClick={onCancel}
          className="w-full bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          Annuler
        </button>
      </div>
    </div>
  );
}

export default WaitingRoom;
