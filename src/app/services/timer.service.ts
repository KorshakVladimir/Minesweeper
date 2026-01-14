import { Injectable, signal } from '@angular/core';
import { Subject, interval, takeUntil, Observable, map, startWith } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TimerService {
  private readonly _elapsed = signal<number>(0);
  private readonly stop$ = new Subject<void>();
  private isRunning = false;

  readonly elapsed = this._elapsed.asReadonly();

  start(): void {
    if (this.isRunning) return;

    this.isRunning = true;
    interval(1000)
      .pipe(takeUntil(this.stop$))
      .subscribe(() => {
        this._elapsed.update(value => value + 1);
      });
  }

  stop(): void {
    if (!this.isRunning) return;

    this.isRunning = false;
    this.stop$.next();
  }

  reset(): void {
    this.stop();
    this._elapsed.set(0);
  }

  getElapsed$(): Observable<number> {
    return interval(1000).pipe(
      startWith(0),
      map(() => this._elapsed())
    );
  }
}

