import { Component, input, output } from '@angular/core';
import { Cell } from '../../models/cell.model';

@Component({
  selector: 'app-cell',
  standalone: true,
  template: `
    <button
      class="cell"
      [class.cell--revealed]="cell().isRevealed"
      [class.cell--flagged]="cell().isFlagged"
      [class.cell--mine]="cell().isRevealed && cell().isMine"
      [attr.data-adjacent]="cell().isRevealed && !cell().isMine && cell().adjacentMines > 0 ? cell().adjacentMines : null"
      (click)="onLeftClick()"
      (contextmenu)="onRightClick($event)"
    >
      @if (cell().isRevealed) {
        @if (cell().isMine) {
          <span class="cell__mine">💣</span>
        } @else if (cell().adjacentMines > 0) {
          <span class="cell__number cell__number--{{ cell().adjacentMines }}">
            {{ cell().adjacentMines }}
          </span>
        }
      } @else if (cell().isFlagged) {
        <span class="cell__flag">🚩</span>
      }
    </button>
  `,
  styleUrl: './cell.component.scss'
})
export class CellComponent {
  cell = input.required<Cell>();

  cellClick = output<void>();
  cellRightClick = output<void>();

  onLeftClick(): void {
    this.cellClick.emit();
  }

  onRightClick(event: MouseEvent): void {
    event.preventDefault();
    this.cellRightClick.emit();
  }
}

