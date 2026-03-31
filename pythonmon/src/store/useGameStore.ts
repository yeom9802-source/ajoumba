import { create } from 'zustand';

interface GameState {
  caughtMonsters: string[];
  catchMonster: (id: string) => void;
  isGameCleared: boolean;
  checkGameClear: (totalMonsters: number) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  caughtMonsters: [],
  catchMonster: (id) =>
    set((state) => {
      if (state.caughtMonsters.includes(id)) return state;
      return { caughtMonsters: [...state.caughtMonsters, id] };
    }),
  isGameCleared: false,
  checkGameClear: (totalMonsters: number) =>
    set((state) => ({
      isGameCleared: state.caughtMonsters.length >= totalMonsters,
    })),
  resetGame: () => set({ caughtMonsters: [], isGameCleared: false }),
}));
