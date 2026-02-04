import { useTexture } from "@react-three/drei";
import { Block as BlockType } from "@/lib/stores/useMinecraft";
import * as THREE from "three";

interface BlockProps {
  block: BlockType;
}

const textureMap: Record<import("@/lib/stores/useMinecraft").BlockType, string> = {
  grass: "/textures/grass.png",
  dirt: "/textures/grass.png",
  stone: "/textures/asphalt.png",
  wood: "/textures/wood.jpg",
  sand: "/textures/sand.jpg",
  brick: "/textures/asphalt.png",
  cobblestone: "/textures/asphalt.png",
  planks: "/textures/wood.jpg",
  leaves: "/textures/grass.png",
  glass: "/textures/sky.png",
  snow: "/textures/grass.png",
  ice: "/textures/sky.png",
};

export function Block({ block }: BlockProps) {
  const texture = useTexture(textureMap[block.type]);
  
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;

  return (
    <mesh position={[block.x, block.y, block.z]} userData={{ blockPosition: [block.x, block.y, block.z] }}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}
