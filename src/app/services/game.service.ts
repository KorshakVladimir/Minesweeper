import { Injectable, signal, computed } from '@angular/core';
import { Cell, GameState, BOARD_SIZE, MINE_COUNT } from '../models/cell.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly _board = signal<Cell[][]>([]);
  private readonly _gameState = signal<GameState>('idle');
  private readonly _flagCount = signal<number>(MINE_COUNT);

  readonly board = this._board.asReadonly();
  readonly gameState = this._gameState.asReadonly();
  readonly flagCount = this._flagCount.asReadonly();

  readonly remainingMines = computed(() => this._flagCount());

  constructor() {
    this.initializeGame();
  }

  initializeGame(): void {
    const board = this.createEmptyBoard();
    this.placeMines(board);
    this.calculateAdjacentMines(board);
    this._board.set(board);
    this._gameState.set('idle');
    this._flagCount.set(MINE_COUNT);
  }

  private createEmptyBoard(): Cell[][] {
    const board: Cell[][] = [];
    for (let row = 0; row < BOARD_SIZE; row++) {
      board[row] = [];
      for (let col = 0; col < BOARD_SIZE; col++) {
        board[row][col] = {
          row,
          col,
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          adjacentMines: 0
        };
      }
    }
    return board;
  }

  private placeMines(board: Cell[][]): void {
    let minesPlaced = 0;
    while (minesPlaced < MINE_COUNT) {
      const row = Math.floor(Math.random() * BOARD_SIZE);
      const col = Math.floor(Math.random() * BOARD_SIZE);
      if (!board[row][col].isMine) {
        board[row][col].isMine = true;
        minesPlaced++;
      }
    }
  }

  private calculateAdjacentMines(board: Cell[][]): void {
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        if (!board[row][col].isMine) {
          board[row][col].adjacentMines = this.countAdjacentMines(board, row, col);
        }
      }
    }
  }

  private countAdjacentMines(board: Cell[][], row: number, col: number): number {
    let count = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const newRow = row + dr;
        const newCol = col + dc;
        if (this.isValidCell(newRow, newCol) && board[newRow][newCol].isMine) {
          count++;
        }
      }
    }
    return count;
  }

  private isValidCell(row: number, col: number): boolean {
    return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
  }

  revealCell(row: number, col: number): void {
    const board = this._board();
    const cell = board[row][col];

    if (cell.isRevealed || cell.isFlagged) return;

    if (this._gameState() === 'idle') {
      this._gameState.set('playing');
    }

    if (this._gameState() !== 'playing') return;

    if (cell.isMine) {
      this.gameOver(board);
      return;
    }

    this.revealCellRecursive(board, row, col);
    this._board.set([...board]);

    if (this.checkWinCondition(board)) {
      this._gameState.set('won');
    }
  }

  private revealCellRecursive(board: Cell[][], row: number, col: number): void {
    if (!this.isValidCell(row, col)) return;

    const cell = board[row][col];
    if (cell.isRevealed || cell.isFlagged || cell.isMine) return;

    cell.isRevealed = true;

    if (cell.adjacentMines === 0) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          this.revealCellRecursive(board, row + dr, col + dc);
        }
      }
    }
  }

  toggleFlag(row: number, col: number): void {
    if (this._gameState() === 'won' || this._gameState() === 'lost') return;

    const board = this._board();
    const cell = board[row][col];

    if (cell.isRevealed) return;

    if (this._gameState() === 'idle') {
      this._gameState.set('playing');
    }

    if (cell.isFlagged) {
      cell.isFlagged = false;
      this._flagCount.update(count => count + 1);
    } else {
      cell.isFlagged = true;
      this._flagCount.update(count => count - 1);
    }

    this._board.set([...board]);
  }

  private gameOver(board: Cell[][]): void {
    this._gameState.set('lost');
    
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        if (board[row][col].isMine) {
          board[row][col].isRevealed = true;
        }
      }
    }
    
    this._board.set([...board]);
  }

  private checkWinCondition(board: Cell[][]): boolean {
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        const cell = board[row][col];
        if (!cell.isMine && !cell.isRevealed) {
          return false;
        }
      }
    }
    return true;
  }
}

