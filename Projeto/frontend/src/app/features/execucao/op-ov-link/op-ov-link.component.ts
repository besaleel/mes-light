import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';

interface OpOrdemVendaLink {
  id: number;
  idOp: number;
  opNumero: string;
  idOv: number;
  ovNumero: string;
  quantidadeAlocadaKg: number;
}

@Component({
  selector: 'app-op-ov-link',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Vínculo OP × OV</h1>
        <p>Alocação de ordens de produção às ordens de venda</p>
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
          <input type="text" class="inp inp-search" placeholder="Número OP ou OV…" (input)="filterTable($event)">
        </div>
      </div>

      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              <th>OP (Número)</th>
              <th>OV (Número)</th>
              <th style="text-align:right">Qtde Alocada (kg)</th>
              <th style="text-align:center;width:90px">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (item of paginatedItems(); track item.id) {
              <tr>
                <td><strong>{{ item.opNumero }}</strong></td>
                <td>{{ item.ovNumero }}</td>
                <td style="text-align:right">{{ item.quantidadeAlocadaKg }}</td>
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
        <div class="modal" (click)="$event.stopPropagation()" style="max-width:450px">
          <div class="modal-header">
            <h2>{{ editing ? 'Editar' : 'Novo' }} Vínculo OP × OV</h2>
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
                <label class="field-required">Ordem de Venda</label>
                <select class="inp" formControlName="idOv">
                  <option [ngValue]="null">Selecione...</option>
                  @for (item of ovs(); track item.id) {
                    <option [ngValue]="item.id">{{ item.numero }}</option>
                  }
                </select>
                @if (form.get('idOv')?.invalid && form.get('idOv')?.touched) {
                  <span class="field-error" style="display:block">OV é obrigatória</span>
                }
              </div>
              <div class="field">
                <label class="field-required">Qtde Alocada (kg)</label>
                <input type="number" class="inp" formControlName="quantidadeAlocadaKg">
                @if (form.get('quantidadeAlocadaKg')?.invalid && form.get('quantidadeAlocadaKg')?.touched) {
                  <span class="field-error" style="display:block">Quantidade é obrigatória</span>
                }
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
export class OpOrdemVendaLinkComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);

  items = signal<OpOrdemVendaLink[]>([]);
  ops = signal<any[]>([]);
  ovs = signal<any[]>([]);

  filterText = signal('');
  filteredItems = computed(() => {
    const q = this.filterText().toLowerCase();
    if (!q) return this.items();
    return this.items().filter(i =>
      (i.opNumero || '').toLowerCase().includes(q) ||
      (i.ovNumero || '').toLowerCase().includes(q)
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
    idOp: [null, Validators.required],
    idOv: [null, Validators.required],
    quantidadeAlocadaKg: [null, Validators.required]
  });

  ngOnInit() {
    this.load();
    this.api.getAll<any>('OrdemProducao').subscribe(data => this.ops.set(data));
    this.api.getAll<any>('OrdemVenda').subscribe(data => this.ovs.set(data));
  }

  load() { this.api.getAll<OpOrdemVendaLink>('OpOrdemVendaLink').subscribe(data => this.items.set(data)); }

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

  edit(item: OpOrdemVendaLink) {
    this.form.patchValue(item);
    this.editId = item.id;
    this.editing = true;
    this.dialogVisible = true;
  }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value;
    if (this.editing) {
      this.api.update<OpOrdemVendaLink>('OpOrdemVendaLink', this.editId, data).subscribe({
        next: () => { this.toast.success('Registro atualizado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao atualizar')
      });
    } else {
      this.api.create<OpOrdemVendaLink>('OpOrdemVendaLink', data).subscribe({
        next: () => { this.toast.success('Registro criado'); this.dialogVisible = false; this.load(); },
        error: () => this.toast.error('Falha ao criar')
      });
    }
  }

  confirmDelete(item: OpOrdemVendaLink) {
    this.confirm.confirm({
      message: `Deseja excluir o vínculo OP "${item.opNumero}" × OV "${item.ovNumero}"?`,
      header: 'Confirmar Exclusão',
      accept: () => {
        this.api.delete('OpOrdemVendaLink', item.id).subscribe({
          next: () => { this.toast.success('Registro excluído'); this.load(); },
          error: () => this.toast.error('Falha ao excluir')
        });
      }
    });
  }
}
