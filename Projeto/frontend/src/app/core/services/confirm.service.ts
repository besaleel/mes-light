import { Injectable, signal } from '@angular/core';

export interface ConfirmOptions {
  message: string;
  header: string;
  accept: () => void;
  reject?: () => void;
}

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  visible = signal(false);
  options = signal<ConfirmOptions>({ message: '', header: '', accept: () => {} });

  confirm(opts: ConfirmOptions): void {
    this.options.set(opts);
    this.visible.set(true);
  }

  accept(): void {
    this.options().accept();
    this.visible.set(false);
  }

  reject(): void {
    this.options().reject?.();
    this.visible.set(false);
  }
}
