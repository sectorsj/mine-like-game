import { useEffect } from "react";
import { useMinecraft, BlockType } from "@/lib/stores/useMinecraft";

const blockTypes: BlockType[] = ["grass", "dirt", "stone", "wood", "sand", "brick", "cobblestone", "planks", "leaves", "glass", "snow", "ice"];

const blockColors: Record<BlockType, string> = {
  grass: "#7CFC00",
  dirt: "#8B4513",
  stone: "#696969",
  wood: "#D2691E",
  sand: "#F4A460",
  brick: "#B22222",
  cobblestone: "#808080",
  planks: "#CD853F",
  leaves: "#228B22",
  glass: "#ADD8E6",
  snow: "#FFFAFA",
  ice: "#B0E0E6",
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

export function Inventory() {
  const selectedBlockType = useMinecraft((state) => state.selectedBlockType);
  const setSelectedBlockType = useMinecraft((state) => state.setSelectedBlockType);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const num = parseInt(e.key);
      if (num >= 1 && num <= blockTypes.length) {
        setSelectedBlockType(blockTypes[num - 1]);
        console.log("Selected block type:", blockTypes[num - 1]);
      }
    };
    
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [setSelectedBlockType]);
  
  return (
    <div style={{
      position: "fixed",
      bottom: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      maxWidth: "90vw",
      zIndex: 1000,
    }}>
      <div style={{
        display: "flex",
        gap: "8px",
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: "12px",
        borderRadius: "10px",
        overflowX: "auto",
        maxWidth: "100%",
      }}>
        {blockTypes.map((type, index) => (
          <div
            key={type}
            onClick={() => setSelectedBlockType(type)}
            style={{
              minWidth: "55px",
              width: "55px",
              height: "55px",
              backgroundColor: blockColors[type],
              border: selectedBlockType === type ? "3px solid white" : "2px solid #444",
              borderRadius: "5px",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              transition: "all 0.2s",
              boxShadow: selectedBlockType === type ? "0 0 10px rgba(255,255,255,0.5)" : "none",
            }}
          >
            {index < 9 && (
              <div style={{
                position: "absolute",
                top: "3px",
                left: "3px",
                color: "white",
                fontSize: "10px",
                fontWeight: "bold",
                textShadow: "1px 1px 2px black",
              }}>
                {index + 1}
              </div>
            )}
            <div style={{
              color: "white",
              fontSize: "8px",
              fontWeight: "bold",
              textShadow: "1px 1px 2px black",
              textAlign: "center",
              marginTop: index < 9 ? "18px" : "0",
              padding: "2px",
            }}>
              {blockNames[type]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
