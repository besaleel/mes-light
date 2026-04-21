import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {

  success(msg: string): void {
    this.show(msg, 'toast-success', '✔');
  }

  error(msg: string): void {
    this.show(msg, 'toast-danger', '✘');
  }

  info(msg: string): void {
    this.show(msg, '', 'ℹ');
  }

  private show(msg: string, cls: string, icon: string): void {
    const area = document.getElementById('toast-area');
    if (!area) return;

    const el = document.createElement('div');
    el.className = `toast ${cls}`;
    el.innerHTML = `<span class="toast-ico">${icon}</span><span>${this.escapeHtml(msg)}</span>`;
    area.appendChild(el);

    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity .2s';
      setTimeout(() => el.remove(), 200);
    }, 3000);
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
