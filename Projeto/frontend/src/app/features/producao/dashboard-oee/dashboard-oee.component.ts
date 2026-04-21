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

interface KpiDto {
  oee: number;
  disponibilidade: number;
  desempenho: number;
  qualidade: number;
}

interface ProducaoEquipDto {
  equipamentoNome: string;
  produzido: number;
  meta: number;
}

interface ParadaDto {
  motivo: string;
  minutos: number;
  percentual: number;
}

interface TurnoDto {
  turno: string;
  produzido: number;
  meta: number;
}

interface DashboardOeeDto {
  kpi: KpiDto;
  producaoPorEquipamento: ProducaoEquipDto[];
  topParadas: ParadaDto[];
  taxaRefugo: number;
  taxaRefugoTendencia: number;
  totalParadaMinutos: number;
  producaoPorTurno: TurnoDto[];
}

@Component({
  selector: 'app-dashboard-oee',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Header -->
    <div class="dash-header">
      <h1>Dashboard OEE &amp; Indicadores</h1>
      <div class="header-controls">
        <input
          type="date"
          class="date-input"
          [value]="selectedDate()"
          (change)="onDateChange($event)" />
        <button class="btn-atualizar" (click)="loadData()">Atualizar</button>
      </div>
    </div>

    @if (data()) {
      <!-- KPI Cards -->
      <div class="kpi-grid">
        <div class="kpi-card animate-in">
          <span class="kpi-label">OEE</span>
          <span class="kpi-value" [style.color]="getKpiColor(data()!.kpi.oee)">
            {{ data()!.kpi.oee | number:'1.1-1' }}%
          </span>
          <div class="kpi-bar">
            <div
              class="kpi-bar-fill"
              [style.width.%]="data()!.kpi.oee"
              [style.background]="getKpiColor(data()!.kpi.oee)">
            </div>
          </div>
        </div>
        <div class="kpi-card animate-in" style="animation-delay:.1s">
          <span class="kpi-label">Disponibilidade</span>
          <span class="kpi-value" [style.color]="getKpiColor(data()!.kpi.disponibilidade)">
            {{ data()!.kpi.disponibilidade | number:'1.1-1' }}%
          </span>
          <div class="kpi-bar">
            <div
              class="kpi-bar-fill"
              [style.width.%]="data()!.kpi.disponibilidade"
              [style.background]="getKpiColor(data()!.kpi.disponibilidade)">
            </div>
          </div>
        </div>
        <div class="kpi-card animate-in" style="animation-delay:.2s">
          <span class="kpi-label">Desempenho</span>
          <span class="kpi-value" [style.color]="getKpiColor(data()!.kpi.desempenho)">
            {{ data()!.kpi.desempenho | number:'1.1-1' }}%
          </span>
          <div class="kpi-bar">
            <div
              class="kpi-bar-fill"
              [style.width.%]="data()!.kpi.desempenho"
              [style.background]="getKpiColor(data()!.kpi.desempenho)">
            </div>
          </div>
        </div>
        <div class="kpi-card animate-in" style="animation-delay:.3s">
          <span class="kpi-label">Qualidade</span>
          <span class="kpi-value" [style.color]="getKpiColor(data()!.kpi.qualidade)">
            {{ data()!.kpi.qualidade | number:'1.1-1' }}%
          </span>
          <div class="kpi-bar">
            <div
              class="kpi-bar-fill"
              [style.width.%]="data()!.kpi.qualidade"
              [style.background]="getKpiColor(data()!.kpi.qualidade)">
            </div>
          </div>
        </div>
      </div>

      <!-- Charts row -->
      <div class="charts-row">
        <!-- Produção por Equipamento -->
        <div class="chart-card">
          <h2>Produção por Equipamento</h2>
          @for (item of data()!.producaoPorEquipamento; track item.equipamentoNome) {
            <div class="h-bar-row">
              <span class="h-bar-label">{{ item.equipamentoNome }}</span>
              <div class="h-bar-track">
                <div
                  class="h-bar-fill"
                  [style.width.%]="getEquipPercent(item)"
                  [style.background]="getKpiColor(getEquipPercent(item))">
                </div>
              </div>
              <span class="h-bar-value">{{ getEquipPercent(item) | number:'1.0-0' }}%</span>
            </div>
          }
        </div>

        <!-- Top Paradas (Pareto) -->
        <div class="chart-card">
          <h2>Top Paradas (Pareto)</h2>
          @for (p of data()!.topParadas; track p.motivo) {
            <div class="h-bar-row">
              <span class="h-bar-label">{{ p.motivo }}</span>
              <div class="h-bar-track">
                <div
                  class="h-bar-fill pareto"
                  [style.width.%]="p.percentual">
                </div>
              </div>
              <span class="h-bar-value">{{ p.minutos }}min ({{ p.percentual | number:'1.0-0' }}%)</span>
            </div>
          }
        </div>
      </div>

      <!-- Bottom row -->
      <div class="bottom-row">
        <!-- Taxa de Refugo -->
        <div class="stat-card">
          <span class="stat-label">Taxa de Refugo</span>
          <span class="stat-value" [style.color]="data()!.taxaRefugo > 5 ? '#ef4444' : data()!.taxaRefugo > 2 ? '#F1A029' : '#3DAA72'">
            {{ data()!.taxaRefugo | number:'1.2-2' }}%
          </span>
          <span class="stat-trend" [class.up]="data()!.taxaRefugoTendencia > 0" [class.down]="data()!.taxaRefugoTendencia < 0">
            {{ data()!.taxaRefugoTendencia > 0 ? '▲' : data()!.taxaRefugoTendencia < 0 ? '▼' : '●' }}
            {{ data()!.taxaRefugoTendencia | number:'1.1-1' }}%
          </span>
        </div>

        <!-- Produção por Turno -->
        <div class="stat-card turno-card">
          <span class="stat-label">Produção por Turno</span>
          <table class="turno-table">
            <thead>
              <tr><th>Turno</th><th>Produzido</th><th>Meta</th></tr>
            </thead>
            <tbody>
              @for (t of data()!.producaoPorTurno; track t.turno) {
                <tr>
                  <td>{{ t.turno }}</td>
                  <td>{{ t.produzido }}</td>
                  <td>{{ t.meta }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Total Parada -->
        <div class="stat-card">
          <span class="stat-label">Total Parada</span>
          <span class="stat-value" style="color:#ef4444">
            {{ data()!.totalParadaMinutos }} min
          </span>
        </div>
      </div>
    } @else {
      <div class="loading">Carregando indicadores...</div>
    }
  `,
  styles: [`
    :host {
      display: block;
      font-family: Verdana, Geneva, sans-serif;
      background: #faf9f8;
      min-height: 100vh;
      color: #1A1210;
    }

    .dash-header {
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
    .dash-header h1 {
      margin: 0;
      font-size: 22px;
      color: #81655A;
    }
    .header-controls {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .date-input {
      padding: 8px 12px;
      border: 1px solid #d4cbc5;
      border-radius: 8px;
      font-family: Verdana, Geneva, sans-serif;
      font-size: 13px;
      color: #1A1210;
      background: #fff;
    }
    .btn-atualizar {
      padding: 8px 20px;
      border: none;
      border-radius: 8px;
      background: #81655A;
      color: #fff;
      font-family: Verdana, Geneva, sans-serif;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background .2s;
    }
    .btn-atualizar:hover { background: #6d5349; }

    /* KPI Grid */
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      padding: 20px 24px 0;
    }
    @media (max-width: 900px) {
      .kpi-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 500px) {
      .kpi-grid { grid-template-columns: 1fr; }
    }

    .kpi-card {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,.06);
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }
    .kpi-label {
      font-size: 12px;
      font-weight: 600;
      color: #81655A;
      text-transform: uppercase;
      letter-spacing: .5px;
    }
    .kpi-value {
      font-size: 36px;
      font-weight: 700;
      line-height: 1.1;
    }
    .kpi-bar {
      width: 100%;
      height: 6px;
      background: #ece6e1;
      border-radius: 3px;
      overflow: hidden;
      margin-top: 4px;
    }
    .kpi-bar-fill {
      height: 100%;
      border-radius: 3px;
      transition: width .8s ease;
    }

    .animate-in {
      animation: fadeSlideUp .5s ease both;
    }
    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Charts row */
    .charts-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      padding: 20px 24px 0;
    }
    @media (max-width: 800px) {
      .charts-row { grid-template-columns: 1fr; }
    }

    .chart-card {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,.06);
      padding: 20px;
    }
    .chart-card h2 {
      margin: 0 0 16px;
      font-size: 15px;
      color: #81655A;
    }

    .h-bar-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }
    .h-bar-label {
      width: 130px;
      min-width: 130px;
      font-size: 11px;
      color: #1A1210;
      text-align: right;
    }
    .h-bar-track {
      flex: 1;
      height: 24px;
      background: #ece6e1;
      border-radius: 6px;
      overflow: hidden;
    }
    .h-bar-fill {
      height: 100%;
      border-radius: 6px;
      transition: width .6s ease;
      background: linear-gradient(90deg, #3DAA72 0%, #3DAA72 100%);
    }
    .h-bar-fill.pareto {
      background: linear-gradient(90deg, #ef4444 0%, #F1A029 100%);
    }
    .h-bar-value {
      font-size: 11px;
      font-weight: 700;
      color: #81655A;
      min-width: 80px;
    }

    /* Bottom row */
    .bottom-row {
      display: grid;
      grid-template-columns: 1fr 1.5fr 1fr;
      gap: 16px;
      padding: 20px 24px 24px;
    }
    @media (max-width: 800px) {
      .bottom-row { grid-template-columns: 1fr; }
    }

    .stat-card {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,.06);
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .stat-label {
      font-size: 12px;
      font-weight: 600;
      color: #81655A;
      text-transform: uppercase;
    }
    .stat-value {
      font-size: 32px;
      font-weight: 700;
      line-height: 1.1;
    }
    .stat-trend {
      font-size: 13px;
      font-weight: 600;
    }
    .stat-trend.up { color: #ef4444; }
    .stat-trend.down { color: #3DAA72; }

    .turno-card { align-items: stretch; }
    .turno-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }
    .turno-table th {
      text-align: left;
      padding: 6px 8px;
      border-bottom: 2px solid #e8e0db;
      color: #81655A;
      font-weight: 700;
    }
    .turno-table td {
      padding: 6px 8px;
      border-bottom: 1px solid #ece6e1;
    }

    .loading {
      padding: 60px;
      text-align: center;
      color: #a09080;
      font-size: 14px;
    }
  `],
})
export class DashboardOeeComponent implements OnInit, OnDestroy {
  private http = inject(HttpClient);
  private router = inject(Router);

  selectedDate = signal(new Date().toISOString().slice(0, 10));
  data = signal<DashboardOeeDto | null>(null);

  private refreshInterval: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.loadData();
    this.refreshInterval = setInterval(() => this.loadData(), 60_000);
  }

  ngOnDestroy(): void {
    if (this.refreshInterval) clearInterval(this.refreshInterval);
  }

  loadData(): void {
    const dt = this.selectedDate();
    this.http.get<DashboardOeeDto>(`/api/Dashboard/oee?data=${dt}`).subscribe({
      next: d => this.data.set(d),
    });
  }

  onDateChange(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    if (val) {
      this.selectedDate.set(val);
      this.loadData();
    }
  }

  getKpiColor(value: number): string {
    if (value >= 80) return '#3DAA72';
    if (value >= 60) return '#F1A029';
    return '#ef4444';
  }

  getEquipPercent(item: ProducaoEquipDto): number {
    if (!item.meta || item.meta === 0) return 0;
    return Math.min((item.produzido / item.meta) * 100, 100);
  }
}
