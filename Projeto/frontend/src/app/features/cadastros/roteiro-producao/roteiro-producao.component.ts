import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface RoteiroProducao {
  id: number;
  idProduto: number;
  produtoDescricao: string;
  versao: number;
  descricao: string;
  vigente: boolean;
  dataVigencia: string;
  observacoes: string;
}

@Component({
  selector: 'app-roteiro-producao',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Roteiros de Produção</h1>
        <p>Cadastro de roteiros de produção do sistema</p>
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
          <input type="text" class="inp inp-search" placeholder="Descrição ou produto…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Produto</th>
              <th style="text-align:center">Versão</th>
              <th>Descrição</th>
              <th style="text-align:center">Vigente</th>
              <th>Data Vigência</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td>{{ item.produtoDescricao }}</td>
                <td style="text-align:center">{{ item.versao }}</td>
                <td>{{ item.descricao }}</td>
                <td style="text-align:center"><span class="badge" [class.badge-active]="item.vigente" [class.badge-inactive]="!item.vigente">{{ item.vigente ? 'Vigente' : 'Inativo' }}</span></td>
                <td>{{ item.dataVigencia }}</td>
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
        <div class="modal" (click)="$event.stopPropagation()" style="max-width:700px">
          <div class="modal-header">
            <h2>{{ editing ? 'Editar' : 'Novo' }} Roteiro de Produção</h2>
            <div class="modal-header-back" (click)="dialogVisible = false">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <form [formGroup]="form" class="form-grid form-grid-2">
              <div class="field">
                <label class="field-required">Produto</label>
                <select class="inp" formControlName="idProduto">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of produtos(); track item.id) {
                    <option [ngValue]="item.id">{{ item.descricao }}</option>
                  }
                </select>
                @if (form.get('idProduto')?.invalid && form.get('idProduto')?.touched) {
                  <span class="field-error" style="display:block">Produto é obrigatório</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Versão</label>
                <input type="number" class="inp" formControlName="versao">
                @if (form.get('versao')?.invalid && form.get('versao')?.touched) {
                  <span class="field-error" style="display:block">Versão é obrigatória</span>
                }
              </div>
              <div class="field">
                <label>Descrição</label>
                <input type="text" class="inp" formControlName="descricao">
              </div>
              <div class="field">
                <label>Data Vigência</label>
                <input type="date" class="inp" formControlName="dataVigencia">
              </div>
              <div class="field form-col-full">
                <label>Observações</label>
                <textarea class="inp" formControlName="observacoes" rows="3"></textarea>
              </div>
              <div class="field" style="justify-content:flex-end;padding-bottom:2px">
                <label>&nbsp;</label>
                <label style="display:flex;align-items:center;gap:8px;height:var(--h-input);cursor:pointer;text-transform:none;letter-spacing:0;font-size:12px;font-weight:normal;color:var(--c-text-2)">
                  <input type="checkbox" formControlName="vigente" style="accent-color:var(--c-amber);width:14px;height:14px">
                  Vigente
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
  styles: [`:host { display: block; }`]
})
export class RoteiroProducaoComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<RoteiroProducao[]>([]);
  produtos = signal<any[]>([]);

  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      (i.descricao || '').toLowerCase().includes(q) || (i.produtoDescricao || '').toLowerCase().includes(q)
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
    idProduto: ['', Validators.required],
    versao: [1, Validators.required],
    descricao: [''],
    vigente: [false],
    dataVigencia: [''],
    observacoes: ['']
  });

  ngOnInit() {
    this.load();
    this.api.getAll<any>('Produto').subscribe(data => this.produtos.set(data));
  }

  load() { this.api.getAll<RoteiroProducao>('RoteiroProducao').subscribe(data => this.items.set(data)); }

  filterTable(event: Event) {
    this.filterText.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  goToPage(p: number) { this.currentPage.set(p); }
  firstPage() { this.currentPage.set(1); }
  lastPage() { this.currentPage.set(this.totalPages()); }
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }

  openNew() { this.form.reset({ vigente: false, versao: 1 }); this.editing = false; this.dialogVisible = true; }

  edit(item: RoteiroProducao) { this.form.patchValue(item); this.editId = item.id; this.editing = true; this.dialogVisible = true; }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (data.dataVigencia === '') data.dataVigencia = null;
    if (this.editing) {
      this.api.update<RoteiroProducao>('RoteiroProducao', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<RoteiroProducao>('RoteiroProducao', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: RoteiroProducao) {
    this.confirm.confirm({
      message: `Deseja excluir "${item.descricao || 'roteiro v' + item.versao}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('RoteiroProducao', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
