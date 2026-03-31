import { useState } from 'react';
import { Field } from './components/Field';
import { Pokedex } from './components/Pokedex';
import { BattleScreen } from './components/BattleScreen';
import { MONSTERS, type Monster } from './data/monsters';
import { Map, BookIcon } from 'lucide-react';
import { useGameStore } from './store/useGameStore';

function App() {
  const [activeTab, setActiveTab] = useState<'explore' | 'pokedex'>('explore');
  const [encounteredMonster, setEncounteredMonster] = useState<Monster | null>(null);
  
  const caughtMonsters = useGameStore(state => state.caughtMonsters);
  const isCleared = caughtMonsters.length === MONSTERS.length;

  return (
    <div className="flex flex-col h-screen w-full bg-green-50 overflow-hidden">
      {/* Header */}
      <header className="bg-green-700 text-white p-4 shadow-md flex justify-between items-center shrink-0 z-10 relative">
        <h1 className="text-2xl font-black italic tracking-tighter drop-shadow-sm">PythonMon</h1>
        {isCleared && (
          <span className="bg-yellow-400 text-yellow-900 text-xs text-center font-bold px-3 py-1 rounded-full animate-bounce isolate">
            파이썬 마스터 달성! 🏆
          </span>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative">
        {activeTab === 'explore' ? (
          <Field onEncounter={(m) => setEncounteredMonster(m)} />
        ) : (
          <Pokedex />
        )}

        {/* Modal Overlay */}
        {encounteredMonster && (
          <BattleScreen
            monster={encounteredMonster}
            onClose={() => setEncounteredMonster(null)}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 flex shrink-0 pb-safe z-10 relative shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <button
          onClick={() => setActiveTab('explore')}
          className={`flex-1 py-4 flex flex-col items-center justify-center gap-1 transition-colors
            ${activeTab === 'explore' ? 'text-green-600 font-bold bg-green-50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          <Map size={24} />
          <span className="text-xs">탐험하기</span>
        </button>
        <button
          onClick={() => setActiveTab('pokedex')}
          className={`flex-1 py-4 flex flex-col items-center justify-center gap-1 transition-colors
            ${activeTab === 'pokedex' ? 'text-blue-600 font-bold bg-blue-50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          <BookIcon size={24} />
          <span className="text-xs">파이썬 도감</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
