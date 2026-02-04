import { useEffect, useMemo } from "react";
import { useMinecraft } from "@/lib/stores/useMinecraft";
import { Block } from "./Block";

export function World() {
  const blocks = useMinecraft((state) => state.blocks);
  const generateTerrain = useMinecraft((state) => state.generateTerrain);
  
  useEffect(() => {
    generateTerrain();
  }, [generateTerrain]);
  
  const blockArray = useMemo(() => Array.from(blocks.values()), [blocks]);
  
  return (
    <group>
      {blockArray.map((block) => (
        <Block key={`${block.x},${block.y},${block.z}`} block={block} />
      ))}
    </group>
  );
}
