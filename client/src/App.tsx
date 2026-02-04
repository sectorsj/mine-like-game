import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import "@fontsource/inter";
import { World } from "./components/World";
import { Player } from "./components/Player";
import { BlockInteraction } from "./components/BlockInteraction";
import { Inventory } from "./components/Inventory";
import { WorldManager } from "./components/WorldManager";
import { CraftingSystem } from "./components/CraftingSystem";
import { HealthBar } from "./components/HealthBar";
import { GameOverScreen } from "./components/GameOverScreen";
import * as THREE from "three";

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Canvas
        shadows
        camera={{
          position: [0, 15, 0],
          fov: 75,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance"
        }}
      >
        <color attach="background" args={["#87CEEB"]} />
        
        <ambientLight intensity={0.6} />
        <directionalLight 
          position={[50, 50, 25]} 
          intensity={0.8} 
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={100}
          shadow-camera-left={-50}
          shadow-camera-right={50}
          shadow-camera-top={50}
          shadow-camera-bottom={-50}
        />
        
        <Suspense fallback={null}>
          <World />
        </Suspense>
        
        <Player />
        <BlockInteraction />
        
        <fog attach="fog" args={["#87CEEB", 50, 150]} />
      </Canvas>
      
      <Inventory />
      <WorldManager />
      <CraftingSystem />
      <HealthBar />
      <GameOverScreen />
      
      <div style={{
        position: "fixed",
        top: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        color: "white",
        padding: "15px 25px",
        borderRadius: "10px",
        fontFamily: "Inter, sans-serif",
        fontSize: "14px",
        zIndex: 1000,
        textAlign: "center",
      }}>
        <div style={{ marginBottom: "8px", fontSize: "18px", fontWeight: "bold" }}>
          🎮 Minecraft Mini
        </div>
        <div style={{ fontSize: "12px", lineHeight: "1.5" }}>
          <div>WASD - Движение | Пробел - Прыжок</div>
          <div>ЛКМ - Разрушить блок | ПКМ - Разместить блок</div>
          <div>1-5 - Выбрать тип блока</div>
          <div style={{ marginTop: "5px", fontStyle: "italic", opacity: 0.8 }}>
            Кликните для захвата мыши
          </div>
        </div>
      </div>
      
      <div style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "4px",
        height: "4px",
        backgroundColor: "white",
        borderRadius: "50%",
        border: "2px solid black",
        pointerEvents: "none",
        zIndex: 999,
      }} />
    </div>
  );
}

export default App;
