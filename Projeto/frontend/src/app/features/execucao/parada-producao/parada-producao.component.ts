import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface ParadaProducao {
  id: number;
  idOpOperacao: number;
  idEquipamento: number | null;
  equipamentoDescricao: string | null;
  idMotivoParada: number;
  motivoParadaDescricao: string;
  horaInicio: string;
  horaFim: string | null;
  duracaoMin: number;
  observacoes: string;
  criadoPor: string;
  criadoEm: string;
}

@Component({
  selector: 'app-parada-producao',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Paradas de Produção</h1>
        <p>Registro de paradas e interrupções</p>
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
          <input type="text" class="inp inp-search" placeholder="Equipamento ou motivo…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th style="text-align:center">Op.Oper.</th>
              <th>Equipamento</th>
              <th>Motivo</th>
              <th>Início</th>
              <th>Fim</th>
              <th style="text-align:right">Duração(min)</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td style="text-align:center">{{ item.idOpOperacao }}</td>
                <td>{{ item.equipamentoDescricao || '-' }}</td>
                <td>{{ item.motivoParadaDescricao }}</td>
                <td>{{ item.horaInicio }}</td>
                <td>{{ item.horaFim || '-' }}</td>
                <td style="text-align:right">{{ item.duracaoMin }}</td>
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
            <h2>{{ editing ? 'Editar' : 'Nova' }} Parada de Produção</h2>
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
                <label>Equipamento</label>
                <select class="inp" formControlName="idEquipamento">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of equipamentos(); track item.id) {
                    <option [ngValue]="item.id">{{ item.descricao }}</option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-required">Motivo de Parada</label>
                <select class="inp" formControlName="idMotivoParada">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of motivosParada(); track item.id) {
                    <option [ngValue]="item.id">{{ item.descricao }}</option>
                  }
                </select>
                @if (form.get('idMotivoParada')?.invalid && form.get('idMotivoParada')?.touched) {
                  <span class="field-error" style="display:block">Motivo é obrigatório</span>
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
                <label>Duração (min)</label>
                <input type="number" class="inp" formControlName="duracaoMin">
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
export class ParadaProducaoComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<ParadaProducao[]>([]);
  equipamentos = signal<any[]>([]);
  motivosParada = signal<any[]>([]);

  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      (i.equipamentoDescricao ?? '').toLowerCase().includes(q) ||
      (i.motivoParadaDescricao || '').toLowerCase().includes(q)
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
    idEquipamento: [null],
    idMotivoParada: [null, Validators.required],
    horaInicio: [null, Validators.required],
    horaFim: [null],
    duracaoMin: [null],
    observacoes: ['']
  });

  ngOnInit() {
    this.load();
    this.api.getAll<any>('Equipamento').subscribe(data => this.equipamentos.set(data));
    this.api.getAll<any>('MotivoParada').subscribe(data => this.motivosParada.set(data));
  }

  load() { this.api.getAll<ParadaProducao>('ParadaProducao').subscribe(data => this.items.set(data)); }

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

  edit(item: ParadaProducao) {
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
      this.api.update<ParadaProducao>('ParadaProducao', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<ParadaProducao>('ParadaProducao', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: ParadaProducao) {
    this.confirm.confirm({
      message: `Deseja excluir a parada #${item.id}?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('ParadaProducao', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
