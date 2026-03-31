import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MONSTERS, type Monster } from '../data/monsters';
import { useGameStore } from '../store/useGameStore';
import { X } from 'lucide-react';

export const Pokedex: React.FC = () => {
  const caughtMonsters = useGameStore((state) => state.caughtMonsters);
  const [selectedMonster, setSelectedMonster] = useState<Monster | null>(null);

  return (
    <div className="w-full h-full p-6 flex flex-col items-center bg-gray-50">
      <div className="w-full max-w-2xl mb-6 flex justify-between items-end border-b-2 border-gray-200 pb-4">
        <div>
          <h2 className="text-3xl font-black text-blue-800">파이썬몬 도감</h2>
          <p className="text-gray-500 font-medium">수집률: {caughtMonsters.length} / {MONSTERS.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl">
        {MONSTERS.map((monster) => {
          const isCaught = caughtMonsters.includes(monster.id);
          return (
            <motion.button
              key={monster.id}
              whileHover={isCaught ? { scale: 1.05 } : {}}
              whileTap={isCaught ? { scale: 0.95 } : {}}
              onClick={() => isCaught && setSelectedMonster(monster)}
              className={`relative flex flex-col items-center justify-center p-4 rounded-xl shadow-md transition-colors h-32
                ${isCaught ? `${monster.color} text-white cursor-pointer` : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
              <span className="text-4xl mb-2">{isCaught ? monster.emoji : '❓'}</span>
              <span className="font-bold text-sm">{isCaught ? monster.name : '알 수 없음'}</span>
              {isCaught && (
                <span className="absolute top-2 right-2 text-xs bg-white/30 px-2 py-0.5 rounded-full font-mono">
                  {monster.concept}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedMonster && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              {/* Header */}
              <div className={`${selectedMonster.color} p-6 flex justify-between items-center text-white relative`}>
                <div>
                  <h3 className="text-2xl font-black">{selectedMonster.name}</h3>
                  <code className="bg-black/20 px-2 py-1 rounded text-sm mt-1 inline-block">
                    {selectedMonster.concept}
                  </code>
                </div>
                <button
                  onClick={() => setSelectedMonster(null)}
                  className="bg-black/10 p-2 rounded-full hover:bg-black/20 transition"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h4 className="font-bold text-gray-600 text-sm uppercase tracking-wider mb-1">역할 설명</h4>
                  <p className="text-gray-800 leading-relaxed font-medium">
                    {selectedMonster.description}
                  </p>
                </div>

                <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto">
                  <pre>{selectedMonster.codeExample}</pre>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                  <h4 className="font-bold text-yellow-800 text-sm mb-1 flex items-center gap-1">
                    <span>👨‍🏫</span> 강사의 중간고사 꿀팁
                  </h4>
                  <p className="text-yellow-900 text-sm font-medium leading-relaxed">
                    {selectedMonster.teacherTip}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
