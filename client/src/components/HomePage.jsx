import { useState } from 'react';
import { motion } from 'framer-motion';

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
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-cyber p-8 md:p-12 max-w-md w-full relative overflow-hidden"
    >
      {/* Neon grid background effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="grid grid-cols-8 h-full">
          {[...Array(64)].map((_, i) => (
            <div key={i} className="border border-cyan-400"></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-2" style={{
            color: '#00FFFF',
            textShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF, 0 0 30px #00FFFF'
          }}>
            MORPION
          </h1>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-1 w-32 mx-auto mb-6"
            style={{
              background: 'linear-gradient(90deg, #00FFFF, #8A2BE2)',
              boxShadow: '0 0 10px #00FFFF'
            }}
          />
          <p className="text-lg mb-8" style={{ color: '#E0E0E0' }}>
            CYBERPUNK EDITION
          </p>
        </motion.div>

        {error && (
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="mb-6 p-4 rounded-lg border-2"
            style={{
              background: 'rgba(255, 0, 255, 0.1)',
              borderColor: '#FF00FF',
              color: '#E0E0E0',
              boxShadow: '0 0 10px rgba(255, 0, 255, 0.3)'
            }}
          >
            <span className="font-semibold">⚠ {error}</span>
          </motion.div>
        )}

        <div className="space-y-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateGame}
            className="btn-cyber w-full text-lg py-4"
          >
            ▸ CRÉER UNE PARTIE
          </motion.button>

          {!showJoinInput ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowJoinInput(true)}
              className="btn-cyber btn-cyber-magenta w-full text-lg py-4"
            >
              ▸ REJOINDRE
            </motion.button>
          ) : (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleJoinGame}
              className="space-y-3"
            >
              <input
                type="text"
                value={gameCode}
                onChange={(e) => setGameCode(e.target.value.toUpperCase())}
                placeholder="CODE"
                maxLength={6}
                className="w-full px-6 py-4 rounded-lg text-center text-2xl font-bold tracking-[0.3em] uppercase outline-none transition-all"
                style={{
                  background: 'rgba(0, 255, 255, 0.05)',
                  border: '2px solid #00FFFF',
                  color: '#00FFFF',
                  fontFamily: 'Orbitron, sans-serif'
                }}
                autoFocus
              />
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={gameCode.length !== 6}
                  className="btn-cyber btn-cyber-gold flex-1 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  ✓ OK
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => {
                    setShowJoinInput(false);
                    setGameCode('');
                  }}
                  className="btn-cyber flex-1"
                >
                  ✗ ANNULER
                </motion.button>
              </div>
            </motion.form>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-sm opacity-70"
          style={{ color: '#E0E0E0' }}
        >
          <p>MULTIJOUEUR EN TEMPS RÉEL</p>
          <p className="mt-1">CRÉEZ OU REJOIGNEZ UNE PARTIE</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default HomePage;
