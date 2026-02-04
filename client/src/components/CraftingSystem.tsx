import { useState } from "react";
import { BlockType } from "@/lib/stores/useMinecraft";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

interface Recipe {
  result: BlockType;
  ingredients: Array<{ type: BlockType; count: number }>;
  resultCount: number;
}

const recipes: Recipe[] = [
  {
    result: "planks",
    ingredients: [{ type: "wood", count: 1 }],
    resultCount: 4,
  },
  {
    result: "brick",
    ingredients: [
      { type: "stone", count: 2 },
      { type: "dirt", count: 1 },
    ],
    resultCount: 3,
  },
  {
    result: "cobblestone",
    ingredients: [{ type: "stone", count: 2 }],
    resultCount: 3,
  },
  {
    result: "glass",
    ingredients: [{ type: "sand", count: 2 }],
    resultCount: 1,
  },
];

const blockEmojis: Record<BlockType, string> = {
  grass: "🌱",
  dirt: "🟫",
  stone: "🪨",
  wood: "🪵",
  sand: "🏖️",
  brick: "🧱",
  cobblestone: "⬛",
  planks: "🪜",
  leaves: "🍃",
  glass: "🔷",
  snow: "❄️",
  ice: "🧊",
};

const blockNames: Record<BlockType, string> = {
  grass: "Трава",
  dirt: "Земля",
  stone: "Камень",
  wood: "Дерево",
  sand: "Песок",
  brick: "Кирпич",
  cobblestone: "Булыжник",
  planks: "Доски",
  leaves: "Листва",
  glass: "Стекло",
  snow: "Снег",
  ice: "Лёд",
};

export function CraftingSystem() {
  const [isOpen, setIsOpen] = useState(false);
  
  const craft = (recipe: Recipe) => {
    console.log(`Crafted ${recipe.resultCount}x ${recipe.result}`);
    alert(`Создано ${recipe.resultCount}x ${blockNames[recipe.result]}!\n(В реальной игре это добавится в инвентарь)`);
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          style={{
            position: "fixed",
            top: "20px",
            right: "150px",
            zIndex: 1000,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            color: "white",
            border: "2px solid #444",
          }}
        >
          🛠️ Крафт
        </Button>
      </DialogTrigger>
      <DialogContent style={{
        backgroundColor: "rgba(30, 30, 30, 0.95)",
        color: "white",
        border: "2px solid #444",
        maxWidth: "700px",
        maxHeight: "80vh",
        overflowY: "auto",
      }}>
        <DialogHeader>
          <DialogTitle style={{ color: "white", fontSize: "24px" }}>Крафтинг</DialogTitle>
        </DialogHeader>
        
        <div style={{ marginTop: "20px" }}>
          <p style={{ color: "#aaa", marginBottom: "20px", fontSize: "14px" }}>
            Создавайте новые блоки из имеющихся материалов
          </p>
          
          <div style={{ display: "grid", gap: "15px" }}>
            {recipes.map((recipe, index) => (
              <div
                key={index}
                style={{
                  padding: "20px",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "10px",
                  border: "1px solid #555",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "10px" }}>
                      {blockEmojis[recipe.result]} {blockNames[recipe.result]} (x{recipe.resultCount})
                    </div>
                    
                    <div style={{ fontSize: "14px", color: "#ccc" }}>
                      <div style={{ marginBottom: "5px", fontWeight: "bold" }}>Требуется:</div>
                      {recipe.ingredients.map((ing, i) => (
                        <div key={i} style={{ marginLeft: "10px" }}>
                          {blockEmojis[ing.type]} {blockNames[ing.type]} x{ing.count}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => craft(recipe)}
                    style={{
                      marginLeft: "20px",
                      backgroundColor: "#4CAF50",
                      color: "white",
                    }}
                  >
                    Создать
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{
            marginTop: "30px",
            padding: "15px",
            backgroundColor: "rgba(255, 165, 0, 0.2)",
            borderRadius: "8px",
            border: "1px solid rgba(255, 165, 0, 0.5)",
          }}>
            <div style={{ fontSize: "14px", color: "#ffcc00" }}>
              ℹ️ <strong>Подсказка:</strong> В будущей версии система крафтинга будет интегрирована с инвентарём для автоматического использования материалов!
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
