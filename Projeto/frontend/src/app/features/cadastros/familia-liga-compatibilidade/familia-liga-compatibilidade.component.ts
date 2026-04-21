import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface FamiliaLigaCompatibilidade {
  id: number;
  idFamiliaDe: number;
  familiaDeDescricao: string | null;
  idFamiliaPara: number;
  familiaParaDescricao: string | null;
  setupMin: number;
  permitido: boolean;
  observacoes: string | null;
}

interface FamiliaLiga {
  id: number;
  codigo: string;
  descricao: string;
}

@Component({
  selector: 'app-familia-liga-compatibilidade',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Compatibilidade de Ligas</h1>
        <p>Regras de compatibilidade entre famílias de liga</p>
      </div>
      <div class="page-header-actions">
        <button class="btn btn-primary" (click)="openNew()"><span>＋</span> Novo Registro</button>
      </div>
    </div>

    <div class="card">
      <div class="filter-bar">
        <label>Buscar:</label>
        <div class="inp-wrap" style="flex:1;min-width:180px;max-width:280px">
          <span class="inp-icon">🔍</span>
          <input type="text" class="inp inp-search" placeholder="Família…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Família De</th>
              <th>Família Para</th>
              <th style="text-align:center">Setup Min</th>
              <th style="text-align:center">Permitido</th>
              <th>Observações</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td><strong>{{ item.familiaDeDescricao }}</strong></td>
                <td>{{ item.familiaParaDescricao }}</td>
                <td style="text-align:center">{{ item.setupMin }}</td>
                <td style="text-align:center">{{ item.permitido ? '✔' : '✘' }}</td>
                <td>{{ item.observacoes || '-' }}</td>
                <td>
                  <div class="grid-actions" style="justify-content:center">
                    <button class="btn btn-ghost btn-icon" title="Editar" (click)="edit(item)">✏️</button>
                    <button class="btn btn-ghost btn-icon" title="Excluir" (click)="confirmDelete(item)" style="color:var(--c-danger)">🗑</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="grid-footer">
        <span class="grid-footer-info">{{ paginationStart() }}–{{ paginationEnd() }} de {{ filteredItems().length }}</span>
        <div class="pagination">
          <button class="page-btn" (click)="firstPage()" [disabled]="currentPage() === 1" title="Primeira">«</button>
          <button class="page-btn" (click)="prevPage()" [disabled]="currentPage() === 1" title="Anterior">‹</button>
          @for (p of pageNumbers(); track p) {
            <button class="page-btn" [class.active]="p === currentPage()" (click)="goToPage(p)">{{ p }}</button>
          }
          <button class="page-btn" (click)="nextPage()" [disabled]="currentPage() === totalPages()" title="Próxima">›</button>
          <button class="page-btn" (click)="lastPage()" [disabled]="currentPage() === totalPages()" title="Última">»</button>
        </div>
      </div>
    </div>

    @if (dialogVisible) {
      <div class="overlay" (click)="dialogVisible = false">
        <div class="modal" (click)="$event.stopPropagation()" style="max-width:550px">
          <div class="modal-header">
            <h2>{{ editing ? 'Editar' : 'Nova' }} Compatibilidade</h2>
            <div class="modal-header-back" (click)="dialogVisible = false">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <form [formGroup]="form" class="form-grid form-grid-2">
              <div class="field">
                <label class="field-required">Família De</label>
                <select class="inp" formControlName="idFamiliaDe">
                  <option [ngValue]="null">Selecione…</option>
                  @for (f of familias(); track f.id) {
                    <option [ngValue]="f.id">{{ f.descricao }}</option>
                  }
                </select>
                @if (form.get('idFamiliaDe')?.invalid && form.get('idFamiliaDe')?.touched) {
                  <span class="field-error" style="display:block">Família De é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Família Para</label>
                <select class="inp" formControlName="idFamiliaPara">
                  <option [ngValue]="null">Selecione…</option>
                  @for (f of familias(); track f.id) {
                    <option [ngValue]="f.id">{{ f.descricao }}</option>
                  }
                </select>
                @if (form.get('idFamiliaPara')?.invalid && form.get('idFamiliaPara')?.touched) {
                  <span class="field-error" style="display:block">Família Para é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Setup Min</label>
                <input type="number" class="inp" formControlName="setupMin" min="0" step="1">
                @if (form.get('setupMin')?.invalid && form.get('setupMin')?.touched) {
                  <span class="field-error" style="display:block">Setup é obrigatório</span>
                }
              </div>
              <div class="field" style="justify-content:flex-end;padding-bottom:2px">
                <label>&nbsp;</label>
                <label style="display:flex;align-items:center;gap:8px;height:var(--h-input);cursor:pointer;text-transform:none;letter-spacing:0;font-size:12px;font-weight:normal;color:var(--c-text-2)">
                  <input type="checkbox" formControlName="permitido" style="accent-color:var(--c-amber);width:14px;height:14px">
                  Permitido
                </label>
              </div>
              <div class="field form-col-full">
                <label>Observações</label>
                <textarea class="inp" formControlName="observacoes" rows="3"></textarea>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="dialogVisible = false">Cancelar</button>
            <button class="btn btn-primary" (click)="save()" [disabled]="form.invalid">💾 Salvar</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`:host { display: block; }`]
})
export class FamiliaLigaCompatibilidadeComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<FamiliaLigaCompatibilidade[]>([]);
  familias = signal<FamiliaLiga[]>([]);
  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      (i.familiaDeDescricao ?? '').toLowerCase().includes(q) ||
      (i.familiaParaDescricao ?? '').toLowerCase().includes(q)
    );
  });

  currentPage = signal(1);
  rowsPerPage = 10;
  totalPages = computed(() => Math.max(1, Math.ceil(this.filteredItems().length / this.rowsPerPage)));
  paginatedItems = computed(() => {
    const start = (this.currentPage() - 1) * this.rowsPerPage;
    return this.filteredItems().slice(start, start + this.rowsPerPage);
  });
  paginationStart = computed(() => this.filteredItems().length === 0 ? 0 : (this.currentPage() - 1) * this.rowsPerPage + 1);
  paginationEnd = computed(() => Math.min(this.currentPage() * this.rowsPerPage, this.filteredItems().length));
  pageNumbers = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages: number[] = [];
    let start = Math.max(1, current - 2);
    let end = Math.min(total, start + 4);
    start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  });

  dialogVisible = false;
  editing = false;
  editId = 0;

  form: FormGroup = this.fb.group({
    idFamiliaDe: [null, Validators.required],
    idFamiliaPara: [null, Validators.required],
    setupMin: [null, Validators.required],
    permitido: [true],
    observacoes: ['']
  });

  ngOnInit() {
    this.load();
    this.api.getAll<FamiliaLiga>('FamiliaLiga').subscribe(data => this.familias.set(data));
  }

  load() { this.api.getAll<FamiliaLigaCompatibilidade>('FamiliaLigaCompatibilidade').subscribe(data => this.items.set(data)); }

  filterTable(event: Event) {
    this.filterText.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  goToPage(p: number) { this.currentPage.set(p); }
  firstPage() { this.currentPage.set(1); }
  lastPage() { this.currentPage.set(this.totalPages()); }
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }

  openNew() { this.form.reset({ permitido: true }); this.editing = false; this.dialogVisible = true; }

  edit(item: FamiliaLigaCompatibilidade) { this.form.patchValue(item); this.editId = item.id; this.editing = true; this.dialogVisible = true; }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (this.editing) {
      this.api.update<FamiliaLigaCompatibilidade>('FamiliaLigaCompatibilidade', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<FamiliaLigaCompatibilidade>('FamiliaLigaCompatibilidade', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: FamiliaLigaCompatibilidade) {
    this.confirm.confirm({
      message: `Deseja excluir a compatibilidade "${item.familiaDeDescricao} → ${item.familiaParaDescricao}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('FamiliaLigaCompatibilidade', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
