import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type BlockType = "grass" | "dirt" | "stone" | "wood" | "sand" | "brick" | "cobblestone" | "planks" | "leaves" | "glass" | "snow" | "ice";

export interface Block {
  x: number;
  y: number;
  z: number;
  type: BlockType;
}

interface MinecraftState {
  blocks: Map<string, Block>;
  selectedBlockType: BlockType;
  
  addBlock: (x: number, y: number, z: number, type: BlockType) => void;
  removeBlock: (x: number, y: number, z: number) => void;
  getBlock: (x: number, y: number, z: number) => Block | undefined;
  setSelectedBlockType: (type: BlockType) => void;
  generateTerrain: () => void;
}

const getBlockKey = (x: number, y: number, z: number): string => {
  return `${Math.round(x)},${Math.round(y)},${Math.round(z)}`;
};

export const useMinecraft = create<MinecraftState>()(
  subscribeWithSelector((set, get) => ({
    blocks: new Map(),
    selectedBlockType: "grass",
    
    addBlock: (x, y, z, type) => {
      const key = getBlockKey(x, y, z);
      const newBlocks = new Map(get().blocks);
      newBlocks.set(key, { x: Math.round(x), y: Math.round(y), z: Math.round(z), type });
      set({ blocks: newBlocks });
    },
    
    removeBlock: (x, y, z) => {
      const key = getBlockKey(x, y, z);
      const newBlocks = new Map(get().blocks);
      newBlocks.delete(key);
      set({ blocks: newBlocks });
    },
    
    getBlock: (x, y, z) => {
      const key = getBlockKey(x, y, z);
      return get().blocks.get(key);
    },
    
    setSelectedBlockType: (type) => {
      set({ selectedBlockType: type });
    },
    
    generateTerrain: () => {
      const newBlocks = new Map<string, Block>();
      const size = 20;
      const height = 5;
      
      for (let x = -size; x < size; x++) {
        for (let z = -size; z < size; z++) {
          const terrainHeight = Math.floor(
            Math.sin(x * 0.1) * Math.cos(z * 0.1) * 2 + 
            Math.sin(x * 0.05) * Math.cos(z * 0.05) * 3
          );
          
          for (let y = 0; y <= height + terrainHeight; y++) {
            let blockType: BlockType;
            
            if (y === height + terrainHeight) {
              blockType = "grass";
            } else if (y >= height + terrainHeight - 2) {
              blockType = "dirt";
            } else if (y >= height + terrainHeight - 5) {
              blockType = "stone";
            } else {
              blockType = "stone";
            }
            
            const key = getBlockKey(x, y, z);
            newBlocks.set(key, { x, y, z, type: blockType });
          }
          
          if (Math.random() > 0.95 && terrainHeight > 0) {
            const treeHeight = 4;
            for (let ty = 1; ty <= treeHeight; ty++) {
              const key = getBlockKey(x, height + terrainHeight + ty, z);
              newBlocks.set(key, { 
                x, 
                y: height + terrainHeight + ty, 
                z, 
                type: "wood" 
              });
            }
          }
        }
      }
      
      set({ blocks: newBlocks });
    },
  }))
);
