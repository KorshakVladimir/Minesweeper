import { Component, inject, effect, OnDestroy } from '@angular/core';
import { GameService } from '../../services/game.service';
import { TimerService } from '../../services/timer.service';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <div class="header">
      <div class="header__counter">
        {{ formatNumber(gameService.flagCount()) }}
      </div>
      <button 
        class="header__reset-btn" 
        (click)="onReset()"
        [attr.data-state]="gameService.gameState()"
      >
        @switch (gameService.gameState()) {
          @case ('won') { 😎 }
          @case ('lost') { 😵 }
          @default { 🙂 }
        }
      </button>
      <div class="header__timer">
        {{ formatNumber(timerService.elapsed()) }}
      </div>
    </div>
  `,
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnDestroy {
  protected readonly gameService = inject(GameService);
  protected readonly timerService = inject(TimerService);

  constructor() {
    effect(() => {
      const state = this.gameService.gameState();
      if (state === 'playing') {
        this.timerService.start();
      } else if (state === 'won' || state === 'lost') {
        this.timerService.stop();
      }
    });
  }

  ngOnDestroy(): void {
    this.timerService.stop();
  }

  onReset(): void {
    this.timerService.reset();
    this.gameService.initializeGame();
  }

  formatNumber(value: number): string {
    return String(Math.max(0, Math.min(999, value))).padStart(3, '0');
  }
}

