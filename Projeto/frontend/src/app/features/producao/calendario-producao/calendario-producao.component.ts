import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface CalendarioProducao {
  id: number;
  data: string;
  tipo: string;
  descricao: string;
  idEquipamento: number | null;
  equipamentoDescricao: string | null;
  horaInicio: string | null;
  horaFim: string | null;
  criadoPorNome: string | null;
  criadoEm: string;
}

@Component({
  selector: 'app-calendario-producao',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Calendário de Produção</h1>
        <p>Feriados, manutenções e paradas programadas</p>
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
          <input type="text" class="inp inp-search" placeholder="Tipo ou descrição…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>Data</th>
              <th>Tipo</th>
              <th>Descrição</th>
              <th>Equipamento</th>
              <th>Hora Início</th>
              <th>Hora Fim</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td><strong>{{ item.data }}</strong></td>
                <td>{{ item.tipo }}</td>
                <td>{{ item.descricao }}</td>
                <td>{{ item.equipamentoDescricao || '-' }}</td>
                <td>{{ item.horaInicio || '-' }}</td>
                <td>{{ item.horaFim || '-' }}</td>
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
            <h2>{{ editing ? 'Editar' : 'Novo' }} Calendário</h2>
            <div class="modal-header-back" (click)="dialogVisible = false">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <form [formGroup]="form" class="form-grid form-grid-2">
              <div class="field">
                <label class="field-required">Data</label>
                <input type="date" class="inp" formControlName="data">
                @if (form.get('data')?.invalid && form.get('data')?.touched) {
                  <span class="field-error" style="display:block">Data é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Tipo</label>
                <select class="inp" formControlName="tipo">
                  <option value="">Selecione…</option>
                  @for (t of tipos; track t) {
                    <option [value]="t">{{ t }}</option>
                  }
                </select>
                @if (form.get('tipo')?.invalid && form.get('tipo')?.touched) {
                  <span class="field-error" style="display:block">Tipo é obrigatório</span>
                }
              </div>
              <div class="field form-col-full">
                <label class="field-required">Descrição</label>
                <input type="text" class="inp" formControlName="descricao">
                @if (form.get('descricao')?.invalid && form.get('descricao')?.touched) {
                  <span class="field-error" style="display:block">Descrição é obrigatória</span>
                }
              </div>
              <div class="field">
                <label>Equipamento</label>
                <select class="inp" formControlName="idEquipamento">
                  <option [ngValue]="null">Toda a planta</option>
                  @for (eq of equipamentos(); track eq.id) {
                    <option [ngValue]="eq.id">{{ eq.descricao }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label>Hora Início</label>
                <input type="time" class="inp" formControlName="horaInicio">
              </div>
              <div class="field">
                <label>Hora Fim</label>
                <input type="time" class="inp" formControlName="horaFim">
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
export class CalendarioProducaoComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<CalendarioProducao[]>([]);
  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      i.tipo.toLowerCase().includes(q) ||
      i.descricao.toLowerCase().includes(q) ||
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

  equipamentos = signal<any[]>([]);
  tipos = ['FERIADO', 'MANUTENCAO', 'PARADA_PROGRAMADA', 'EXTRA'];

  form: FormGroup = this.fb.group({
    data: [null, Validators.required],
    tipo: ['', Validators.required],
    descricao: ['', Validators.required],
    idEquipamento: [null],
    horaInicio: [null],
    horaFim: [null]
  });

  ngOnInit() {
    this.load();
    this.api.getAll<any>('Equipamento').subscribe(data => this.equipamentos.set(data));
  }

  load() { this.api.getAll<CalendarioProducao>('CalendarioProducao').subscribe(data => this.items.set(data)); }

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

  edit(item: CalendarioProducao) {
    this.form.patchValue(item);
    this.editId = item.id;
    this.editing = true;
    this.dialogVisible = true;
  }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (data.horaInicio === '') data.horaInicio = null;
    if (data.horaFim === '') data.horaFim = null;
    if (this.editing) {
      this.api.update<CalendarioProducao>('CalendarioProducao', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<CalendarioProducao>('CalendarioProducao', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: CalendarioProducao) {
    this.confirm.confirm({
      message: `Deseja excluir "${item.descricao}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('CalendarioProducao', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
