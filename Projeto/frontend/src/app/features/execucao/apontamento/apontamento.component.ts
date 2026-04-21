import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface Apontamento {
  id: number;
  idOpOperacao: number;
  idOperador: number | null;
  operadorNome: string | null;
  idEquipamento: number | null;
  equipamentoDescricao: string | null;
  idTurno: number | null;
  turnoDescricao: string | null;
  dataApontamento: string;
  horaInicio: string;
  horaFim: string | null;
  qtdeProduzida: number;
  qtdeRefugo: number;
  qtdeRetrabalho: number;
  idTipoDefeito: number | null;
  tipoDefeitoDescricao: string | null;
  resultadoQualidade: string;
  observacoes: string;
  criadoPor: string;
  criadoEm: string;
}

@Component({
  selector: 'app-apontamento',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Apontamentos</h1>
        <p>Registro de apontamentos de produção</p>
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
          <input type="text" class="inp inp-search" placeholder="Operador ou equipamento…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th style="text-align:center">Op.Oper.</th>
              <th>Operador</th>
              <th>Equip.</th>
              <th>Turno</th>
              <th>Data</th>
              <th style="text-align:right">Produzida</th>
              <th style="text-align:right">Refugo</th>
              <th style="text-align:right">Retrabalho</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td style="text-align:center">{{ item.idOpOperacao }}</td>
                <td>{{ item.operadorNome || '-' }}</td>
                <td>{{ item.equipamentoDescricao || '-' }}</td>
                <td>{{ item.turnoDescricao || '-' }}</td>
                <td>{{ item.dataApontamento }}</td>
                <td style="text-align:right">{{ item.qtdeProduzida }}</td>
                <td style="text-align:right">{{ item.qtdeRefugo }}</td>
                <td style="text-align:right">{{ item.qtdeRetrabalho }}</td>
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
            <h2>{{ editing ? 'Editar' : 'Novo' }} Apontamento</h2>
            <div class="modal-header-back" (click)="dialogVisible = false">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <form [formGroup]="form" class="form-grid form-grid-2">
              <div class="field">
                <label class="field-required">Op. Operação (ID)</label>
                <input type="number" class="inp" formControlName="idOpOperacao">
                @if (form.get('idOpOperacao')?.invalid && form.get('idOpOperacao')?.touched) {
                  <span class="field-error" style="display:block">Operação da OP é obrigatória</span>
                }
              </div>
              <div class="field">
                <label>Operador</label>
                <select class="inp" formControlName="idOperador">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of operadores(); track item.id) {
                    <option [ngValue]="item.id">{{ item.nome }}</option>
                  }
                </select>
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
                <label>Turno</label>
                <select class="inp" formControlName="idTurno">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of turnos(); track item.id) {
                    <option [ngValue]="item.id">{{ item.descricao }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-required">Data Apontamento</label>
                <input type="date" class="inp" formControlName="dataApontamento">
                @if (form.get('dataApontamento')?.invalid && form.get('dataApontamento')?.touched) {
                  <span class="field-error" style="display:block">Data é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Hora Início</label>
                <input type="datetime-local" class="inp" formControlName="horaInicio">
                @if (form.get('horaInicio')?.invalid && form.get('horaInicio')?.touched) {
                  <span class="field-error" style="display:block">Hora início é obrigatória</span>
                }
              </div>
              <div class="field">
                <label>Hora Fim</label>
                <input type="datetime-local" class="inp" formControlName="horaFim">
              </div>
              <div class="field">
                <label class="field-required">Qtde Produzida</label>
                <input type="number" class="inp" formControlName="qtdeProduzida">
                @if (form.get('qtdeProduzida')?.invalid && form.get('qtdeProduzida')?.touched) {
                  <span class="field-error" style="display:block">Quantidade produzida é obrigatória</span>
                }
              </div>
              <div class="field">
                <label>Qtde Refugo</label>
                <input type="number" class="inp" formControlName="qtdeRefugo">
              </div>
              <div class="field">
                <label>Qtde Retrabalho</label>
                <input type="number" class="inp" formControlName="qtdeRetrabalho">
              </div>
              <div class="field">
                <label>Tipo de Defeito</label>
                <select class="inp" formControlName="idTipoDefeito">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of tiposDefeito(); track item.id) {
                    <option [ngValue]="item.id">{{ item.descricao }}</option>
                  }
                </select>
              </div>
              <div class="field form-col-full">
                <label>Resultado Qualidade</label>
                <textarea class="inp" formControlName="resultadoQualidade" rows="2"></textarea>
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
export class ApontamentoComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<Apontamento[]>([]);
  operadores = signal<any[]>([]);
  equipamentos = signal<any[]>([]);
  turnos = signal<any[]>([]);
  tiposDefeito = signal<any[]>([]);

  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      (i.operadorNome ?? '').toLowerCase().includes(q) ||
      (i.equipamentoDescricao ?? '').toLowerCase().includes(q)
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
    idOpOperacao: [null, Validators.required],
    idOperador: [null],
    idEquipamento: [null],
    idTurno: [null],
    dataApontamento: [null, Validators.required],
    horaInicio: [null, Validators.required],
    horaFim: [null],
    qtdeProduzida: [null, Validators.required],
    qtdeRefugo: [0],
    qtdeRetrabalho: [0],
    idTipoDefeito: [null],
    resultadoQualidade: [''],
    observacoes: ['']
  });

  ngOnInit() {
    this.load();
    this.api.getAll<any>('Operador').subscribe(data => this.operadores.set(data));
    this.api.getAll<any>('Equipamento').subscribe(data => this.equipamentos.set(data));
    this.api.getAll<any>('Turno').subscribe(data => this.turnos.set(data));
    this.api.getAll<any>('TipoDefeito').subscribe(data => this.tiposDefeito.set(data));
  }

  load() { this.api.getAll<Apontamento>('Apontamento').subscribe(data => this.items.set(data)); }

  filterTable(event: Event) {
    this.filterText.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  goToPage(p: number) { this.currentPage.set(p); }
  firstPage() { this.currentPage.set(1); }
  lastPage() { this.currentPage.set(this.totalPages()); }
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }

  openNew() { this.form.reset({ qtdeRefugo: 0, qtdeRetrabalho: 0 }); this.editing = false; this.dialogVisible = true; }

  edit(item: Apontamento) {
    this.form.patchValue(item);
    this.editId = item.id;
    this.editing = true;
    this.dialogVisible = true;
  }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (data.dataApontamento === '') data.dataApontamento = null;
    if (data.horaInicio === '') data.horaInicio = null;
    if (data.horaFim === '') data.horaFim = null;
    if (this.editing) {
      this.api.update<Apontamento>('Apontamento', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<Apontamento>('Apontamento', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: Apontamento) {
    this.confirm.confirm({
      message: `Deseja excluir o apontamento #${item.id}?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('Apontamento', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
