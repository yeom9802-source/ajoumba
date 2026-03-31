import { useState, useEffect, useCallback } from 'react';
import { MONSTERS, type Monster } from '../data/monsters';

interface FieldProps {
  onEncounter: (monster: Monster) => void;
}

const MAP_WIDTH = 12;
const MAP_HEIGHT = 12;

const generateMap = () => {
  const map: number[][] = [];
  for (let y = 0; y < MAP_HEIGHT; y++) {
    const row: number[] = [];
    for (let x = 0; x < MAP_WIDTH; x++) {
      if (y < 3 || y > MAP_HEIGHT - 4 || x < 3 || x > MAP_WIDTH - 4) {
        row.push(1); // Grass
      } else {
        row.push(0); // Dirt Path
      }
    }
    map.push(row);
  }
  return map;
};

const mapData = generateMap();

export const Field = ({ onEncounter }: FieldProps) => {
  const [playerPosition, setPlayerPosition] = useState({ x: 6, y: 6 });

  const movePlayer = useCallback((dx: number, dy: number) => {
    setPlayerPosition((prev) => {
      const newX = prev.x + dx;
      const newY = prev.y + dy;

      if (newX < 0 || newX >= MAP_WIDTH || newY < 0 || newY >= MAP_HEIGHT) {
        return prev;
      }

      const isGrass = mapData[newY][newX] === 1;
      
      if (isGrass) {
        // grass encounter logic
        if (Math.random() < 0.15) {
          const randomIdx = Math.floor(Math.random() * MONSTERS.length);
          setTimeout(() => onEncounter(MONSTERS[randomIdx]), 100);
        }
      }

      return { x: newX, y: newY };
    });
  }, [onEncounter]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          movePlayer(0, -1); break;
        case 'ArrowDown':
        case 's':
        case 'S':
          movePlayer(0, 1); break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          movePlayer(-1, 0); break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          movePlayer(1, 0); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer]);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-green-50 h-[calc(100vh-140px)] w-full overflow-hidden">
      <div className="text-center mb-4 shrink-0">
        <h2 className="text-sm md:text-lg font-bold rounded-full bg-white px-4 py-2 shadow inline-block border-2 border-green-200 text-green-800">
          🎮 순수 CSS 필드! 방향키나 버튼으로 🌿풀숲을 뒤져보세요!
        </h2>
      </div>

      <div 
        className="relative bg-[#e0c291] rounded-lg overflow-hidden shadow-2xl border-4 border-[#3c2a1a] shrink-0" 
        style={{
          width: '100%',
          maxWidth: '450px',
          aspectRatio: '1/1'
        }}
      >
        {/* CSS Only Map Grid */}
        <div 
          className="absolute inset-0 grid"
          style={{ gridTemplateColumns: `repeat(${MAP_WIDTH}, minmax(0, 1fr))` }}
        >
          {mapData.map((row, y) =>
            row.map((tile, x) => (
              <div 
                key={`${x}-${y}`} 
                className={`w-full h-full flex flex-col items-center justify-center shadow-sm select-none
                  ${tile === 1 ? 'bg-[#6ab354] border-[#559441] border-[1px]' : 'bg-[#e0c291] border-[#d2b48c] border-[1px]'}`}
              >
                {tile === 1 && <span className="opacity-70 text-[10px] md:text-sm drop-shadow-sm select-none pointer-events-none">🌿</span>}
              </div>
            ))
          )}
        </div>

        {/* 플레이어 캐릭터 렌더링 */}
        <div 
          className="absolute flex items-center justify-center transition-all duration-150 ease-linear z-10"
          style={{
            width: `${100 / MAP_WIDTH}%`,
            height: `${100 / MAP_HEIGHT}%`,
            left: `${(playerPosition.x / MAP_WIDTH) * 100}%`,
            top: `${(playerPosition.y / MAP_HEIGHT) * 100}%`
          }}
        >
          {/* 캐릭터 그림자 */}
          <div className="absolute bottom-1 w-6 h-2 bg-black/30 rounded-[100%] blur-[1px]"></div>
          <div className="text-2xl md:text-3xl pb-2 -ml-1 relative z-10 select-none pointer-events-none filter drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">🧑‍💻</div>
        </div>
      </div>
      
      {/* On-screen controls */}
      <div className="mt-6 grid grid-cols-3 gap-2 w-48 shrink-0 touch-manipulation z-20">
        <div></div>
        <button onClick={() => movePlayer(0, -1)} className="bg-white p-3 md:p-4 rounded-xl shadow-md border border-gray-200 active:bg-gray-200 active:scale-95 transition-transform flex justify-center items-center select-none touch-manipulation">⬆️</button>
        <div></div>
        <button onClick={() => movePlayer(-1, 0)} className="bg-white p-3 md:p-4 rounded-xl shadow-md border border-gray-200 active:bg-gray-200 active:scale-95 transition-transform flex justify-center items-center select-none touch-manipulation">⬅️</button>
        <button onClick={() => movePlayer(0, 1)} className="bg-white p-3 md:p-4 rounded-xl shadow-md border border-gray-200 active:bg-gray-200 active:scale-95 transition-transform flex justify-center items-center select-none touch-manipulation">⬇️</button>
        <button onClick={() => movePlayer(1, 0)} className="bg-white p-3 md:p-4 rounded-xl shadow-md border border-gray-200 active:bg-gray-200 active:scale-95 transition-transform flex justify-center items-center select-none touch-manipulation">➡️</button>
      </div>
    </div>
  );
};
