import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import { useMinecraft } from "@/lib/stores/useMinecraft";
import { useGame } from "@/lib/stores/useGame";
import * as THREE from "three";

const PLAYER_HEIGHT = 1.8;
const PLAYER_SPEED = 5;
const JUMP_FORCE = 8;
const GRAVITY = 20;
const FALL_DAMAGE_THRESHOLD = 15;
const FALL_DAMAGE_MULTIPLIER = 5;

export function Player() {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const velocityRef = useRef(new THREE.Vector3(0, 0, 0));
  const getBlock = useMinecraft((state) => state.getBlock);
  const takeDamage = useGame((state) => state.takeDamage);
  
  const fallVelocityRef = useRef(0);
  
  const keysPressed = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
  });
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          keysPressed.current.forward = true;
          break;
        case "KeyS":
        case "ArrowDown":
          keysPressed.current.backward = true;
          break;
        case "KeyA":
        case "ArrowLeft":
          keysPressed.current.left = true;
          break;
        case "KeyD":
        case "ArrowRight":
          keysPressed.current.right = true;
          break;
        case "Space":
          keysPressed.current.jump = true;
          break;
      }
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          keysPressed.current.forward = false;
          break;
        case "KeyS":
        case "ArrowDown":
          keysPressed.current.backward = false;
          break;
        case "KeyA":
        case "ArrowLeft":
          keysPressed.current.left = false;
          break;
        case "KeyD":
        case "ArrowRight":
          keysPressed.current.right = false;
          break;
        case "Space":
          keysPressed.current.jump = false;
          break;
      }
    };
    
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
    
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, []);
  
  useEffect(() => {
    camera.position.set(0, 15, 0);
  }, [camera]);
  
  const checkCollision = (x: number, y: number, z: number): boolean => {
    const blockX = Math.floor(x);
    const blockY = Math.floor(y);
    const blockZ = Math.floor(z);
    
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -2; dy <= 0; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const block = getBlock(blockX + dx, blockY + dy, blockZ + dz);
          if (block) {
            const dist = new THREE.Vector3(
              x - (block.x + 0.5),
              y - (block.y + 0.5),
              z - (block.z + 0.5)
            );
            
            if (Math.abs(dist.x) < 0.8 && Math.abs(dist.y) < PLAYER_HEIGHT / 2 + 0.5 && Math.abs(dist.z) < 0.8) {
              return true;
            }
          }
        }
      }
    }
    
    return false;
  };
  
  const isOnGround = (): boolean => {
    const pos = camera.position;
    return checkCollision(pos.x, pos.y - PLAYER_HEIGHT / 2 - 0.1, pos.z);
  };
  
  useFrame((_, delta) => {
    if (!controlsRef.current) return;
    
    const direction = new THREE.Vector3();
    const frontVector = new THREE.Vector3(
      0,
      0,
      (keysPressed.current.backward ? 1 : 0) - (keysPressed.current.forward ? 1 : 0)
    );
    const sideVector = new THREE.Vector3(
      (keysPressed.current.left ? 1 : 0) - (keysPressed.current.right ? 1 : 0),
      0,
      0
    );
    
    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(PLAYER_SPEED)
      .applyEuler(camera.rotation);
    
    direction.y = 0;
    
    const onGround = isOnGround();
    
    if (onGround && keysPressed.current.jump) {
      velocityRef.current.y = JUMP_FORCE;
    }
    
    if (!onGround) {
      velocityRef.current.y -= GRAVITY * delta;
      fallVelocityRef.current = Math.min(fallVelocityRef.current, velocityRef.current.y);
    } else {
      if (velocityRef.current.y < 0) {
        const fallSpeed = Math.abs(fallVelocityRef.current);
        if (fallSpeed > FALL_DAMAGE_THRESHOLD) {
          const damage = (fallSpeed - FALL_DAMAGE_THRESHOLD) * FALL_DAMAGE_MULTIPLIER;
          takeDamage(damage);
          console.log(`Fall damage: ${damage.toFixed(1)} (fall speed: ${fallSpeed.toFixed(1)})`);
        }
        fallVelocityRef.current = 0;
        velocityRef.current.y = 0;
      }
    }
    
    const newPosX = camera.position.x + direction.x * delta;
    const newPosY = camera.position.y + velocityRef.current.y * delta;
    const newPosZ = camera.position.z + direction.z * delta;
    
    if (!checkCollision(newPosX, camera.position.y, camera.position.z)) {
      camera.position.x = newPosX;
    }
    
    if (!checkCollision(camera.position.x, newPosY, camera.position.z)) {
      camera.position.y = newPosY;
    } else {
      velocityRef.current.y = 0;
    }
    
    if (!checkCollision(camera.position.x, camera.position.y, newPosZ)) {
      camera.position.z = newPosZ;
    }
    
    if (camera.position.y < -10) {
      takeDamage(50);
      camera.position.set(0, 15, 0);
      velocityRef.current.set(0, 0, 0);
      fallVelocityRef.current = 0;
      console.log("Fell into void! Damage: 50");
    }
  });
  
  return <PointerLockControls ref={controlsRef} />;
}
