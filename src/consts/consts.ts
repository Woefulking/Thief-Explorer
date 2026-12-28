import type { LevelInfo } from '../types/types';

export const WALK_SPEED = 10;
export const RUN_SPEED = 40;

export const KEY_MAP: Record<string, string> = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'backward',
  ArrowDown: 'backward',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  ShiftLeft: 'sprint',
  ShiftRight: 'sprint',
  Space: 'up',
  ControlLeft: 'down',
  ControlRight: 'down',
};

export const LEVELS: LevelInfo[] = [
  {
    id: 'training',
    title: 'A Keeper’s Training',
    modelUrl: '/models/training.glb',
    camPosition: [25, 5, 3],
    camTarget: [0, 0, 0],
  },
  {
    id: 'prison',
    title: 'Break from Cragscleft Prison',
    modelUrl: '/models/prison.glb',
    camPosition: [530, -140, -140],
    camTarget: [0, -40, -100],
  },
  {
    id: 'bonehoard',
    title: 'Down in the Bonehoard',
    modelUrl: '/models/bonehoard.glb',
    camPosition: [353, 110, -121],
    camTarget: [0, -40, 0],
  },
  {
    id: 'sword',
    title: 'The Sword',
    modelUrl: '/models/sword.glb',
    camPosition: [311, -200, 118],
    camTarget: [300, -200, 118],
  },
  {
    id: 'chaos',
    title: 'Into the Maw of Chaos',
    modelUrl: '/models/chaos.glb',
    camPosition: [-407, 175, -149],
    camTarget: [-390, 170, -150],
  },
];
