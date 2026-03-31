import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Monster, Quiz } from '../data/monsters';
import { useGameStore } from '../store/useGameStore';

interface BattleScreenProps {
  monster: Monster;
  onClose: () => void;
}

export const BattleScreen = ({ monster, onClose }: BattleScreenProps) => {
  const catchMonster = useGameStore((state) => state.catchMonster);
  
  const [phase, setPhase] = useState<'intro' | 'menu' | 'quiz' | 'attackAnim' | 'damageText' | 'caught' | 'faint'>('intro');
  const [dialogText, setDialogText] = useState(`앗! 야생의 ${monster.name}(이)가 나타났다!`);
  const [enemyHp, setEnemyHp] = useState(monster.maxHp);
  const [playerHp, setPlayerHp] = useState(100);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    if (phase === 'intro') {
      const timer = setTimeout(() => {
        setDialogText(`${monster.name}(은)는 무엇을 할까?`);
        setPhase('menu');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [phase, monster.name]);

  const handleFight = () => {
    const randomQuiz = monster.quizzes[Math.floor(Math.random() * monster.quizzes.length)];
    setCurrentQuiz(randomQuiz);
    setDialogText(randomQuiz.question);
    setPhase('quiz');
  };

  const handleRun = () => {
    setDialogText(`무사히 도망쳤다!`);
    setPhase('intro');
    // onClose trigger
    setTimeout(() => onClose(), 1000);
  };

  const handleAnswer = (selectedIndex: number) => {
    if (!currentQuiz) return;
    
    if (selectedIndex === currentQuiz.answerIndex) {
      // 정답!
      setDialogText(`정답이다!\n효과가 굉장했다!`);
      setPhase('attackAnim');
      
      setTimeout(() => {
        setEnemyHp(hp => Math.max(0, hp - 100)); // 원콤!
        setPhase('damageText');
        
        setTimeout(() => {
          catchMonster(monster.id);
          setDialogText(`${monster.name}(을)를 무사히 파이썬볼로 포획했다!`);
          setPhase('caught');
        }, 1500);
      }, 1000);

    } else {
      // 오답!
      setDialogText(`아뿔싸! 오답이다!\n${monster.name}의 치명적인 반격!`);
      setPhase('attackAnim');
      
      setTimeout(() => {
        setPlayerHp(hp => Math.max(0, hp - 50));
        setPhase('damageText');
        
        setTimeout(() => {
          if (playerHp - 50 <= 0) {
            setDialogText(`버그가 발생하여 눈앞이 깜깜해졌다...`);
            setPhase('faint');
            setTimeout(() => onClose(), 2000);
          } else {
            setDialogText(`${monster.name}(은)는 무엇을 할까?`);
            setPhase('menu');
          }
        }, 1500);
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 bg-black/90">
      <div 
        className="w-full max-w-[512px] h-full max-h-[384px] md:h-[384px] flex flex-col relative overflow-hidden font-mono shadow-xl rounded-sm bg-black"
      >
        {/* 1. 배틀 필드 영역 (Top-half: CSS Gradient Background) */}
        <div className="flex-1 relative" style={{ background: 'linear-gradient(to bottom, #d6efd1 60%, #a4d877 60%)' }}>
          
          {/* Enemy CSS Base (타원형 그림자) */}
          <div className="absolute top-[130px] right-14 w-32 h-10 bg-[#8cb666] border border-[#7ba05a] rounded-[100%] z-0"></div>

          {/* Player CSS Base (타원형 그림자) */}
          <div className="absolute bottom-10 left-4 w-48 h-12 bg-[#8cb666] border border-[#7ba05a] rounded-[100%] z-0"></div>

          {/* Enemy HUD */}
          <div 
            className="absolute top-8 left-4 bg-gradient-to-b from-gray-100 to-gray-200 border-2 border-gray-500 rounded-sm shadow-sm w-48 px-2 py-1 z-20"
            style={{ clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0 100%)' }}
          >
            <div className="flex justify-between items-center font-bold text-gray-800 text-sm md:text-base pr-2 mb-1">
              <span>{monster.name}</span>
              <span className="text-gray-600 text-xs">Lv.5</span>
            </div>
            <div className="bg-gray-800 h-2.5 rounded-sm w-[90%] ml-auto mt-0.5 border-2 border-gray-400 p-[1px] flex justify-end">
              <div className="h-full bg-green-500 w-full rounded-sm" style={{ width: `${(enemyHp / monster.maxHp) * 100}%` }}></div>
            </div>
          </div>
          
          {/* Enemy Sprite */}
          <motion.div 
            animate={
              phase === 'attackAnim' && enemyHp === 0 ? { opacity: [1, 0, 1, 0], scale: 0 } : 
              { y: [0, -5, 0] }
            }
            transition={{ repeat: phase !== 'attackAnim' ? Infinity : 0, duration: 2 }}
            className={`absolute top-12 right-12 w-32 h-32 rounded-full ${monster.color} bg-opacity-90 flex items-center justify-center text-6xl shadow-[0_5px_15px_rgba(0,0,0,0.3)] border-[3px] border-white z-10 backdrop-blur-sm`}
          >
            {monster.emoji}
          </motion.div>

          {/* Player Sprite */}
          <div 
            className="absolute bottom-12 left-16 text-8xl z-10 opacity-90 brightness-[0.7] contrast-[1.4]"
            style={{ filter: 'drop-shadow(3px 3px 0px rgba(0,0,0,0.5))' }}
          >
            🧑‍💻
          </div>

          {/* Player HUD */}
          <div 
            className="absolute bottom-6 right-2 bg-gradient-to-b from-gray-100 to-gray-200 border-2 border-gray-500 rounded-sm shadow-xl w-56 px-2 py-1 z-20"
            style={{ clipPath: 'polygon(5% 0, 100% 0, 100% 100%, 0 100%)' }}
          >
            <div className="flex justify-between items-center font-bold text-gray-800 text-sm md:text-base pl-2 pr-1 mb-1">
              <span>Trainer</span>
              <span className="text-gray-600 text-xs">Lv.1</span>
            </div>
            <div className="bg-gray-800 h-2.5 rounded-sm w-[90%] ml-auto mt-0.5 border-2 border-gray-400 p-[1px]">
              <div className={`h-full rounded-sm transition-all duration-300 ${playerHp <= 20 ? 'bg-red-500' : playerHp <= 50 ? 'bg-yellow-400' : 'bg-green-500'}`} style={{ width: `${(playerHp / 100) * 100}%` }}></div>
            </div>
            <div className="text-right text-xs font-bold mt-1 text-gray-700 pr-2">
              {playerHp} / 100
            </div>
          </div>

        </div>

        {/* 2. 대화창 & 액션 메뉴 영역 (Bottom-half: approx 30% height, 120px) */}
        <div className="h-[100px] md:h-[120px] bg-[#333333] p-1 shrink-0 flex gap-1 z-30">
          
          {/* 좌측: 대화 상자 (텍스트 박스) - 완전히 Pure CSS */}
          <div className="flex-1 bg-white border-[6px] border-[#ccae5e] rounded p-2 relative shadow-[0_0_0_2px_#333333_inset]">
            <p className="text-black font-bold text-sm md:text-base leading-snug md:leading-relaxed whitespace-pre-wrap font-sans mt-0.5 ml-1">
              {dialogText}
            </p>
            {phase === 'caught' && (
              <button onClick={onClose} className="absolute bottom-1 right-2 bg-[#ccae5e] text-black font-bold px-3 py-0.5 rounded-sm text-sm hover:brightness-110 shadow-sm border border-yellow-800 animate-pulse">
                ▼
              </button>
            )}
          </div>

          {/* 우측: 4버튼 액션 메뉴 박스 */}
          {(phase === 'menu' || phase === 'quiz') && (
            <div className="w-[160px] md:w-[200px] bg-[#424242] border-[3px] border-[#555555] rounded-md px-1 py-1 shadow-inner">
              
              {/* 기본 전투/도망 4버튼 레이아웃 */}
              {phase === 'menu' && (
                <div className="grid grid-cols-2 grid-rows-2 h-full gap-1">
                  <button onClick={handleFight} className="bg-[#f08080] border-2 border-white rounded shadow-sm hover:bg-[#f69696] active:scale-95 text-white font-bold text-xs md:text-sm tracking-tight transition-transform">
                    싸우기
                  </button>
                  <button className="bg-[#f4a460] border-2 border-white rounded shadow-sm text-white font-bold text-xs md:text-sm tracking-tight opacity-50 cursor-not-allowed">
                    가방
                  </button>
                  <button className="bg-[#3cb371] border-2 border-white rounded shadow-sm text-white font-bold text-xs md:text-sm tracking-tight opacity-50 cursor-not-allowed">
                    포켓몬
                  </button>
                  <button onClick={handleRun} className="bg-[#4682b4] border-2 border-white rounded shadow-sm hover:bg-[#589acc] active:scale-95 text-white font-bold text-xs md:text-sm tracking-tight transition-transform">
                    도망치기
                  </button>
                </div>
              )}

              {/* 퀴즈 답변 버튼 레이아웃 */}
              {phase === 'quiz' && currentQuiz && (
                <div className="flex flex-col h-full gap-1 overflow-y-auto pr-1">
                  {currentQuiz.options.map((opt, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      className="bg-white border-2 border-[#ccae5e] text-gray-800 font-bold text-xs py-1 px-1 rounded shadow-sm hover:bg-gray-100 flex-1 break-words text-left flex items-center shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-colors"
                      style={{ lineHeight: '1.2' }}
                    >
                      {idx+1}. {opt}
                    </button>
                  ))}
                </div>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
};
