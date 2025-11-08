import { motion } from 'framer-motion';
import { useState } from 'react';

function WaitingRoom({ gameCode, onCancel }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(gameCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-cyber p-8 md:p-12 max-w-md w-full relative overflow-hidden"
    >
      {/* Cyber grid background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="grid grid-cols-8 h-full">
          {[...Array(64)].map((_, i) => (
            <div key={i} className="border border-cyan-400"></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center">
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl font-bold mb-6"
          style={{
            color: '#00FFFF',
            textShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF',
            fontFamily: 'Orbitron, sans-serif'
          }}
        >
          EN ATTENTE...
        </motion.h2>

        {/* Loading animation */}
        <div className="mb-8 flex justify-center gap-3">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full"
              style={{
                background: '#00FFFF',
                boxShadow: '0 0 10px #00FFFF'
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <p className="text-sm mb-4 uppercase tracking-wider" style={{ color: '#E0E0E0' }}>
            Partagez ce code
          </p>

          {/* Code display */}
          <motion.div
            onClick={copyToClipboard}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer p-6 rounded-xl transition-all"
            style={{
              background: 'rgba(0, 255, 255, 0.1)',
              border: '2px solid #00FFFF',
              boxShadow: copied
                ? '0 0 20px #00FFFF, 0 0 40px #00FFFF'
                : '0 0 10px rgba(0, 255, 255, 0.3)'
            }}
          >
            <motion.p
              animate={{
                scale: copied ? [1, 1.1, 1] : 1,
              }}
              className="text-5xl font-bold tracking-[0.3em] mb-3"
              style={{
                color: '#00FFFF',
                textShadow: '0 0 15px #00FFFF, 0 0 30px #00FFFF',
                fontFamily: 'Orbitron, sans-serif',
                fontWeight: 900
              }}
            >
              {gameCode}
            </motion.p>
            <motion.p
              animate={{
                opacity: copied ? [1, 0.5, 1] : 0.7
              }}
              className="text-xs uppercase tracking-wider"
              style={{ color: '#E0E0E0' }}
            >
              {copied ? '✓ Copié !' : 'Cliquez pour copier'}
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Player info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-6 p-4 rounded-lg"
          style={{
            background: 'rgba(255, 0, 255, 0.1)',
            border: '1px solid rgba(255, 0, 255, 0.3)',
            boxShadow: '0 0 10px rgba(255, 0, 255, 0.1)'
          }}
        >
          <p className="text-sm uppercase tracking-wider" style={{ color: '#E0E0E0' }}>
            Vous êtes le joueur{' '}
            <span
              className="text-3xl font-bold ml-2 symbol-x"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              X
            </span>
          </p>
        </motion.div>

        {/* Cancel button */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onCancel}
          className="btn-cyber w-full"
        >
          ◄ ANNULER
        </motion.button>

        {/* Scanning effect */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1 opacity-30"
          style={{
            background: 'linear-gradient(90deg, transparent, #00FFFF, transparent)',
            boxShadow: '0 0 10px #00FFFF'
          }}
          animate={{
            y: [0, 400, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
    </motion.div>
  );
}

export default WaitingRoom;
