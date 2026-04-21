import { Component, inject, OnInit, signal, computed, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';
import { environment } from '../../../../environments/environment';

interface OrdemVenda {
  id: number;
  numero: string;
  idProduto: number;
  produtoDescricao: string;
  quantidadeKg: number;
  clienteNome: string;
  clienteCnpj: string;
  clienteRef: string;
  dataEmissao: string;
  dataEntrega: string;
  status: string;
  observacoes: string;
  criadoPor: string;
  criadoEm: string;
}

@Component({
  selector: 'app-ordem-venda',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Ordens de Venda</h1>
        <p>Gestão de ordens de venda</p>
      </div>
      <div class="page-header-actions">
        <button class="btn btn-secondary" (click)="importarOvs()" [disabled]="importando">
          {{ importando ? '⏳ Importando...' : '📥 Importar novas OVs' }}
        </button>
        <input type="file" #fileInput accept=".csv" style="display:none" (change)="onFileSelected($event)">
        <button class="btn btn-primary" (click)="openNew()"><span>＋</span> Novo Registro</button>
      </div>
    </div>

    <div class="card">
      <div class="filter-bar">
        <label>Buscar:</label>
        <div class="inp-wrap" style="flex:1;min-width:180px;max-width:280px">
          <span class="inp-icon">🔍</span>
          <input type="text" class="inp inp-search" placeholder="Número, cliente, produto ou status…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Número</th>
              <th>Produto</th>
              <th style="text-align:right">Qtde (kg)</th>
              <th>Cliente</th>
              <th>Emissão</th>
              <th>Entrega</th>
              <th>Status</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td><strong>{{ item.numero }}</strong></td>
                <td>{{ item.produtoDescricao }}</td>
                <td style="text-align:right">{{ item.quantidadeKg }}</td>
                <td>{{ item.clienteNome }}</td>
                <td>{{ item.dataEmissao }}</td>
                <td>{{ item.dataEntrega }}</td>
                <td>{{ item.status }}</td>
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
        <div class="modal" (click)="$event.stopPropagation()" style="max-width:650px">
          <div class="modal-header">
            <h2>{{ editing ? 'Editar' : 'Nova' }} Ordem de Venda</h2>
            <div class="modal-header-back" (click)="dialogVisible = false">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <form [formGroup]="form" class="form-grid form-grid-2">
              <div class="field">
                <label class="field-required">Número</label>
                <input type="text" class="inp" formControlName="numero">
                @if (form.get('numero')?.invalid && form.get('numero')?.touched) {
                  <span class="field-error" style="display:block">Número é obrigatório</span>
                }
              </div>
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
                <label class="field-required">Quantidade (kg)</label>
                <input type="number" class="inp" formControlName="quantidadeKg">
                @if (form.get('quantidadeKg')?.invalid && form.get('quantidadeKg')?.touched) {
                  <span class="field-error" style="display:block">Quantidade é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Cliente</label>
                <input type="text" class="inp" formControlName="clienteNome">
                @if (form.get('clienteNome')?.invalid && form.get('clienteNome')?.touched) {
                  <span class="field-error" style="display:block">Cliente é obrigatório</span>
                }
              </div>
              <div class="field">
                <label>CNPJ</label>
                <input type="text" class="inp" formControlName="clienteCnpj">
              </div>
              <div class="field">
                <label>Ref. Cliente</label>
                <input type="text" class="inp" formControlName="clienteRef">
              </div>
              <div class="field">
                <label class="field-required">Data Emissão</label>
                <input type="date" class="inp" formControlName="dataEmissao">
                @if (form.get('dataEmissao')?.invalid && form.get('dataEmissao')?.touched) {
                  <span class="field-error" style="display:block">Data emissão é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Data Entrega</label>
                <input type="date" class="inp" formControlName="dataEntrega">
                @if (form.get('dataEntrega')?.invalid && form.get('dataEntrega')?.touched) {
                  <span class="field-error" style="display:block">Data entrega é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Status</label>
                <select class="inp" formControlName="status">
                  <option value="">Selecione…</option>
                  @for (s of statuses; track s) {
                    <option [value]="s">{{ s }}</option>
                  }
                </select>
                @if (form.get('status')?.invalid && form.get('status')?.touched) {
                  <span class="field-error" style="display:block">Status é obrigatório</span>
                }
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

    @if (showResultado) {
      <div class="overlay" (click)="showResultado = false">
        <div class="modal" (click)="$event.stopPropagation()" style="max-width:460px">
          <div class="modal-header">
            <h2>Resultado da Importação</h2>
            <div class="modal-header-back" (click)="showResultado = false">‹ Fechar</div>
          </div>
          <div class="modal-body">
            @if (resultado) {
              <div class="import-result">
                <div class="import-stat success">
                  <span class="import-stat-icon">✅</span>
                  <span class="import-stat-num">{{ resultado.importadas }}</span>
                  <span>OVs importadas com sucesso</span>
                </div>
                <div class="import-stat warn">
                  <span class="import-stat-icon">⚠️</span>
                  <span class="import-stat-num">{{ resultado.duplicadas }}</span>
                  <span>OVs já existentes (ignoradas)</span>
                </div>
                <div class="import-stat error">
                  <span class="import-stat-icon">❌</span>
                  <span class="import-stat-num">{{ resultado.erros }}</span>
                  <span>Linhas com erro</span>
                </div>
                @if (resultado.listaErros?.length) {
                  <ul class="import-errors">
                    @for (e of resultado.listaErros; track e.linha) {
                      <li><strong>Linha {{ e.linha }}:</strong> {{ e.motivo }}</li>
                    }
                  </ul>
                }
              </div>
            }
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary" (click)="showResultado = false">OK</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`:host { display: block; }
    .import-result { padding: 20px; }
    .import-result h3 { font-size: 14px; margin-bottom: 16px; color: var(--c-text); }
    .import-stat { display: flex; align-items: center; gap: 10px; padding: 8px 0; font-size: 13px; }
    .import-stat-icon { font-size: 18px; width: 24px; text-align: center; }
    .import-stat-num { font-weight: bold; font-size: 16px; min-width: 30px; }
    .import-stat.success .import-stat-num { color: var(--c-success); }
    .import-stat.warn .import-stat-num { color: var(--c-gold); }
    .import-stat.error .import-stat-num { color: var(--c-danger); }
    .import-errors { margin-top: 12px; background: #FFF5F5; border: 1px solid rgba(200,0,0,.15); border-radius: var(--radius-sm); padding: 10px 14px; max-height: 150px; overflow-y: auto; }
    .import-errors li { font-size: 11px; color: var(--c-danger); margin-bottom: 4px; }
  `]
})
export class OrdemVendaComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);
  private http = inject(HttpClient);

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  items = signal<OrdemVenda[]>([]);
  produtos = signal<any[]>([]);
  modalidadeAtiva = 'NENHUMA';
  importando = false;
  showResultado = false;
  resultado: any = null;

  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      i.numero.toLowerCase().includes(q) ||
      (i.clienteNome || '').toLowerCase().includes(q) ||
      (i.produtoDescricao || '').toLowerCase().includes(q) ||
      i.status.toLowerCase().includes(q)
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

  statuses = ['ABERTA', 'EM_PRODUCAO', 'ATENDIDA', 'CANCELADA'];

  form: FormGroup = this.fb.group({
    numero: ['', Validators.required],
    idProduto: [null, Validators.required],
    quantidadeKg: [null, Validators.required],
    clienteNome: ['', Validators.required],
    clienteCnpj: [''],
    clienteRef: [''],
    dataEmissao: [null, Validators.required],
    dataEntrega: [null, Validators.required],
    status: ['', Validators.required],
    observacoes: ['']
  });

  ngOnInit() {
    this.load();
    this.api.getAll<any>('Produto').subscribe(data => this.produtos.set(data));
    this.http.get<any>(`${environment.apiUrl}/ConfiguracaoIntegracao`).subscribe({
      next: (cfg) => this.modalidadeAtiva = cfg.modalidadeAtiva || 'NENHUMA',
      error: () => this.modalidadeAtiva = 'NENHUMA'
    });
  }

  load() { this.api.getAll<OrdemVenda>('OrdemVenda').subscribe(data => this.items.set(data)); }

  filterTable(event: Event) {
    this.filterText.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  goToPage(p: number) { this.currentPage.set(p); }
  firstPage() { this.currentPage.set(1); }
  lastPage() { this.currentPage.set(this.totalPages()); }
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }

  openNew() { this.form.reset(); this.editing = false; this.dialogVisible = true; }

  edit(item: OrdemVenda) {
    this.form.patchValue(item);
    this.editId = item.id;
    this.editing = true;
    this.dialogVisible = true;
  }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (data.dataEmissao === '') data.dataEmissao = null;
    if (data.dataEntrega === '') data.dataEntrega = null;
    if (this.editing) {
      this.api.update<OrdemVenda>('OrdemVenda', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<OrdemVenda>('OrdemVenda', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: OrdemVenda) {
    this.confirm.confirm({
      message: `Deseja excluir a OV "${item.numero}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('OrdemVenda', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }

  importarOvs() {
    if (this.modalidadeAtiva === 'NENHUMA') {
      this.toast.error('Nenhuma modalidade de importação configurada. Acesse Configurações.');
      return;
    }
    if (this.modalidadeAtiva === 'CSV') {
      this.fileInput.nativeElement.value = '';
      this.fileInput.nativeElement.click();
    } else if (this.modalidadeAtiva === 'API') {
      this.importarApi();
    }
  }

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.importando = true;
    const formData = new FormData();
    formData.append('arquivo', file, file.name);
    this.http.post<any>(`${environment.apiUrl}/OrdemVenda/importar-csv`, formData).subscribe({
      next: (res) => {
        this.resultado = res;
        this.showResultado = true;
        this.importando = false;
        this.load();
        if (res.importadas > 0) this.toast.success(`${res.importadas} OV(s) importada(s)`);
        else this.toast.info('Nenhuma OV nova importada');
      },
      error: () => {
        this.toast.error('Falha ao importar CSV');
        this.importando = false;
      }
    });
  }

  importarApi() {
    this.importando = true;
    this.http.post<any>(`${environment.apiUrl}/OrdemVenda/importar-api`, {}).subscribe({
      next: (res) => {
        this.resultado = res;
        this.showResultado = true;
        this.importando = false;
        this.load();
        if (res.importadas > 0) this.toast.success(`${res.importadas} OV(s) importada(s) via API`);
        else this.toast.info('Nenhuma OV nova importada via API');
      },
      error: (err) => {
        this.toast.error(err.error || 'Falha ao importar via API');
        this.importando = false;
      }
    });
  }
}
