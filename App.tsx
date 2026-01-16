
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FallingWord } from './types';
import { HANGEUL_WORDS, MAX_WORDS, SPAWN_INTERVAL, BASE_FALL_DURATION, VARIATION_FALL_DURATION, TOTAL_FLOWERS } from './constants';
import FabricBackground from './components/FabricBackground';
import FlowerBed from './components/FlowerBed';
import ConfettiEffect from './components/ConfettiEffect';
import { audioService } from './services/audioService';

const App: React.FC = () => {
  const [activeWords, setActiveWords] = useState<FallingWord[]>([]);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [activeFlowers, setActiveFlowers] = useState<number[]>(Array.from({length: TOTAL_FLOWERS}, (_, i) => i));
  const [explosions, setExplosions] = useState<{id: string, x: number, y: number}[]>([]);
  
  const gameRef = useRef<HTMLDivElement>(null);
  const spawnTimerRef = useRef<ReturnType<typeof setInterval>>();

  const spawnWord = useCallback(() => {
    setActiveWords(prev => {
      if (prev.length >= MAX_WORDS) return prev;
      
      const newWord: FallingWord = {
        id: Math.random().toString(36).substr(2, 9),
        text: HANGEUL_WORDS[Math.floor(Math.random() * HANGEUL_WORDS.length)],
        x: 15 + Math.random() * 70, // Keep words away from extreme edges
        duration: BASE_FALL_DURATION + (Math.random() - 0.5) * VARIATION_FALL_DURATION,
        startTime: Date.now(),
        isPopping: false
      };
      return [...prev, newWord];
    });
  }, []);

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    spawnTimerRef.current = setInterval(spawnWord, SPAWN_INTERVAL);
    
    const checkCollision = setInterval(() => {
      const now = Date.now();
      setActiveWords(prev => {
        const hitIndices: number[] = [];
        const remaining = prev.filter((word, idx) => {
          const progress = (now - word.startTime) / word.duration;
          if (progress >= 0.88) { // Word reached the flower bed level
            hitIndices.push(idx);
            return false;
          }
          return true;
        });

        if (hitIndices.length > 0) {
          hitIndices.forEach(idx => {
            const word = prev[idx];
            // Trigger explosion at the bottom
            if (gameRef.current) {
              const rect = gameRef.current.getBoundingClientRect();
              setExplosions(e => [...e, { 
                id: Math.random().toString(), 
                x: (word.x / 100) * rect.width, 
                y: rect.height * 0.88 
              }]);
            }
            
            // Damage a flower
            setActiveFlowers(currentFlowers => {
              if (currentFlowers.length === 0) return currentFlowers;
              const randomIndex = Math.floor(Math.random() * currentFlowers.length);
              const nextFlowers = currentFlowers.filter((_, i) => i !== randomIndex);
              
              if (nextFlowers.length === 0) {
                setGameOver(true);
                audioService.stopBGM();
                audioService.playFail();
              } else {
                audioService.playFail(); // "Ouch" sound
              }
              return nextFlowers;
            });
          });
        }
        return remaining;
      });
    }, 100);

    return () => {
      clearInterval(spawnTimerRef.current);
      clearInterval(checkCollision);
    };
  }, [gameStarted, gameOver, spawnWord]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.trim();
    setUserInput(val);

    const matchIndex = activeWords.findIndex(w => w.text === val);
    if (matchIndex !== -1) {
      const word = activeWords[matchIndex];
      const now = Date.now();
      const progress = (now - word.startTime) / word.duration;
      
      if (gameRef.current) {
        const rect = gameRef.current.getBoundingClientRect();
        const y = progress * rect.height * 0.88;
        const x = (word.x / 100) * rect.width;
        setExplosions(prev => [...prev, { id: Math.random().toString(), x, y }]);
      }

      audioService.playPop();
      setScore(s => s + 1);
      setActiveWords(prev => prev.filter((_, i) => i !== matchIndex));
      setUserInput('');
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setGameOver(false);
    setActiveFlowers(Array.from({length: TOTAL_FLOWERS}, (_, i) => i));
    setScore(0);
    setActiveWords([]);
    audioService.startBGM();
  };

  const resetGame = () => {
    startGame();
    audioService.playSuccess();
  };

  return (
    <div 
      ref={gameRef}
      className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center bg-[#e0f2fe] fabric-texture"
    >
      <FabricBackground />
      <FlowerBed activeFlowers={activeFlowers} />

      {/* Score and Flower Health */}
      <div className="absolute top-6 left-6 z-20 flex flex-col gap-3">
        <div className="bg-white/90 px-6 py-2 rounded-full border-4 border-dashed border-sky-400 shadow-lg transform -rotate-1">
          <span className="text-3xl font-bold text-sky-600">점수: {score}</span>
        </div>
        <div className="bg-white/90 px-4 py-2 rounded-full border-4 border-dashed border-pink-400 shadow-lg flex gap-1">
          {Array.from({length: TOTAL_FLOWERS}).map((_, i) => (
            <div key={i} className={`w-4 h-4 rounded-full border-2 border-white ${activeFlowers.includes(i) ? 'bg-pink-400' : 'bg-gray-200'}`}></div>
          ))}
        </div>
      </div>

      {!gameStarted && (
         <div className="absolute inset-0 bg-white/30 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-white p-12 rounded-[3rem] border-8 border-dashed border-sky-400 shadow-2xl text-center transform rotate-1">
              <h1 className="text-7xl font-bold text-sky-600 mb-4 font-['Gaegu']">한글 팝팝!</h1>
              <p className="text-2xl text-gray-500 mb-8">꽃들이 모두 사라지기 전에<br/>단어를 입력해서 지켜주세요!</p>
              <button
                onClick={startGame}
                className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-5 px-12 rounded-3xl text-4xl shadow-[0_10px_0_rgb(14,165,233)] hover:shadow-[0_5px_0_rgb(14,165,233)] hover:translate-y-[5px] active:translate-y-[10px] active:shadow-none transition-all"
              >
                시작하기
              </button>
            </div>
         </div>
      )}

      {/* Falling Words */}
      {gameStarted && !gameOver && activeWords.map(word => {
        const progress = (Date.now() - word.startTime) / word.duration;
        return (
          <div
            key={word.id}
            className="absolute transition-all ease-linear"
            style={{
              left: `${word.x}%`,
              top: `${progress * 88}%`,
              transform: `translate(-50%, -50%) rotate(${(progress - 0.5) * 15}deg)`,
            }}
          >
            <div className="relative group">
              <div className="absolute top-2 left-2 w-full h-full bg-black/5 rounded-2xl blur-sm"></div>
              <div className="bg-white px-6 py-3 rounded-2xl border-4 border-dashed border-sky-200 shadow-lg flex items-center justify-center transform group-hover:scale-105 transition-transform cursor-default">
                 <span className="text-5xl font-bold text-sky-800 tracking-wider">
                   {word.text}
                 </span>
              </div>
              {/* Paper fasteners */}
              <div className="absolute -top-2 -left-2 w-5 h-5 bg-pink-300 rounded-full border-2 border-white/50"></div>
              <div className="absolute -bottom-2 -right-2 w-5 h-5 bg-yellow-300 rounded-full border-2 border-white/50"></div>
            </div>
          </div>
        );
      })}

      {/* Explosions */}
      {explosions.map(exp => (
        <ConfettiEffect 
          key={exp.id} 
          x={exp.x} 
          y={exp.y} 
          onComplete={() => setExplosions(prev => prev.filter(e => e.id !== exp.id))} 
        />
      ))}

      {/* Input Field */}
      {gameStarted && !gameOver && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30">
          <input
            autoFocus
            type="text"
            value={userInput}
            onChange={handleInputChange}
            placeholder="단어를 적어요!"
            className="w-80 px-8 py-5 text-4xl text-center bg-white/95 rounded-3xl border-4 border-dashed border-sky-400 shadow-2xl focus:outline-none focus:ring-8 focus:ring-sky-100 placeholder:text-sky-100 transition-all font-bold text-sky-700"
            onBlur={(e) => !gameOver && e.target.focus()}
          />
        </div>
      )}

      {/* Game Over Modal */}
      {gameOver && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white p-12 rounded-[3rem] border-8 border-dashed border-pink-400 shadow-2xl text-center max-w-md w-full transform -rotate-1">
            <h2 className="text-7xl font-bold text-pink-600 mb-2">끝!</h2>
            <p className="text-2xl text-gray-500 mb-8 font-medium">꽃들이 모두 소풍을 떠났어요.</p>
            <div className="bg-pink-50 rounded-3xl p-8 mb-10 border-4 border-dashed border-pink-100 relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-xl text-pink-400 font-bold uppercase tracking-widest mb-2">우리 아이 점수</p>
                <p className="text-8xl font-black text-pink-600">{score}</p>
              </div>
              {/* Decorative background circle */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-pink-100 rounded-full opacity-50"></div>
            </div>
            <button
              onClick={resetGame}
              className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-5 px-10 rounded-3xl text-4xl shadow-[0_10px_0_rgb(14,165,233)] active:translate-y-[10px] active:shadow-none transition-all"
            >
              다시 하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
