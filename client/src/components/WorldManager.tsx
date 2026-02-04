import { useState, useEffect } from "react";
import { useMinecraft } from "@/lib/stores/useMinecraft";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

interface SavedWorld {
  id: number;
  name: string;
  blocksData: any;
  createdAt: string;
  updatedAt: string;
}

export function WorldManager() {
  const [isOpen, setIsOpen] = useState(false);
  const [worlds, setWorlds] = useState<SavedWorld[]>([]);
  const [worldName, setWorldName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const blocks = useMinecraft((state) => state.blocks);
  const generateTerrain = useMinecraft((state) => state.generateTerrain);
  
  const loadWorlds = async () => {
    try {
      const response = await apiRequest("GET", "/api/worlds");
      const data = await response.json();
      setWorlds(data);
    } catch (error) {
      console.error("Failed to load worlds:", error);
    }
  };
  
  useEffect(() => {
    if (isOpen) {
      loadWorlds();
    }
  }, [isOpen]);
  
  const saveWorld = async () => {
    if (!worldName.trim()) {
      alert("Введите название мира");
      return;
    }
    
    setIsSaving(true);
    try {
      const blocksArray = Array.from(blocks.entries()).map(([key, block]) => ({
        key,
        block
      }));
      
      await apiRequest("POST", "/api/worlds", {
        name: worldName,
        blocksData: blocksArray
      });
      
      setWorldName("");
      await loadWorlds();
      alert("Мир сохранён!");
    } catch (error) {
      console.error("Failed to save world:", error);
      alert("Ошибка при сохранении мира");
    } finally {
      setIsSaving(false);
    }
  };
  
  const loadWorld = async (world: SavedWorld) => {
    try {
      const blocksArray = world.blocksData as Array<{ key: string; block: any }>;
      const newBlocks = new Map();
      
      blocksArray.forEach(({ key, block }) => {
        newBlocks.set(key, block);
      });
      
      useMinecraft.setState({ blocks: newBlocks });
      setIsOpen(false);
      alert(`Мир "${world.name}" загружен!`);
    } catch (error) {
      console.error("Failed to load world:", error);
      alert("Ошибка при загрузке мира");
    }
  };
  
  const deleteWorld = async (id: number) => {
    if (!confirm("Удалить этот мир?")) return;
    
    try {
      await apiRequest("DELETE", `/api/worlds/${id}`);
      await loadWorlds();
    } catch (error) {
      console.error("Failed to delete world:", error);
      alert("Ошибка при удалении мира");
    }
  };
  
  const createNewWorld = () => {
    if (confirm("Создать новый мир? Текущий несохранённый прогресс будет утерян.")) {
      generateTerrain();
      setIsOpen(false);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            zIndex: 1000,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            color: "white",
            border: "2px solid #444",
          }}
        >
          💾 Миры
        </Button>
      </DialogTrigger>
      <DialogContent style={{
        backgroundColor: "rgba(30, 30, 30, 0.95)",
        color: "white",
        border: "2px solid #444",
        maxWidth: "600px",
      }}>
        <DialogHeader>
          <DialogTitle style={{ color: "white", fontSize: "24px" }}>Управление мирами</DialogTitle>
        </DialogHeader>
        
        <div style={{ marginTop: "20px" }}>
          <div style={{ marginBottom: "20px" }}>
            <h3 style={{ marginBottom: "10px", fontSize: "16px" }}>Сохранить текущий мир</h3>
            <div style={{ display: "flex", gap: "10px" }}>
              <Input
                placeholder="Название мира"
                value={worldName}
                onChange={(e) => setWorldName(e.target.value)}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  color: "white",
                  border: "1px solid #555",
                }}
              />
              <Button onClick={saveWorld} disabled={isSaving}>
                {isSaving ? "Сохранение..." : "Сохранить"}
              </Button>
            </div>
          </div>
          
          <div style={{ marginBottom: "20px" }}>
            <Button onClick={createNewWorld} variant="secondary" style={{ width: "100%" }}>
              🌍 Создать новый мир
            </Button>
          </div>
          
          <div>
            <h3 style={{ marginBottom: "10px", fontSize: "16px" }}>Сохранённые миры</h3>
            <div style={{ maxHeight: "300px", overflowY: "auto" }}>
              {worlds.length === 0 ? (
                <p style={{ color: "#888", padding: "20px", textAlign: "center" }}>
                  Нет сохранённых миров
                </p>
              ) : (
                worlds.map((world) => (
                  <div
                    key={world.id}
                    style={{
                      padding: "15px",
                      marginBottom: "10px",
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      borderRadius: "5px",
                      border: "1px solid #555",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontWeight: "bold", marginBottom: "5px" }}>{world.name}</div>
                        <div style={{ fontSize: "12px", color: "#aaa" }}>
                          {new Date(world.createdAt).toLocaleString("ru-RU")}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <Button
                          onClick={() => loadWorld(world)}
                          size="sm"
                          variant="default"
                        >
                          Загрузить
                        </Button>
                        <Button
                          onClick={() => deleteWorld(world.id)}
                          size="sm"
                          variant="destructive"
                        >
                          Удалить
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
