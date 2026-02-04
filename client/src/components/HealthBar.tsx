import { useGame } from "@/lib/stores/useGame";

export function HealthBar() {
  const health = useGame((state) => state.health);
  const maxHealth = useGame((state) => state.maxHealth);
  
  const healthPercentage = (health / maxHealth) * 100;
  
  const getHealthColor = () => {
    if (healthPercentage > 60) return "#4CAF50";
    if (healthPercentage > 30) return "#FFA500";
    return "#FF0000";
  };
  
  return (
    <div style={{
      position: "fixed",
      top: "20px",
      left: "20px",
      zIndex: 1000,
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      padding: "15px 20px",
      borderRadius: "10px",
      border: "2px solid #444",
      minWidth: "250px",
    }}>
      <div style={{
        color: "white",
        fontSize: "14px",
        fontWeight: "bold",
        marginBottom: "8px",
        textShadow: "1px 1px 2px black",
      }}>
        ❤️ Здоровье: {Math.round(health)}/{maxHealth}
      </div>
      
      <div style={{
        width: "100%",
        height: "20px",
        backgroundColor: "#333",
        borderRadius: "10px",
        overflow: "hidden",
        border: "1px solid #555",
      }}>
        <div style={{
          width: `${healthPercentage}%`,
          height: "100%",
          backgroundColor: getHealthColor(),
          transition: "width 0.3s ease, background-color 0.3s ease",
          boxShadow: `0 0 10px ${getHealthColor()}`,
        }} />
      </div>
    </div>
  );
}
