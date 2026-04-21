import { Component, inject } from '@angular/core';
import { ConfirmService } from '../../core/services/confirm.service';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  template: `
    @if (confirm.visible()) {
      <div class="overlay" (click)="confirm.reject()">
        <div class="modal confirm-dialog" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>{{ confirm.options().header }}</h2>
            <div class="modal-header-back" (click)="confirm.reject()">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <div class="confirm-icon">⚠</div>
            <div class="confirm-text">
              <h3>{{ confirm.options().header }}</h3>
              <p>{{ confirm.options().message }}</p>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="confirm.reject()">Cancelar</button>
            <button class="btn btn-danger" (click)="confirm.accept()">Confirmar Exclusão</button>
          </div>
        </div>
      </div>
    }
  `
})
export class ConfirmDialogComponent {
  confirm = inject(ConfirmService);
}
