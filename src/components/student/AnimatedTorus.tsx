
import { Float } from "@react-three/drei";
import { useRef } from "react";
import { Mesh } from "three";

export const AnimatedTorus = () => {
  const meshRef = useRef<Mesh>(null);

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <torusGeometry args={[1, 0.4, 16, 100]} />
        <meshStandardMaterial color="#14b8a6" />
      </mesh>
    </Float>
  );
};
