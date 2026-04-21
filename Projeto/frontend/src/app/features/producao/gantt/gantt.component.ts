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

interface GanttOperacaoDto {
  operacaoId: number;
  sequencia: number;
  tipoOperacao: string;
  equipamentoNome: string;
  status: string;
  percentualConcluido: number;
}

interface GanttOpDto {
  ordemProducaoId: number;
  codigo: string;
  produtoNome: string;
  quantidade: number;
  qtdeProduzida: number;
  prioridade: number;
  status: string;
  dataPrevista: string;
  dataFim: string;
  operacoes: GanttOperacaoDto[];
}

type StatusFilter = 'TODAS' | 'PLANEJADA' | 'LIBERADA' | 'EM_EXECUCAO' | 'CONCLUIDA';

@Component({
  selector: 'app-gantt',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Header -->
    <div class="gantt-header">
      <h1>Acompanhamento de Produção</h1>
      <div class="header-actions">
        <div class="filter-group">
          @for (f of filters; track f) {
            <button
              class="filter-btn"
              [class.active]="filterStatus() === f"
              (click)="filterStatus.set(f)">
              {{ f === 'TODAS' ? 'Todas' : f.replace('_', ' ') }}
            </button>
          }
        </div>
        <button class="btn-apontamento" (click)="navegarApontamento()">
          ✍ Registrar Apontamento
        </button>
      </div>
    </div>

    <!-- Timeline header -->
    <div class="gantt-timeline-header">
      <div class="col-info-header">Ordem de Produção</div>
      <div class="col-bar-header">
        <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
      </div>
      <div class="col-status-header">Status</div>
    </div>

    <!-- Gantt rows -->
    <div class="gantt-body">
      @for (op of filteredOps(); track op.ordemProducaoId) {
        <div class="gantt-row" (click)="toggleExpand(op.ordemProducaoId)">
          <!-- Left info column -->
          <div class="col-info">
            <span class="op-code">{{ op.codigo }}</span>
            <span class="op-produto">{{ op.produtoNome }}</span>
            <span class="op-prioridade" [class]="'prioridade-' + op.prioridade">
              P{{ op.prioridade }}
            </span>
          </div>

          <!-- Bar column -->
          <div class="col-bar">
            <div class="bar-track">
              <div
                class="bar-fill"
                [style.width.%]="getPercentual(op)"
                [style.background]="getStatusColor(op.status)">
                @if (op.operacoes && op.operacoes.length > 0 && expandedOp() === op.ordemProducaoId) {
                  @for (operacao of op.operacoes; track operacao.operacaoId) {
                    <div
                      class="bar-segment"
                      [style.width.%]="100 / op.operacoes.length"
                      [style.background]="getStatusColor(operacao.status)"
                      [title]="operacao.tipoOperacao + ' - ' + operacao.equipamentoNome">
                    </div>
                  }
                }
              </div>
            </div>
          </div>

          <!-- Status column -->
          <div class="col-status">
            <span class="status-badge" [style.background]="getStatusColor(op.status)">
              {{ op.status.replace('_', ' ') }}
            </span>
            <span class="percentual-text">{{ getPercentual(op) | number:'1.0-0' }}%</span>
          </div>
        </div>

        <!-- Expanded operations detail -->
        @if (expandedOp() === op.ordemProducaoId) {
          <div class="gantt-expanded">
            @for (operacao of op.operacoes; track operacao.operacaoId) {
              <div class="operacao-row">
                <div class="operacao-info">
                  <span class="operacao-seq">{{ operacao.sequencia }}.</span>
                  <span class="operacao-tipo">{{ operacao.tipoOperacao }}</span>
                  <span class="operacao-equip">{{ operacao.equipamentoNome }}</span>
                </div>
                <div class="operacao-bar-track">
                  <div
                    class="operacao-bar-fill"
                    [style.width.%]="operacao.percentualConcluido"
                    [style.background]="getStatusColor(operacao.status)">
                  </div>
                </div>
                <span class="status-badge small" [style.background]="getStatusColor(operacao.status)">
                  {{ operacao.status.replace('_', ' ') }}
                </span>
              </div>
            }
          </div>
        }
      }

      @if (filteredOps().length === 0) {
        <div class="empty-state">Nenhuma ordem de produção encontrada.</div>
      }
    </div>

    <!-- Legend -->
    <div class="gantt-legend">
      <span class="legend-item"><span class="legend-color" style="background:#94a3b8"></span> Planejada</span>
      <span class="legend-item"><span class="legend-color" style="background:#3b82f6"></span> Liberada</span>
      <span class="legend-item"><span class="legend-color" style="background:#F1A029"></span> Em Execução</span>
      <span class="legend-item"><span class="legend-color" style="background:#3DAA72"></span> Concluída</span>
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

    .gantt-header {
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
    .gantt-header h1 {
      margin: 0;
      font-size: 22px;
      color: #81655A;
    }
    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }
    .filter-group {
      display: flex;
      gap: 4px;
      flex-wrap: wrap;
    }
    .filter-btn {
      padding: 6px 14px;
      border: 1px solid #d4cbc5;
      border-radius: 6px;
      background: #fff;
      color: #81655A;
      font-family: Verdana, Geneva, sans-serif;
      font-size: 12px;
      cursor: pointer;
      transition: all .2s;
    }
    .filter-btn:hover { background: #f3ede8; }
    .filter-btn.active {
      background: #81655A;
      color: #fff;
      border-color: #81655A;
    }

    .btn-apontamento {
      height: 48px;
      padding: 0 28px;
      font-size: 15px;
      font-weight: 700;
      font-family: Verdana, Geneva, sans-serif;
      border: none;
      border-radius: 10px;
      background: linear-gradient(135deg, #F1A029 0%, #e08d10 100%);
      color: #1A1210;
      cursor: pointer;
      box-shadow: 0 3px 12px rgba(241,160,41,.35);
      transition: transform .15s, box-shadow .15s;
      white-space: nowrap;
    }
    .btn-apontamento:hover {
      transform: translateY(-1px);
      box-shadow: 0 5px 18px rgba(241,160,41,.45);
    }
    .btn-apontamento:active { transform: translateY(0); }

    /* Timeline header */
    .gantt-timeline-header {
      display: flex;
      align-items: center;
      padding: 8px 24px;
      background: #f3ede8;
      font-size: 11px;
      color: #81655A;
      font-weight: 600;
      border-bottom: 1px solid #e8e0db;
    }
    .col-info-header { width: 250px; min-width: 250px; }
    .col-bar-header {
      flex: 1;
      display: flex;
      justify-content: space-between;
      padding: 0 4px;
    }
    .col-status-header { width: 160px; min-width: 160px; text-align: center; }

    /* Body */
    .gantt-body {
      overflow-x: auto;
      padding: 0 24px;
    }

    .gantt-row {
      display: flex;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #ece6e1;
      cursor: pointer;
      transition: background .15s;
    }
    .gantt-row:hover { background: #f9f5f2; }

    .col-info {
      width: 250px;
      min-width: 250px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding-right: 16px;
    }
    .op-code { font-weight: 700; font-size: 13px; }
    .op-produto { font-size: 11px; color: #7a6b62; }
    .op-prioridade {
      display: inline-block;
      width: fit-content;
      padding: 1px 8px;
      border-radius: 10px;
      font-size: 10px;
      font-weight: 700;
      background: #e8e0db;
      color: #81655A;
    }
    .prioridade-1 { background: #fde7c8; color: #b87a0a; }
    .prioridade-2 { background: #e0f0e7; color: #2e7a50; }

    .col-bar {
      flex: 1;
      min-width: 200px;
    }
    .bar-track {
      width: 100%;
      height: 28px;
      background: #ece6e1;
      border-radius: 6px;
      overflow: hidden;
      position: relative;
    }
    .bar-fill {
      height: 100%;
      border-radius: 6px;
      display: flex;
      transition: width .6s ease;
      position: relative;
    }
    .bar-segment {
      height: 100%;
      opacity: .85;
      border-right: 1px solid rgba(255,255,255,.4);
    }

    .col-status {
      width: 160px;
      min-width: 160px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .status-badge {
      padding: 3px 10px;
      border-radius: 10px;
      font-size: 10px;
      font-weight: 700;
      color: #fff;
      white-space: nowrap;
    }
    .status-badge.small {
      padding: 2px 8px;
      font-size: 9px;
    }
    .percentual-text {
      font-size: 13px;
      font-weight: 700;
      color: #81655A;
    }

    /* Expanded operations */
    .gantt-expanded {
      background: #f9f5f2;
      padding: 8px 0 8px 40px;
      border-bottom: 1px solid #e8e0db;
    }
    .operacao-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 4px 0;
    }
    .operacao-info {
      width: 210px;
      min-width: 210px;
      display: flex;
      gap: 6px;
      font-size: 11px;
    }
    .operacao-seq { font-weight: 700; color: #81655A; }
    .operacao-tipo { font-weight: 600; }
    .operacao-equip { color: #7a6b62; }
    .operacao-bar-track {
      flex: 1;
      height: 16px;
      background: #ece6e1;
      border-radius: 4px;
      overflow: hidden;
    }
    .operacao-bar-fill {
      height: 100%;
      border-radius: 4px;
      transition: width .5s ease;
    }

    .empty-state {
      padding: 40px;
      text-align: center;
      color: #a09080;
      font-size: 14px;
    }

    /* Legend */
    .gantt-legend {
      display: flex;
      gap: 20px;
      padding: 16px 24px;
      background: #fff;
      border-top: 1px solid #e8e0db;
      flex-wrap: wrap;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #81655A;
    }
    .legend-color {
      width: 14px;
      height: 14px;
      border-radius: 4px;
      display: inline-block;
    }
  `],
})
export class GanttComponent implements OnInit, OnDestroy {
  private http = inject(HttpClient);
  private router = inject(Router);

  filters: StatusFilter[] = ['TODAS', 'PLANEJADA', 'LIBERADA', 'EM_EXECUCAO', 'CONCLUIDA'];
  filterStatus = signal<StatusFilter>('TODAS');
  ops = signal<GanttOpDto[]>([]);
  expandedOp = signal<number | null>(null);

  filteredOps = computed(() => {
    const status = this.filterStatus();
    const list = this.ops();
    if (status === 'TODAS') return list;
    return list.filter(op => op.status === status);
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
    this.http.get<GanttOpDto[]>('/api/Gantt').subscribe({
      next: data => this.ops.set(data),
    });
  }

  getPercentual(op: GanttOpDto): number {
    if (!op.quantidade || op.quantidade === 0) return 0;
    return Math.min((op.qtdeProduzida / op.quantidade) * 100, 100);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'PLANEJADA': return '#94a3b8';
      case 'LIBERADA': return '#3b82f6';
      case 'EM_EXECUCAO': return '#F1A029';
      case 'CONCLUIDA': return '#3DAA72';
      default: return '#94a3b8';
    }
  }

  toggleExpand(id: number): void {
    this.expandedOp.set(this.expandedOp() === id ? null : id);
  }

  navegarApontamento(): void {
    this.router.navigate(['/execucao/apontamento-totem']);
  }
}
