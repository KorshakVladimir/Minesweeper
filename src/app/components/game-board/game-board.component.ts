import { Component, inject } from '@angular/core';
import { GameService } from '../../services/game.service';
import { CellComponent } from '../cell/cell.component';
import { BOARD_SIZE } from '../../models/cell.model';

@Component({
  selector: 'app-game-board',
  standalone: true,
  imports: [CellComponent],
  template: `
    <div class="board" [style.--board-size]="boardSize">
      @for (row of gameService.board(); track $index) {
        <div class="board__row">
          @for (cell of row; track cell.col) {
            <app-cell
              [cell]="cell"
              (cellClick)="onCellClick(cell.row, cell.col)"
              (cellRightClick)="onCellRightClick(cell.row, cell.col)"
            />
          }
        </div>
      }
    </div>
  `,
  styleUrl: './game-board.component.scss'
})
export class GameBoardComponent {
  protected readonly gameService = inject(GameService);
  protected readonly boardSize = BOARD_SIZE;

  onCellClick(row: number, col: number): void {
    this.gameService.revealCell(row, col);
  }

  onCellRightClick(row: number, col: number): void {
    this.gameService.toggleFlag(row, col);
  }
}

