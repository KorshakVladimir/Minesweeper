export interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  adjacentMines: number;
}

export type GameState = 'idle' | 'playing' | 'won' | 'lost';

export const BOARD_SIZE = 9;
export const MINE_COUNT = 10;

