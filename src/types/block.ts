export interface BlockConfig {
  id: string;
  type: string;
  position: BlockPosition;
  config: Record<string, any>;
}

export interface BlockPosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BlockData {
  blockId: string;
  timestamp: string;
  period: string;
  data: any;
}
