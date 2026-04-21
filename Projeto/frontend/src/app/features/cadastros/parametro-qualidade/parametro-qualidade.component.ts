import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface ParametroQualidade {
  id: number;
  idOperacao: number;
  descricao: string;
  tipoValor: string;
  valorMinimo: number;
  valorMaximo: number;
  valorNominal: number;
  unidade: string;
  opcoesLista: string;
  obrigatorio: boolean;
  ativo: boolean;
}

@Component({
  selector: 'app-parametro-qualidade',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Parâmetros de Qualidade</h1>
        <p>Cadastro de parâmetros de qualidade por operação</p>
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
          <input type="text" class="inp inp-search" placeholder="Descrição…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th style="text-align:center">Operação (id)</th>
              <th>Descrição</th>
              <th>Tipo</th>
              <th style="text-align:right">Mín</th>
              <th style="text-align:right">Máx</th>
              <th style="text-align:right">Nominal</th>
              <th>Unidade</th>
              <th style="text-align:center">Obrig.</th>
              <th style="text-align:center">Status</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td style="text-align:center">{{ item.idOperacao }}</td>
                <td>{{ item.descricao }}</td>
                <td>{{ item.tipoValor }}</td>
                <td style="text-align:right">{{ item.valorMinimo }}</td>
                <td style="text-align:right">{{ item.valorMaximo }}</td>
                <td style="text-align:right">{{ item.valorNominal }}</td>
                <td>{{ item.unidade }}</td>
                <td style="text-align:center">{{ item.obrigatorio ? 'Sim' : 'Não' }}</td>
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
        <div class="modal" (click)="$event.stopPropagation()" style="max-width:600px">
          <div class="modal-header">
            <h2>{{ editing ? 'Editar' : 'Novo' }} Parâmetro de Qualidade</h2>
            <div class="modal-header-back" (click)="dialogVisible = false">‹ Voltar</div>
          </div>
          <div class="modal-body">
            <form [formGroup]="form" class="form-grid form-grid-2">
              <div class="field">
                <label class="field-required">Operação (ID)</label>
                <input type="number" class="inp" formControlName="idOperacao">
                @if (form.get('idOperacao')?.invalid && form.get('idOperacao')?.touched) {
                  <span class="field-error" style="display:block">Operação é obrigatória</span>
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
                <label class="field-required">Tipo Valor</label>
                <select class="inp" formControlName="tipoValor">
                  <option value="">Selecione...</option>
                  @for (t of tiposValor; track t) {
                    <option [value]="t">{{ t }}</option>
                  }
                </select>
                @if (form.get('tipoValor')?.invalid && form.get('tipoValor')?.touched) {
                  <span class="field-error" style="display:block">Tipo valor é obrigatório</span>
                }
              </div>
              <div class="field">
                <label>Valor Mínimo</label>
                <input type="number" class="inp" formControlName="valorMinimo">
              </div>
              <div class="field">
                <label>Valor Máximo</label>
                <input type="number" class="inp" formControlName="valorMaximo">
              </div>
              <div class="field">
                <label>Valor Nominal</label>
                <input type="number" class="inp" formControlName="valorNominal">
              </div>
              <div class="field">
                <label>Unidade</label>
                <input type="text" class="inp" formControlName="unidade" placeholder="ex: °C, bar, mm">
              </div>
              <div class="field form-col-full">
                <label>Opções Lista (JSON)</label>
                <textarea class="inp" formControlName="opcoesLista" rows="3" placeholder='ex: ["OK","NOK","REPARO"]'></textarea>
              </div>
              <div class="field" style="justify-content:flex-end;padding-bottom:2px">
                <label>&nbsp;</label>
                <label style="display:flex;align-items:center;gap:8px;height:var(--h-input);cursor:pointer;text-transform:none;letter-spacing:0;font-size:12px;font-weight:normal;color:var(--c-text-2)">
                  <input type="checkbox" formControlName="obrigatorio" style="accent-color:var(--c-amber);width:14px;height:14px">
                  Obrigatório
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
  styles: [`:host { display: block; }`]
})
export class ParametroQualidadeComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<ParametroQualidade[]>([]);

  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i => (i.descricao || '').toLowerCase().includes(q));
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

  tiposValor = ['NUMERICO', 'TEXTO', 'BOOLEANO', 'LISTA'];

  form: FormGroup = this.fb.group({
    idOperacao: [null, Validators.required],
    descricao: ['', Validators.required],
    tipoValor: ['', Validators.required],
    valorMinimo: [null],
    valorMaximo: [null],
    valorNominal: [null],
    unidade: [''],
    opcoesLista: [''],
    obrigatorio: [true],
    ativo: [true]
  });

  ngOnInit() { this.load(); }

  load() { this.api.getAll<ParametroQualidade>('ParametroQualidade').subscribe(data => this.items.set(data)); }

  filterTable(event: Event) {
    this.filterText.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  goToPage(p: number) { this.currentPage.set(p); }
  firstPage() { this.currentPage.set(1); }
  lastPage() { this.currentPage.set(this.totalPages()); }
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }

  openNew() { this.form.reset({ obrigatorio: true, ativo: true }); this.editing = false; this.dialogVisible = true; }

  edit(item: ParametroQualidade) { this.form.patchValue(item); this.editId = item.id; this.editing = true; this.dialogVisible = true; }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (this.editing) {
      this.api.update<ParametroQualidade>('ParametroQualidade', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<ParametroQualidade>('ParametroQualidade', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: ParametroQualidade) {
    this.confirm.confirm({
      message: `Deseja excluir "${item.descricao}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('ParametroQualidade', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
