import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface OrdemProducao {
  id: number;
  numero: string;
  idOrdemVenda: number | null;
  ordemVendaNumero: string | null;
  idProduto: number;
  produtoDescricao: string;
  idRoteiro: number;
  roteiroDescricao: string;
  idListaMat: number | null;
  quantidade: number;
  dataPrevista: string;
  dataInicio: string | null;
  dataFim: string | null;
  status: string;
  prioridade: number;
  isCampaign: boolean;
  campaignId: number | null;
  observacoes: string;
  criadoPor: string;
  criadoEm: string;
}

@Component({
  selector: 'app-ordem-producao',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Ordens de Produção</h1>
        <p>Gestão de ordens de produção</p>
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
          <input type="text" class="inp inp-search" placeholder="Número, produto ou status…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Número</th>
              <th>OV</th>
              <th>Produto</th>
              <th>Roteiro</th>
              <th style="text-align:right">Quantidade</th>
              <th>Prev.</th>
              <th>Status</th>
              <th style="text-align:center">Prior.</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td><strong>{{ item.numero }}</strong></td>
                <td>{{ item.ordemVendaNumero || '-' }}</td>
                <td>{{ item.produtoDescricao }}</td>
                <td>{{ item.roteiroDescricao }}</td>
                <td style="text-align:right">{{ item.quantidade }}</td>
                <td>{{ item.dataPrevista }}</td>
                <td>{{ item.status }}</td>
                <td style="text-align:center">{{ item.prioridade }}</td>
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
            <h2>{{ editing ? 'Editar' : 'Nova' }} Ordem de Produção</h2>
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
                <label>Ordem de Venda</label>
                <select class="inp" formControlName="idOrdemVenda">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of ordensVenda(); track item.id) {
                    <option [ngValue]="item.id">{{ item.numero }}</option>
                  }
                </select>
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
                <label class="field-required">Roteiro</label>
                <select class="inp" formControlName="idRoteiro">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of roteiros(); track item.id) {
                    <option [ngValue]="item.id">{{ item.descricao }}</option>
                  }
                </select>
                @if (form.get('idRoteiro')?.invalid && form.get('idRoteiro')?.touched) {
                  <span class="field-error" style="display:block">Roteiro é obrigatório</span>
                }
              </div>
              <div class="field">
                <label>Lista de Materiais</label>
                <select class="inp" formControlName="idListaMat">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of listasMat(); track item.id) {
                    <option [ngValue]="item.id">{{ item.id }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-required">Quantidade</label>
                <input type="number" class="inp" formControlName="quantidade">
                @if (form.get('quantidade')?.invalid && form.get('quantidade')?.touched) {
                  <span class="field-error" style="display:block">Quantidade é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Data Prevista</label>
                <input type="date" class="inp" formControlName="dataPrevista">
                @if (form.get('dataPrevista')?.invalid && form.get('dataPrevista')?.touched) {
                  <span class="field-error" style="display:block">Data prevista é obrigatória</span>
                }
              </div>
              <div class="field">
                <label>Data Início</label>
                <input type="datetime-local" class="inp" formControlName="dataInicio">
              </div>
              <div class="field">
                <label>Data Fim</label>
                <input type="datetime-local" class="inp" formControlName="dataFim">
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
              <div class="field">
                <label>Prioridade</label>
                <input type="number" class="inp" formControlName="prioridade" min="1" max="10">
              </div>
              <div class="field">
                <label>Campaign ID</label>
                <input type="number" class="inp" formControlName="campaignId">
              </div>
              <div class="field" style="justify-content:flex-end;padding-bottom:2px">
                <label>&nbsp;</label>
                <label style="display:flex;align-items:center;gap:8px;height:var(--h-input);cursor:pointer;text-transform:none;letter-spacing:0;font-size:12px;font-weight:normal;color:var(--c-text-2)">
                  <input type="checkbox" formControlName="isCampaign" style="accent-color:var(--c-amber);width:14px;height:14px">
                  Campaign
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
export class OrdemProducaoComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<OrdemProducao[]>([]);
  ordensVenda = signal<any[]>([]);
  produtos = signal<any[]>([]);
  roteiros = signal<any[]>([]);
  listasMat = signal<any[]>([]);

  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      i.numero.toLowerCase().includes(q) ||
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

  statuses = ['PLANEJADA', 'LIBERADA', 'EM_EXECUCAO', 'CONCLUIDA', 'CANCELADA'];

  form: FormGroup = this.fb.group({
    numero: ['', Validators.required],
    idOrdemVenda: [null],
    idProduto: [null, Validators.required],
    idRoteiro: [null, Validators.required],
    idListaMat: [null],
    quantidade: [null, Validators.required],
    dataPrevista: [null, Validators.required],
    dataInicio: [null],
    dataFim: [null],
    status: ['', Validators.required],
    prioridade: [5],
    isCampaign: [false],
    campaignId: [null],
    observacoes: ['']
  });

  ngOnInit() {
    this.load();
    this.api.getAll<any>('OrdemVenda').subscribe(data => this.ordensVenda.set(data));
    this.api.getAll<any>('Produto').subscribe(data => this.produtos.set(data));
    this.api.getAll<any>('RoteiroProducao').subscribe(data => this.roteiros.set(data));
    this.api.getAll<any>('ListaMateriais').subscribe(data => this.listasMat.set(data));
  }

  load() { this.api.getAll<OrdemProducao>('OrdemProducao').subscribe(data => this.items.set(data)); }

  filterTable(event: Event) {
    this.filterText.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  goToPage(p: number) { this.currentPage.set(p); }
  firstPage() { this.currentPage.set(1); }
  lastPage() { this.currentPage.set(this.totalPages()); }
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }

  openNew() { this.form.reset({ isCampaign: false, prioridade: 5 }); this.editing = false; this.dialogVisible = true; }

  edit(item: OrdemProducao) {
    this.form.patchValue(item);
    this.editId = item.id;
    this.editing = true;
    this.dialogVisible = true;
  }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (data.dataPrevista === '') data.dataPrevista = null;
    if (data.dataInicio === '') data.dataInicio = null;
    if (data.dataFim === '') data.dataFim = null;
    if (this.editing) {
      this.api.update<OrdemProducao>('OrdemProducao', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<OrdemProducao>('OrdemProducao', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: OrdemProducao) {
    this.confirm.confirm({
      message: `Deseja excluir a OP "${item.numero}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('OrdemProducao', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
