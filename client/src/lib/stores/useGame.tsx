import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "ready" | "playing" | "ended";

interface GameState {
  phase: GamePhase;
  health: number;
  maxHealth: number;
  
  // Actions
  start: () => void;
  restart: () => void;
  end: () => void;
  takeDamage: (amount: number) => void;
  heal: (amount: number) => void;
  setHealth: (health: number) => void;
}

export const useGame = create<GameState>()(
  subscribeWithSelector((set, get) => ({
    phase: "ready",
    health: 100,
    maxHealth: 100,
    
    start: () => {
      set((state) => {
        // Only transition from ready to playing
        if (state.phase === "ready") {
          return { phase: "playing" };
        }
        return {};
      });
    },
    
    restart: () => {
      set(() => ({ phase: "ready", health: 100 }));
    },
    
    end: () => {
      set((state) => {
        // Only transition from playing to ended
        if (state.phase === "playing") {
          return { phase: "ended" };
        }
        return {};
      });
    },
    
    takeDamage: (amount) => {
      set((state) => {
        const newHealth = Math.max(0, state.health - amount);
        if (newHealth === 0) {
          return { health: 0, phase: "ended" };
        }
        return { health: newHealth };
      });
    },
    
    heal: (amount) => {
      set((state) => ({
        health: Math.min(state.maxHealth, state.health + amount)
      }));
    },
    
    setHealth: (health) => {
      set({ health: Math.max(0, Math.min(get().maxHealth, health)) });
    }
  }))
);
