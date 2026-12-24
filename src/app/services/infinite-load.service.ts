import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InfiniteLoadService {
  setScrollPosition(y: number, behavior: ScrollBehavior = 'smooth'): void {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: y,
        behavior
      });
    }
  }

  scrollToTop(): void {
    this.setScrollPosition(0, 'instant');
  }
}
