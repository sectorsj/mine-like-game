import { useGame } from "@/lib/stores/useGame";
import { Button } from "./ui/button";

export function GameOverScreen() {
  const phase = useGame((state) => state.phase);
  const restart = useGame((state) => state.restart);
  
  if (phase !== "ended") return null;
  
  const handleRestart = () => {
    restart();
    window.location.reload();
  };
  
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.9)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10000,
    }}>
      <div style={{
        backgroundColor: "rgba(139, 0, 0, 0.8)",
        padding: "50px",
        borderRadius: "20px",
        border: "3px solid #FF0000",
        textAlign: "center",
        boxShadow: "0 0 30px rgba(255, 0, 0, 0.5)",
      }}>
        <div style={{
          fontSize: "60px",
          fontWeight: "bold",
          color: "#FF0000",
          marginBottom: "20px",
          textShadow: "2px 2px 4px black",
        }}>
          💀 ИГРА ОКОНЧЕНА
        </div>
        
        <div style={{
          fontSize: "24px",
          color: "white",
          marginBottom: "30px",
          textShadow: "1px 1px 2px black",
        }}>
          Ваше здоровье закончилось
        </div>
        
        <Button
          onClick={handleRestart}
          style={{
            padding: "20px 40px",
            fontSize: "20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "2px solid white",
            cursor: "pointer",
            borderRadius: "10px",
            fontWeight: "bold",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
          }}
        >
          🔄 Начать заново
        </Button>
      </div>
    </div>
  );
}
