import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { useMinecraft } from "@/lib/stores/useMinecraft";
import * as THREE from "three";

export function BlockInteraction() {
  const { camera, scene } = useThree();
  const addBlock = useMinecraft((state) => state.addBlock);
  const removeBlock = useMinecraft((state) => state.removeBlock);
  const selectedBlockType = useMinecraft((state) => state.selectedBlockType);
  
  useEffect(() => {
    const raycaster = new THREE.Raycaster();
    const maxDistance = 10;
    
    const handleClick = (event: MouseEvent) => {
      raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
      
      const intersects = raycaster.intersectObjects(scene.children, true);
      
      for (const intersect of intersects) {
        if (intersect.object.userData.blockPosition) {
          const [x, y, z] = intersect.object.userData.blockPosition;
          
          if (intersect.distance > maxDistance) continue;
          
          if (event.button === 0) {
            removeBlock(x, y, z);
            console.log("Removed block at", x, y, z);
          } else if (event.button === 2) {
            const normal = intersect.face?.normal;
            if (normal) {
              const newX = x + Math.round(normal.x);
              const newY = y + Math.round(normal.y);
              const newZ = z + Math.round(normal.z);
              
              addBlock(newX, newY, newZ, selectedBlockType);
              console.log("Added block at", newX, newY, newZ, "Type:", selectedBlockType);
            }
          }
          
          break;
        }
      }
    };
    
    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };
    
    document.addEventListener("click", handleClick);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("mousedown", handleClick);
    
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [camera, scene, addBlock, removeBlock, selectedBlockType]);
  
  return null;
}
