import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Monster } from '../data/monsters';
import { useGameStore } from '../store/useGameStore';

interface EncounterModalProps {
  monster: Monster;
  onClose: () => void;
}

export const EncounterModal: React.FC<EncounterModalProps> = ({ monster, onClose }) => {
  const [phase, setPhase] = useState<'appear' | 'catching' | 'caught'>('appear');
  const catchMonster = useGameStore((state) => state.catchMonster);
  const caughtMonsters = useGameStore((state) => state.caughtMonsters);

  const isAlreadyCaught = caughtMonsters.includes(monster.id);

  const handleCatch = () => {
    setPhase('catching');
    // 간단한 1.5초 딜레이 후 100% 포획
    setTimeout(() => {
      catchMonster(monster.id);
      setPhase('caught');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm flex flex-col items-center"
        >
          {phase === 'appear' && (
            <>
              <h2 className="text-xl font-bold mb-4 text-gray-800">
                앗! 야생의 <span className="text-blue-600 font-extrabold">{monster.name}</span>(이)가 나타났다!
              </h2>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className={`w-32 h-32 rounded-full ${monster.color} flex items-center justify-center text-6xl shadow-inner mb-6`}
              >
                {monster.emoji}
              </motion.div>
              <div className="w-full flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300"
                >
                  도망가기
                </button>
                <button
                  onClick={handleCatch}
                  disabled={isAlreadyCaught}
                  className={`flex-1 py-3 rounded-xl font-bold text-white transition-colors
                    ${isAlreadyCaught ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'}`}
                >
                  {isAlreadyCaught ? '이미 잡은 몬스터' : '파이썬볼 던지기!'}
                </button>
              </div>
            </>
          )}

          {phase === 'catching' && (
            <div className="py-10 flex flex-col items-center">
              <motion.div
                animate={{ rotate: [-20, 20, -20, 20, 0] }}
                transition={{ duration: 1.5 }}
                className="text-7xl"
              >
                🔴
              </motion.div>
              <p className="mt-6 font-bold text-gray-700 animate-pulse">잡힐까...? 두근두근...</p>
            </div>
          )}

          {phase === 'caught' && (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-6xl mb-4"
              >
                🎉
              </motion.div>
              <h2 className="text-2xl font-black text-green-600 mb-2">포획 성공!</h2>
              <p className="text-gray-600 mb-6 text-center">
                <span className="font-bold text-blue-600">{monster.name}</span>(을)를 도감에 등록했습니다!
              </p>
              <button
                onClick={onClose}
                className="w-full py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600"
              >
                도감 확인하러 가기
              </button>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
