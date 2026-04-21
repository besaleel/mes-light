import {
  Component,
  inject,
  OnInit,
  OnDestroy,
  signal,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

interface SequenciadorFilaItem {
  ordemProducaoId: number;
  codigo: string;
  produtoNome: string;
  quantidade: number;
  familiaLiga: string;
  familiaLigaCor: string;
  status: string;
  emExecucao: boolean;
  setupMinutos: number;
  transicaoProibida: boolean;
}

interface SequenciadorEquipDto {
  equipamentoId: number;
  equipamentoNome: string;
  statusEquipamento: string;
  fila: SequenciadorFilaItem[];
}

@Component({
  selector: 'app-sequenciador',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="seq-header">
      <h1>Sequenciador de Produção</h1>
      <div class="setup-total">
        Setup total estimado: <strong>{{ setupTotal() }} min</strong>
      </div>
    </div>

    <div class="kanban-container">
      @for (equip of equipamentos(); track equip.equipamentoId) {
        <div class="kanban-column">
          <!-- Column header -->
          <div class="column-header">
            <span class="equip-name">{{ equip.equipamentoNome }}</span>
            <span
              class="status-dot"
              [class.livre]="equip.statusEquipamento === 'LIVRE'"
              [class.em-producao]="equip.statusEquipamento === 'EM_PRODUCAO'">
            </span>
          </div>

          <!-- Cards -->
          <div class="column-body">
            @for (item of equip.fila; track item.ordemProducaoId; let i = $index) {
              <!-- Transition indicator (between cards) -->
              @if (i > 0) {
                <div
                  class="transition-indicator"
                  [class.proibida]="item.transicaoProibida">
                  @if (item.transicaoProibida) {
                    <span>↓ ✗ PROIBIDO</span>
                  } @else {
                    <span>↓ setup: {{ item.setupMinutos }}min</span>
                  }
                </div>
              }

              <div
                class="kanban-card"
                [class.proibida-border]="item.transicaoProibida"
                [style.border-left-color]="item.familiaLigaCor || '#81655A'">
                <div class="card-top">
                  <span class="card-op">{{ item.codigo }}</span>
                  <span
                    class="card-status-dot"
                    [class.executing]="item.emExecucao"
                    [class.pending]="!item.emExecucao">
                  </span>
                </div>
                <div class="card-produto">{{ item.produtoNome }}</div>
                <div class="card-qty">Qtde: {{ item.quantidade }}</div>
                <div class="card-familia">
                  <span
                    class="familia-badge"
                    [style.background]="item.familiaLigaCor || '#81655A'">
                    {{ item.familiaLiga }}
                  </span>
                </div>
              </div>
            }

            @if (equip.fila.length === 0) {
              <div class="empty-column">Nenhuma OP na fila</div>
            }
          </div>
        </div>
      }

      @if (equipamentos().length === 0) {
        <div class="empty-state">Carregando equipamentos...</div>
      }
    </div>
  `,
  styles: [`
    :host {
      display: block;
      font-family: Verdana, Geneva, sans-serif;
      background: #faf9f8;
      min-height: 100vh;
      color: #1A1210;
    }

    .seq-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 20px 24px;
      background: #fff;
      border-bottom: 2px solid #e8e0db;
      box-shadow: 0 1px 4px rgba(0,0,0,.06);
    }
    .seq-header h1 {
      margin: 0;
      font-size: 22px;
      color: #81655A;
    }
    .setup-total {
      font-size: 14px;
      color: #81655A;
      background: #f3ede8;
      padding: 8px 18px;
      border-radius: 8px;
    }
    .setup-total strong { color: #F1A029; font-size: 16px; }

    /* Kanban */
    .kanban-container {
      display: flex;
      gap: 16px;
      padding: 20px 24px;
      overflow-x: auto;
      align-items: flex-start;
    }

    .kanban-column {
      width: 280px;
      min-width: 280px;
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,.06);
      overflow: hidden;
    }

    .column-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 16px;
      background: #f3ede8;
      border-bottom: 1px solid #e8e0db;
    }
    .equip-name {
      font-size: 13px;
      font-weight: 700;
      color: #81655A;
    }
    .status-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #94a3b8;
    }
    .status-dot.livre { background: #3DAA72; }
    .status-dot.em-producao { background: #F1A029; }

    .column-body {
      padding: 12px;
      display: flex;
      flex-direction: column;
    }

    /* Cards */
    .kanban-card {
      background: #fff;
      border: 1px solid #e8e0db;
      border-left: 4px solid #81655A;
      border-radius: 8px;
      padding: 12px;
      box-shadow: 0 1px 4px rgba(0,0,0,.04);
      transition: box-shadow .2s, transform .15s;
    }
    .kanban-card:hover {
      box-shadow: 0 3px 12px rgba(0,0,0,.1);
      transform: translateY(-1px);
    }
    .kanban-card.proibida-border {
      border-color: #ef4444;
      border-left-color: #ef4444;
    }

    .card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }
    .card-op { font-weight: 700; font-size: 13px; }
    .card-status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .card-status-dot.executing { background: #F1A029; }
    .card-status-dot.pending { background: #c4b8b0; }

    .card-produto { font-size: 11px; color: #7a6b62; margin-bottom: 4px; }
    .card-qty { font-size: 11px; color: #7a6b62; margin-bottom: 6px; }

    .familia-badge {
      display: inline-block;
      padding: 2px 10px;
      border-radius: 10px;
      font-size: 10px;
      font-weight: 700;
      color: #fff;
    }

    /* Transition */
    .transition-indicator {
      text-align: center;
      padding: 4px 0;
      font-size: 10px;
      color: #81655A;
      font-weight: 600;
    }
    .transition-indicator.proibida {
      color: #ef4444;
      font-weight: 700;
    }

    .empty-column {
      text-align: center;
      color: #b0a090;
      font-size: 12px;
      padding: 20px 0;
    }
    .empty-state {
      padding: 40px;
      text-align: center;
      color: #a09080;
      font-size: 14px;
    }
  `],
})
export class SequenciadorComponent implements OnInit, OnDestroy {
  private http = inject(HttpClient);
  private router = inject(Router);

  equipamentos = signal<SequenciadorEquipDto[]>([]);

  setupTotal = computed(() => {
    return this.equipamentos().reduce((total, equip) => {
      return total + equip.fila.reduce((sum, item) => sum + (item.setupMinutos || 0), 0);
    }, 0);
  });

  private refreshInterval: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.loadData();
    this.refreshInterval = setInterval(() => this.loadData(), 30_000);
  }

  ngOnDestroy(): void {
    if (this.refreshInterval) clearInterval(this.refreshInterval);
  }

  loadData(): void {
    this.http.get<SequenciadorEquipDto[]>('/api/Sequenciador').subscribe({
      next: data => this.equipamentos.set(data),
    });
  }
}
