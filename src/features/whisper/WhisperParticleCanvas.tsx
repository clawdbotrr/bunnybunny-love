import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { AdditiveBlending, Color, Points as ThreePoints } from 'three';

const PARTICLE_COUNT = 10_000;

function WhisperParticleSystem() {
  const pointsRef = useRef<ThreePoints>(null);

  const { positions, colors } = useMemo(() => {
    const positionArray = new Float32Array(PARTICLE_COUNT * 3);
    const colorArray = new Float32Array(PARTICLE_COUNT * 3);
    const pink = new Color('#ff73cb');
    const violet = new Color('#b682ff');
    const aqua = new Color('#73fff2');
    const color = new Color();

    for (let index = 0; index < PARTICLE_COUNT; index += 1) {
      const progress = index / PARTICLE_COUNT;
      const turns = 30;
      const spiral = progress * Math.PI * 2 * turns;
      const sphereTheta = Math.acos(1 - 2 * progress);
      const spherePhi = spiral * 0.35;
      const shellRadius = 1.8 + Math.sin(progress * Math.PI * 8) * 0.24;
      const swirlRadius = 0.85 + progress * 2.2 + Math.random() * 0.35;
      const blend = 0.52 + Math.sin(progress * Math.PI * 6) * 0.12;

      const x =
        Math.cos(spiral) * swirlRadius * blend +
        Math.sin(sphereTheta) * Math.cos(spherePhi) * shellRadius * (1 - blend);
      const y =
        Math.sin(spiral * 0.72) * (2.6 - progress * 1.1) * blend +
        Math.cos(sphereTheta) * shellRadius * (1 - blend);
      const z =
        Math.sin(spiral) * swirlRadius * blend +
        Math.sin(sphereTheta) * Math.sin(spherePhi) * shellRadius * (1 - blend);

      positionArray[index * 3] = x;
      positionArray[index * 3 + 1] = y;
      positionArray[index * 3 + 2] = z;

      color.copy(pink).lerp(violet, progress * 0.6).lerp(aqua, Math.random() * 0.42);
      colorArray[index * 3] = color.r;
      colorArray[index * 3 + 1] = color.g;
      colorArray[index * 3 + 2] = color.b;
    }

    return {
      positions: positionArray,
      colors: colorArray,
    };
  }, []);

  useFrame(({ clock }, delta) => {
    if (!pointsRef.current) {
      return;
    }

    pointsRef.current.rotation.y += delta * 0.08;
    pointsRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.18) * 0.22;
    pointsRef.current.rotation.z = Math.cos(clock.elapsedTime * 0.14) * 0.08;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.92}
        depthWrite={false}
        vertexColors
        blending={AdditiveBlending}
      />
    </points>
  );
}

export function WhisperParticleCanvas() {
  return (
    <div className="whisper-stage__canvas">
      <Canvas camera={{ position: [0, 0, 9], fov: 54 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={['#06020c']} />
        <fog attach="fog" args={['#06020c', 7, 18]} />
        <ambientLight intensity={0.34} />
        <pointLight position={[5, 4, 3]} color="#ff7dd1" intensity={24} distance={18} decay={2} />
        <pointLight position={[-4, -3, 4]} color="#72fff2" intensity={18} distance={16} decay={2} />
        <pointLight position={[0, 0, -6]} color="#a06dff" intensity={12} distance={20} decay={2} />
        <WhisperParticleSystem />
      </Canvas>
    </div>
  );
}
