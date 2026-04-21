import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface MotivoParada {
  id: number;
  codigo: string;
  descricao: string;
  categoriaOee: string;
  impactaOee: boolean;
  ativo: boolean;
}

@Component({
  selector: 'app-motivo-parada',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Motivos de Parada</h1>
        <p>Cadastro de motivos de parada para OEE</p>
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
          <input type="text" class="inp inp-search" placeholder="Código ou descrição…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Código</th>
              <th>Descrição</th>
              <th>Categoria OEE</th>
              <th style="text-align:center">Impacta OEE</th>
              <th style="text-align:center">Status</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td><strong>{{ item.codigo }}</strong></td>
                <td>{{ item.descricao }}</td>
                <td>{{ item.categoriaOee }}</td>
                <td style="text-align:center">{{ item.impactaOee ? '✔' : '✘' }}</td>
                <td style="text-align:center"><span class="badge" [class.badge-active]="item.ativo" [class.badge-inactive]="!item.ativo">{{ item.ativo ? 'Ativo' : 'Inativo' }}</span></td>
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
        <div class="modal" (click)="$event.stopPropagation()" style="max-width:500px">
          <div class="modal-header">
            <h2>{{ editing ? 'Editar' : 'Novo' }} Motivo de Parada</h2>
            <div class="modal-header-back" (click)="dialogVisible = false">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <form [formGroup]="form" class="form-grid form-grid-2">
              <div class="field">
                <label class="field-required">Código</label>
                <input type="text" class="inp" formControlName="codigo">
                @if (form.get('codigo')?.invalid && form.get('codigo')?.touched) {
                  <span class="field-error" style="display:block">Código é obrigatório</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Descrição</label>
                <input type="text" class="inp" formControlName="descricao">
                @if (form.get('descricao')?.invalid && form.get('descricao')?.touched) {
                  <span class="field-error" style="display:block">Descrição é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Categoria OEE</label>
                <select class="inp" formControlName="categoriaOee">
                  <option value="">Selecione…</option>
                  @for (c of categorias; track c) {
                    <option [value]="c">{{ c }}</option>
                  }
                </select>
                @if (form.get('categoriaOee')?.invalid && form.get('categoriaOee')?.touched) {
                  <span class="field-error" style="display:block">Categoria é obrigatória</span>
                }
              </div>
              <div class="field" style="justify-content:flex-end;padding-bottom:2px">
                <label>&nbsp;</label>
                <label style="display:flex;align-items:center;gap:8px;height:var(--h-input);cursor:pointer;text-transform:none;letter-spacing:0;font-size:12px;font-weight:normal;color:var(--c-text-2)">
                  <input type="checkbox" formControlName="impactaOee" style="accent-color:var(--c-amber);width:14px;height:14px">
                  Impacta OEE
                </label>
              </div>
              <div class="field" style="justify-content:flex-end;padding-bottom:2px">
                <label>&nbsp;</label>
                <label style="display:flex;align-items:center;gap:8px;height:var(--h-input);cursor:pointer;text-transform:none;letter-spacing:0;font-size:12px;font-weight:normal;color:var(--c-text-2)">
                  <input type="checkbox" formControlName="ativo" style="accent-color:var(--c-amber);width:14px;height:14px">
                  Registro Ativo
                </label>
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
  styles: [`:host { display: block; } .modal { overflow: visible; } .modal-body { overflow: visible; } .modal-footer { position: relative; z-index: 0; }`]
})
export class MotivoParadaComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<MotivoParada[]>([]);
  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i => i.codigo.toLowerCase().includes(q) || i.descricao.toLowerCase().includes(q) || i.categoriaOee.toLowerCase().includes(q));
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

  categorias = ['DISPONIBILIDADE', 'DESEMPENHO', 'PLANEJADA', 'QUALIDADE'];

  form: FormGroup = this.fb.group({
    codigo: ['', Validators.required],
    descricao: ['', Validators.required],
    categoriaOee: ['', Validators.required],
    impactaOee: [true],
    ativo: [true]
  });

  ngOnInit() { this.load(); }

  load() { this.api.getAll<MotivoParada>('MotivoParada').subscribe(data => this.items.set(data)); }

  filterTable(event: Event) {
    this.filterText.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  goToPage(p: number) { this.currentPage.set(p); }
  firstPage() { this.currentPage.set(1); }
  lastPage() { this.currentPage.set(this.totalPages()); }
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }

  openNew() { this.form.reset({ ativo: true, impactaOee: true }); this.editing = false; this.dialogVisible = true; }

  edit(item: MotivoParada) { this.form.patchValue(item); this.editId = item.id; this.editing = true; this.dialogVisible = true; }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (this.editing) {
      this.api.update<MotivoParada>('MotivoParada', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<MotivoParada>('MotivoParada', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: MotivoParada) {
    this.confirm.confirm({
      message: `Deseja excluir "${item.descricao}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('MotivoParada', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
