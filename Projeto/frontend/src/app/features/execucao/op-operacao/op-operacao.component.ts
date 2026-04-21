import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface OpOperacao {
  id: number;
  idOp: number;
  opNumero: string;
  idOperacaoRot: number;
  operacaoRotDescricao: string;
  sequencia: number;
  descricao: string;
  idEquipamento: number | null;
  equipamentoDescricao: string | null;
  tempoSetupMin: number;
  tempoCicloMin: number;
  status: string;
  dataInicio: string | null;
  dataFim: string | null;
}

@Component({
  selector: 'app-op-operacao',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Operações da OP</h1>
        <p>Gestão de operações vinculadas às ordens de produção</p>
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
          <input type="text" class="inp inp-search" placeholder="Descrição, OP ou status…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>OP</th>
              <th style="text-align:center">Seq.</th>
              <th>Descrição</th>
              <th>Equipamento</th>
              <th style="text-align:right">Setup(min)</th>
              <th style="text-align:right">Ciclo(min)</th>
              <th>Status</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td><strong>{{ item.opNumero }}</strong></td>
                <td style="text-align:center">{{ item.sequencia }}</td>
                <td>{{ item.descricao }}</td>
                <td>{{ item.equipamentoDescricao || '-' }}</td>
                <td style="text-align:right">{{ item.tempoSetupMin }}</td>
                <td style="text-align:right">{{ item.tempoCicloMin }}</td>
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
        <div class="modal" (click)="$event.stopPropagation()" style="max-width:600px">
          <div class="modal-header">
            <h2>{{ editing ? 'Editar' : 'Nova' }} Operação da OP</h2>
            <div class="modal-header-back" (click)="dialogVisible = false">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <form [formGroup]="form" class="form-grid form-grid-2">
              <div class="field">
                <label class="field-required">Ordem de Produção</label>
                <select class="inp" formControlName="idOp">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of ops(); track item.id) {
                    <option [ngValue]="item.id">{{ item.numero }}</option>
                  }
                </select>
                @if (form.get('idOp')?.invalid && form.get('idOp')?.touched) {
                  <span class="field-error" style="display:block">OP é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Operação do Roteiro</label>
                <select class="inp" formControlName="idOperacaoRot">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of operacoesRoteiro(); track item.id) {
                    <option [ngValue]="item.id">{{ item.descricao }}</option>
                  }
                </select>
                @if (form.get('idOperacaoRot')?.invalid && form.get('idOperacaoRot')?.touched) {
                  <span class="field-error" style="display:block">Operação do roteiro é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Sequência</label>
                <input type="number" class="inp" formControlName="sequencia">
                @if (form.get('sequencia')?.invalid && form.get('sequencia')?.touched) {
                  <span class="field-error" style="display:block">Sequência é obrigatória</span>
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
                <label>Equipamento</label>
                <select class="inp" formControlName="idEquipamento">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of equipamentos(); track item.id) {
                    <option [ngValue]="item.id">{{ item.descricao }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label>Tempo Setup (min)</label>
                <input type="number" class="inp" formControlName="tempoSetupMin">
              </div>
              <div class="field">
                <label>Tempo Ciclo (min)</label>
                <input type="number" class="inp" formControlName="tempoCicloMin">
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
                <label>Data Início</label>
                <input type="datetime-local" class="inp" formControlName="dataInicio">
              </div>
              <div class="field">
                <label>Data Fim</label>
                <input type="datetime-local" class="inp" formControlName="dataFim">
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
export class OpOperacaoComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<OpOperacao[]>([]);
  ops = signal<any[]>([]);
  operacoesRoteiro = signal<any[]>([]);
  equipamentos = signal<any[]>([]);

  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      (i.descricao || '').toLowerCase().includes(q) ||
      (i.opNumero || '').toLowerCase().includes(q) ||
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

  statuses = ['PENDENTE', 'EM_ANDAMENTO', 'CONCLUIDA', 'CANCELADA'];

  form: FormGroup = this.fb.group({
    idOp: [null, Validators.required],
    idOperacaoRot: [null, Validators.required],
    sequencia: [null, Validators.required],
    descricao: ['', Validators.required],
    idEquipamento: [null],
    tempoSetupMin: [null],
    tempoCicloMin: [null],
    status: ['', Validators.required],
    dataInicio: [null],
    dataFim: [null]
  });

  ngOnInit() {
    this.load();
    this.api.getAll<any>('OrdemProducao').subscribe(data => this.ops.set(data));
    this.api.getAll<any>('OperacaoRoteiro').subscribe(data => this.operacoesRoteiro.set(data));
    this.api.getAll<any>('Equipamento').subscribe(data => this.equipamentos.set(data));
  }

  load() { this.api.getAll<OpOperacao>('OpOperacao').subscribe(data => this.items.set(data)); }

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

  edit(item: OpOperacao) {
    this.form.patchValue(item);
    this.editId = item.id;
    this.editing = true;
    this.dialogVisible = true;
  }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (data.dataInicio === '') data.dataInicio = null;
    if (data.dataFim === '') data.dataFim = null;
    if (this.editing) {
      this.api.update<OpOperacao>('OpOperacao', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<OpOperacao>('OpOperacao', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: OpOperacao) {
    this.confirm.confirm({
      message: `Deseja excluir a operação "${item.descricao}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('OpOperacao', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
