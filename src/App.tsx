import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PointerLockControls, useGLTF, Clone } from '@react-three/drei';
import type { PointerLockControls as PointerLockControlsImpl } from 'three-stdlib';
import type { MovementKeys } from './types/types';
import { KEY_MAP, LEVELS, RUN_SPEED, WALK_SPEED } from './consts/consts';

const createKeys = (): MovementKeys => ({
  forward: false,
  backward: false,
  left: false,
  right: false,
  sprint: false,
  up: false,
  down: false,
});

function Level({ modelUrl }: { modelUrl: string }) {
  const { scene } = useGLTF(modelUrl);

  return (
    <group dispose={null}>
      <Clone object={scene} />
    </group>
  );
}

function FlyControls() {
  const controlsRef = useRef<PointerLockControlsImpl>(null);
  const keys = useRef(createKeys());

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = KEY_MAP[event.code];

      if (!key) return;

      keys.current[key as keyof MovementKeys] = true;
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const key = KEY_MAP[event.code];

      if (!key) return;

      keys.current[key as keyof MovementKeys] = false;
    };

    const handleBlur = () => {
      keys.current = createKeys();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  useFrame((_, delta) => {
    const controls = controlsRef.current;

    if (!controls?.isLocked) return;

    const currentKeys = keys.current;
    const speed = (currentKeys.sprint ? RUN_SPEED : WALK_SPEED) * delta;

    if (currentKeys.forward) {
      controls.moveForward(speed);
    }

    if (currentKeys.backward) {
      controls.moveForward(-speed);
    }

    if (currentKeys.left) {
      controls.moveRight(-speed);
    }

    if (currentKeys.right) {
      controls.moveRight(speed);
    }

    if (currentKeys.up) {
      controls.getObject().position.y += speed;
    }

    if (currentKeys.down) {
      controls.getObject().position.y -= speed;
    }
  });

  return <PointerLockControls ref={controlsRef} selector=".game-viewport" />;
}

function CameraSpawn({
  position,
  target,
}: {
  position: [number, number, number];
  target: [number, number, number];
}) {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(...position);
    camera.lookAt(...target);
    camera.updateMatrixWorld();
  }, [camera, position, target]);

  return null;
}

function App() {
  const [selectedLevelId, setSelectedLevelId] = useState('training');
  const selectedLevel = LEVELS.find((level) => level.id === selectedLevelId);

  const handleLevelChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const levelId = event.target.value;

    const level = LEVELS.find((item) => item.id === levelId);

    if (!level) return;

    setSelectedLevelId(levelId);
  };

  if (!selectedLevel) {
    return <div>Level not found</div>;
  }

  return (
    <div className="viewport">
      <div className="game-viewport">
        <Canvas camera={{ position: [10, 10, 10], fov: 75 }}>
          <Suspense fallback={null}>
            <Level key={selectedLevel.id} modelUrl={selectedLevel.modelUrl} />
          </Suspense>

          <CameraSpawn position={selectedLevel.camPosition} target={selectedLevel.camTarget} />

          <ambientLight intensity={2} />

          <FlyControls />
        </Canvas>
      </div>

      <div className="wrapper">
        <label htmlFor="level-select" className="label">
          Select Level:
        </label>

        <select
          id="level-select"
          value={selectedLevelId}
          onChange={handleLevelChange}
          className="select"
        >
          {LEVELS.map((level) => (
            <option key={level.id} value={level.id}>
              {level.title}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default App;
