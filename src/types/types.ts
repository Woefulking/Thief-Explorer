export type MovementKeys = {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;
  up: boolean;
  down: boolean;
};

export type LevelInfo = {
  id: string;
  title: string;
  modelUrl: string;
  camPosition: [number, number, number];
  camTarget: [number, number, number];
};
