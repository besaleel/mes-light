import { Component, inject, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';
import { environment } from '../../../../environments/environment';

interface OrdemProducao {
  id: number;
  numero: string;
  idProduto: number;
  produtoDescricao: string;
  clienteNome: string;
  ovNumero: string;
  quantidadePlanejada: number;
  quantidadeProduzida: number;
  status: string;
}

interface OpOperacao {
  id: number;
  idOp: number;
  sequencia: number;
  descricao: string;
  idEquipamento: number | null;
  equipamentoDescricao: string | null;
  status: string;
  quantidadeProduzida: number;
  quantidadePlanejada: number;
}

interface Equipamento {
  id: number;
  descricao: string;
  ativo: boolean;
}

interface Operador {
  id: number;
  matricula: string;
  nome: string;
}

interface Turno {
  id: number;
  descricao: string;
  horaInicio: string;
  horaFim: string;
}

interface MotivoParada {
  id: number;
  codigo: string;
  descricao: string;
  classificacao: string;
}

interface TipoDefeito {
  id: number;
  codigo: string;
  descricao: string;
}

interface ParametroQualidade {
  id: number;
  nome: string;
  unidade: string;
  valorMinimo: number | null;
  valorMaximo: number | null;
}

@Component({
  selector: 'app-apontamento-totem',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="totem-layout">
      <!-- HEADER -->
      <header class="totem-header">
        <div class="header-brand">
          <span class="header-logo">🏭</span>
          <span class="header-title">MES Light</span>
          <span class="header-sep">|</span>
          <span class="header-subtitle">Apontamento de Produção</span>
        </div>
        <div class="header-info">
          @if (selectedOp()) {
            <span class="header-op">OP {{ selectedOp()!.numero }}</span>
          }
          <span class="header-turno">{{ turnoAtual()?.descricao || 'Turno —' }}</span>
          <span class="header-clock">{{ clockDisplay() }}</span>
        </div>
      </header>

      <!-- LEFT PANEL -->
      <aside class="totem-left">
        <!-- OP Selector -->
        <div class="panel-section">
          <label class="panel-label">Ordem de Produção</label>
          <select class="totem-select" (change)="onSelectOp($event)">
            <option [value]="''">Selecione uma OP…</option>
            @for (op of ordensProducao(); track op.id) {
              <option [value]="op.id">{{ op.numero }} — {{ op.produtoDescricao }}</option>
            }
          </select>
        </div>

        @if (selectedOp()) {
          <!-- OP Info -->
          <div class="panel-section">
            <div class="op-info-row">
              <span class="op-info-label">Produto</span>
              <span class="op-info-value">{{ selectedOp()!.produtoDescricao }}</span>
            </div>
            <div class="op-info-row">
              <span class="op-info-label">Cliente / OV</span>
              <span class="op-info-value">{{ selectedOp()!.clienteNome || '—' }} / {{ selectedOp()!.ovNumero || '—' }}</span>
            </div>
            <div class="op-info-row">
              <span class="op-info-label">Status</span>
              <span class="op-info-value">
                <span class="totem-badge" [attr.data-status]="selectedOp()!.status">{{ selectedOp()!.status }}</span>
              </span>
            </div>
          </div>

          <!-- Progress -->
          <div class="panel-section">
            <label class="panel-label">Progresso</label>
            <div class="progress-bar-wrap">
              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="progressPct()"></div>
              </div>
              <div class="progress-text">
                {{ selectedOp()!.quantidadeProduzida | number:'1.0-0' }} / {{ selectedOp()!.quantidadePlanejada | number:'1.0-0' }} kg
                <span class="progress-pct">({{ progressPct() | number:'1.0-0' }}%)</span>
              </div>
            </div>
          </div>

          <!-- Turno -->
          <div class="panel-section">
            <label class="panel-label">Turno Atual</label>
            <div class="turno-info">
              <span class="turno-name">{{ turnoAtual()?.descricao || 'Não identificado' }}</span>
              @if (turnoAtual()) {
                <span class="turno-horario">{{ turnoAtual()!.horaInicio }} – {{ turnoAtual()!.horaFim }}</span>
              }
            </div>
          </div>

          <!-- Operações -->
          <div class="panel-section panel-section-grow">
            <label class="panel-label">Operações</label>
            <div class="operacoes-list">
              @for (oper of operacoes(); track oper.id) {
                <div class="operacao-item"
                     [class.active]="selectedOperacao()?.id === oper.id"
                     (click)="selectOperacao(oper)">
                  <span class="op-dot"
                        [class.done]="oper.status === 'CONCLUIDA'"
                        [class.running]="oper.status === 'EM_ANDAMENTO'"
                        [class.pending]="oper.status !== 'CONCLUIDA' && oper.status !== 'EM_ANDAMENTO'">
                  </span>
                  <div class="operacao-text">
                    <span class="operacao-seq">{{ oper.sequencia }}.</span>
                    <span>{{ oper.descricao }}</span>
                  </div>
                  <span class="operacao-status">{{ oper.status }}</span>
                </div>
              }
            </div>
          </div>
        }
      </aside>

      <!-- RIGHT PANEL (Main Area) -->
      <main class="totem-main">
        @if (!selectedOp()) {
          <div class="empty-state">
            <div class="empty-icon">📋</div>
            <h2>Selecione uma Ordem de Produção</h2>
            <p>Escolha uma OP no painel lateral para iniciar o apontamento.</p>
          </div>
        } @else if (!selectedOperacao()) {
          <div class="empty-state">
            <div class="empty-icon">⚙️</div>
            <h2>Selecione uma Operação</h2>
            <p>Clique em uma operação na lista lateral para apontar.</p>
          </div>
        } @else {
          <!-- Operation banner -->
          <div class="operation-banner">
            <span class="banner-seq">Op. {{ selectedOperacao()!.sequencia }}</span>
            <span class="banner-desc">{{ selectedOperacao()!.descricao }}</span>
            @if (selectedOperacao()!.equipamentoDescricao) {
              <span class="banner-equip">{{ selectedOperacao()!.equipamentoDescricao }}</span>
            }
          </div>

          <!-- Quantidade card -->
          <div class="totem-card">
            <div class="totem-card-title">Quantidades</div>
            <form [formGroup]="form">
              <div class="qty-grid">
                <div class="qty-field">
                  <label>Produzida (kg)</label>
                  <input type="number" class="totem-input qty-input" formControlName="qtdeProduzida" min="0" step="0.1">
                </div>
                <div class="qty-field">
                  <label>Refugo (kg)</label>
                  <input type="number" class="totem-input qty-input qty-refugo" formControlName="qtdeRefugo" min="0" step="0.1">
                </div>
                <div class="qty-field">
                  <label>Retrabalho (kg)</label>
                  <input type="number" class="totem-input qty-input qty-retrabalho" formControlName="qtdeRetrabalho" min="0" step="0.1">
                </div>
              </div>

              <!-- Tipo Defeito (when refugo > 0) -->
              @if (showTipoDefeito()) {
                <div class="defeito-row">
                  <label>Tipo de Defeito</label>
                  <select class="totem-input" formControlName="idTipoDefeito">
                    <option [ngValue]="null">Selecione…</option>
                    @for (td of tiposDefeito(); track td.id) {
                      <option [ngValue]="td.id">{{ td.codigo }} — {{ td.descricao }}</option>
                    }
                  </select>
                </div>
              }

              <!-- Operador & Equipamento -->
              <div class="extra-grid">
                <div class="extra-field">
                  <label>Operador</label>
                  <select class="totem-input" formControlName="idOperador">
                    <option [ngValue]="null">Selecione…</option>
                    @for (op of operadores(); track op.id) {
                      <option [ngValue]="op.id">{{ op.matricula }} — {{ op.nome }}</option>
                    }
                  </select>
                </div>
                <div class="extra-field">
                  <label>Equipamento</label>
                  <select class="totem-input" formControlName="idEquipamento">
                    <option [ngValue]="null">Selecione…</option>
                    @for (eq of equipamentos(); track eq.id) {
                      <option [ngValue]="eq.id">{{ eq.descricao }}</option>
                    }
                  </select>
                </div>
              </div>
            </form>
          </div>

          <!-- Quality Parameters card -->
          @if (parametrosQualidade().length) {
            <div class="totem-card">
              <div class="totem-card-title">Parâmetros de Qualidade</div>
              <div class="params-grid">
                @for (param of parametrosQualidade(); track param.id) {
                  <div class="param-field">
                    <label>{{ param.nome }} <span class="param-unit">({{ param.unidade }})</span></label>
                    <input type="number" class="totem-input"
                           [placeholder]="getParamPlaceholder(param)"
                           (input)="onParamChange(param.id, $event)">
                    @if (param.valorMinimo !== null && param.valorMaximo !== null) {
                      <span class="param-range">{{ param.valorMinimo }} – {{ param.valorMaximo }}</span>
                    }
                  </div>
                }
              </div>
            </div>
          }

          <!-- Observations -->
          <div class="totem-card">
            <div class="totem-card-title">Observações</div>
            <textarea class="totem-input totem-textarea" [formControl]="obsControl"
                      placeholder="Observações do apontamento…" rows="3"></textarea>
          </div>
        }
      </main>

      <!-- FOOTER -->
      <footer class="totem-footer">
        <button class="totem-btn btn-parada" (click)="openParadaModal()" [disabled]="!selectedOperacao()">
          ⏸ Registrar Parada
        </button>
        <button class="totem-btn btn-cancel" (click)="resetForm()" [disabled]="!selectedOperacao()">
          Cancelar
        </button>
        <button class="totem-btn btn-apontar" (click)="registrarApontamento()" [disabled]="!selectedOperacao() || form.invalid">
          ✍ Registrar Apontamento
        </button>
        <button class="totem-btn btn-finalizar" (click)="openFinalizarModal()" [disabled]="!selectedOperacao()">
          ✔ Finalizar Operação
        </button>
      </footer>
    </div>

    <!-- MODAL: Parada -->
    @if (paradaModalVisible()) {
      <div class="totem-overlay" (click)="paradaModalVisible.set(false)">
        <div class="totem-modal" (click)="$event.stopPropagation()">
          <div class="totem-modal-header">
            <h3>Registrar Parada</h3>
            <button class="modal-close" (click)="paradaModalVisible.set(false)">✕</button>
          </div>
          <div class="totem-modal-body">
            <label class="panel-label">Selecione o Motivo da Parada</label>
            <div class="motivo-list">
              @for (m of motivosParada(); track m.id) {
                <div class="motivo-item"
                     [class.selected]="selectedMotivo()?.id === m.id"
                     (click)="selectedMotivo.set(m)">
                  <span class="motivo-code">{{ m.codigo }}</span>
                  <span class="motivo-desc">{{ m.descricao }}</span>
                  <span class="motivo-class">{{ m.classificacao }}</span>
                </div>
              }
            </div>
            <div class="modal-obs-field">
              <label>Observação (opcional)</label>
              <textarea class="totem-input totem-textarea" [(value)]="paradaObs" rows="2"
                        placeholder="Detalhes da parada…"
                        (input)="paradaObs = getValue($event)"></textarea>
            </div>
          </div>
          <div class="totem-modal-footer">
            <button class="totem-btn btn-cancel" (click)="paradaModalVisible.set(false)">Cancelar</button>
            <button class="totem-btn btn-apontar" (click)="confirmarParada()" [disabled]="!selectedMotivo()">
              Confirmar Parada
            </button>
          </div>
        </div>
      </div>
    }

    <!-- MODAL: Finalizar Operação -->
    @if (finalizarModalVisible()) {
      <div class="totem-overlay" (click)="finalizarModalVisible.set(false)">
        <div class="totem-modal" (click)="$event.stopPropagation()">
          <div class="totem-modal-header">
            <h3>Finalizar Operação</h3>
            <button class="modal-close" (click)="finalizarModalVisible.set(false)">✕</button>
          </div>
          <div class="totem-modal-body">
            <div class="finalizar-summary">
              <p>Deseja finalizar a operação <strong>{{ selectedOperacao()?.sequencia }}. {{ selectedOperacao()?.descricao }}</strong>?</p>
              <div class="finalizar-info">
                <div class="finalizar-row">
                  <span>Qtde Produzida</span>
                  <strong>{{ selectedOperacao()?.quantidadeProduzida | number:'1.0-0' }} kg</strong>
                </div>
                <div class="finalizar-row">
                  <span>Qtde Planejada</span>
                  <strong>{{ selectedOperacao()?.quantidadePlanejada | number:'1.0-0' }} kg</strong>
                </div>
              </div>
              <p class="finalizar-warn">Esta ação não pode ser desfeita.</p>
            </div>
          </div>
          <div class="totem-modal-footer">
            <button class="totem-btn btn-cancel" (click)="finalizarModalVisible.set(false)">Cancelar</button>
            <button class="totem-btn btn-finalizar" (click)="confirmarFinalizar()">
              ✔ Confirmar Finalização
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      overflow: hidden;
      --c-bg: #1A1210;
      --c-surface: #251B18;
      --c-surface2: #2E221E;
      --c-border: #3D2E28;
      --c-terra-lt: #B88F76;
      --c-amber: #E8993A;
      --c-gold: #F1A029;
      --c-text: #F4EDE8;
      --c-text-2: #C4A898;
      --c-text-3: #7A6059;
      --c-green: #3DAA72;
      --c-red: #D94F3D;
      font-family: Verdana, Tahoma, sans-serif;
      font-size: 13px;
      color: var(--c-text);
      background: var(--c-bg);
    }

    /* ── LAYOUT ─────────────────────────────────── */
    .totem-layout {
      display: grid;
      grid-template-rows: 64px 1fr 80px;
      grid-template-columns: 300px 1fr;
      height: 100vh;
      overflow: hidden;
    }

    /* ── HEADER ─────────────────────────────────── */
    .totem-header {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px;
      background: var(--c-surface);
      border-bottom: 1px solid var(--c-border);
    }

    .header-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .header-logo { font-size: 24px; }

    .header-title {
      font-size: 16px;
      font-weight: bold;
      color: var(--c-gold);
      letter-spacing: .02em;
    }

    .header-sep { color: var(--c-text-3); }

    .header-subtitle {
      font-size: 13px;
      color: var(--c-text-2);
    }

    .header-info {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .header-op {
      font-size: 14px;
      font-weight: bold;
      color: var(--c-gold);
      padding: 4px 12px;
      background: rgba(241, 160, 41, .12);
      border-radius: 6px;
    }

    .header-turno {
      font-size: 12px;
      color: var(--c-text-2);
    }

    .header-clock {
      font-size: 18px;
      font-weight: bold;
      color: var(--c-text);
      font-variant-numeric: tabular-nums;
      letter-spacing: .02em;
    }

    /* ── LEFT PANEL ─────────────────────────────── */
    .totem-left {
      background: var(--c-surface);
      border-right: 1px solid var(--c-border);
      overflow-y: auto;
      display: flex;
      flex-direction: column;
    }

    .panel-section {
      padding: 14px 16px;
      border-bottom: 1px solid var(--c-border);
    }

    .panel-section-grow {
      flex: 1;
      overflow-y: auto;
      border-bottom: none;
    }

    .panel-label {
      display: block;
      font-size: 10px;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: .08em;
      color: var(--c-text-3);
      margin-bottom: 8px;
    }

    .totem-select {
      width: 100%;
      height: 44px;
      padding: 0 10px;
      background: var(--c-surface2);
      border: 1px solid var(--c-border);
      border-radius: 8px;
      color: var(--c-text);
      font-family: Verdana, Tahoma, sans-serif;
      font-size: 12px;
      cursor: pointer;
      outline: none;
    }

    .totem-select:focus {
      border-color: var(--c-gold);
      box-shadow: 0 0 0 3px rgba(241, 160, 41, .2);
    }

    /* OP Info */
    .op-info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 5px 0;
    }

    .op-info-label {
      font-size: 11px;
      color: var(--c-text-3);
    }

    .op-info-value {
      font-size: 12px;
      font-weight: bold;
      color: var(--c-text);
      text-align: right;
      max-width: 170px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .totem-badge {
      font-size: 10px;
      font-weight: bold;
      padding: 2px 8px;
      border-radius: 10px;
      text-transform: uppercase;
      letter-spacing: .04em;
    }

    .totem-badge[data-status="PLANEJADA"] { background: rgba(122, 96, 89, .25); color: var(--c-text-2); }
    .totem-badge[data-status="EM_ANDAMENTO"] { background: rgba(241, 160, 41, .2); color: var(--c-gold); }
    .totem-badge[data-status="CONCLUIDA"] { background: rgba(61, 170, 114, .2); color: var(--c-green); }

    /* Progress */
    .progress-bar-wrap { margin-top: 4px; }

    .progress-bar {
      height: 10px;
      background: var(--c-surface2);
      border-radius: 5px;
      overflow: hidden;
      border: 1px solid var(--c-border);
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--c-amber), var(--c-green));
      border-radius: 5px;
      transition: width .4s ease;
    }

    .progress-text {
      font-size: 11px;
      color: var(--c-text-2);
      margin-top: 6px;
      text-align: center;
    }

    .progress-pct {
      color: var(--c-gold);
      font-weight: bold;
    }

    /* Turno */
    .turno-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .turno-name {
      font-size: 13px;
      font-weight: bold;
      color: var(--c-text);
    }

    .turno-horario {
      font-size: 11px;
      color: var(--c-text-3);
    }

    /* Operations list */
    .operacoes-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .operacao-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      border-radius: 8px;
      cursor: pointer;
      transition: background .15s;
      border: 1px solid transparent;
    }

    .operacao-item:hover { background: var(--c-surface2); }

    .operacao-item.active {
      background: rgba(241, 160, 41, .1);
      border-color: var(--c-gold);
    }

    .op-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .op-dot.done { background: var(--c-green); }
    .op-dot.running { background: var(--c-gold); box-shadow: 0 0 6px var(--c-gold); }
    .op-dot.pending { background: var(--c-text-3); }

    .operacao-text {
      flex: 1;
      font-size: 12px;
      color: var(--c-text);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .operacao-seq {
      font-weight: bold;
      color: var(--c-text-2);
      margin-right: 4px;
    }

    .operacao-status {
      font-size: 9px;
      font-weight: bold;
      color: var(--c-text-3);
      text-transform: uppercase;
      white-space: nowrap;
    }

    /* ── MAIN PANEL ─────────────────────────────── */
    .totem-main {
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .empty-state {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 8px;
    }

    .empty-icon { font-size: 48px; opacity: .5; }

    .empty-state h2 {
      font-size: 16px;
      color: var(--c-text-2);
    }

    .empty-state p {
      font-size: 12px;
      color: var(--c-text-3);
    }

    /* Operation banner */
    .operation-banner {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      background: rgba(241, 160, 41, .1);
      border: 1px solid rgba(241, 160, 41, .3);
      border-radius: 10px;
    }

    .banner-seq {
      font-size: 14px;
      font-weight: bold;
      color: var(--c-gold);
      padding: 4px 10px;
      background: rgba(241, 160, 41, .15);
      border-radius: 6px;
    }

    .banner-desc {
      font-size: 14px;
      font-weight: bold;
      color: var(--c-text);
      flex: 1;
    }

    .banner-equip {
      font-size: 11px;
      color: var(--c-text-2);
      padding: 4px 10px;
      background: var(--c-surface2);
      border-radius: 6px;
    }

    /* Cards */
    .totem-card {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: 12px;
      overflow: hidden;
    }

    .totem-card-title {
      font-size: 11px;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: .06em;
      color: var(--c-text-3);
      padding: 14px 16px 10px;
      border-bottom: 1px solid var(--c-border);
    }

    .totem-card form,
    .totem-card .params-grid,
    .totem-card textarea {
      padding: 16px;
    }

    /* Quantity grid */
    .qty-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 14px;
    }

    .qty-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .qty-field label,
    .defeito-row label,
    .extra-field label,
    .param-field label,
    .modal-obs-field label {
      font-size: 11px;
      font-weight: bold;
      color: var(--c-text-2);
      text-transform: uppercase;
      letter-spacing: .04em;
    }

    .totem-input {
      height: 52px;
      padding: 0 14px;
      background: var(--c-surface2);
      border: 1px solid var(--c-border);
      border-radius: 8px;
      color: var(--c-text);
      font-family: Verdana, Tahoma, sans-serif;
      font-size: 18px;
      font-weight: bold;
      text-align: center;
      outline: none;
      width: 100%;
      transition: border-color .15s, box-shadow .15s;
    }

    .totem-input:focus {
      border-color: var(--c-gold);
      box-shadow: 0 0 0 3px rgba(241, 160, 41, .2);
    }

    .qty-refugo:focus { border-color: var(--c-red); box-shadow: 0 0 0 3px rgba(217, 79, 61, .2); }
    .qty-retrabalho:focus { border-color: var(--c-amber); box-shadow: 0 0 0 3px rgba(232, 153, 58, .2); }

    select.totem-input {
      text-align: left;
      font-size: 13px;
      font-weight: normal;
      cursor: pointer;
      height: 48px;
    }

    .totem-textarea {
      height: auto !important;
      text-align: left;
      font-size: 13px;
      font-weight: normal;
      padding: 12px 14px;
      resize: vertical;
    }

    .defeito-row {
      margin-top: 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .extra-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-top: 14px;
    }

    .extra-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    /* Quality params */
    .params-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    .param-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .param-unit {
      font-weight: normal;
      color: var(--c-text-3);
    }

    .param-range {
      font-size: 10px;
      color: var(--c-text-3);
    }

    .params-grid .totem-input {
      height: 44px;
      font-size: 15px;
    }

    /* ── FOOTER ─────────────────────────────────── */
    .totem-footer {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 0 20px;
      background: var(--c-surface);
      border-top: 1px solid var(--c-border);
    }

    .totem-btn {
      height: 56px;
      padding: 0 24px;
      border: 1px solid transparent;
      border-radius: 10px;
      font-family: Verdana, Tahoma, sans-serif;
      font-size: 13px;
      font-weight: bold;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: filter .15s, transform .08s;
      white-space: nowrap;
    }

    .totem-btn:active:not(:disabled) { transform: translateY(1px); }
    .totem-btn:disabled { opacity: .4; cursor: not-allowed; }

    .btn-parada {
      background: var(--c-surface2);
      border-color: var(--c-border);
      color: var(--c-text-2);
    }
    .btn-parada:hover:not(:disabled) { border-color: var(--c-terra-lt); color: var(--c-text); }

    .btn-cancel {
      background: transparent;
      border-color: var(--c-border);
      color: var(--c-text-3);
    }
    .btn-cancel:hover:not(:disabled) { border-color: var(--c-terra-lt); color: var(--c-text-2); }

    .btn-apontar {
      background: linear-gradient(180deg, var(--c-gold) 0%, var(--c-amber) 100%);
      color: #FFF;
      border-color: var(--c-amber);
      box-shadow: 0 2px 8px rgba(232, 153, 58, .35);
    }
    .btn-apontar:hover:not(:disabled) { filter: brightness(1.08); }

    .btn-finalizar {
      background: var(--c-green);
      color: #FFF;
      border-color: var(--c-green);
      box-shadow: 0 2px 8px rgba(61, 170, 114, .3);
    }
    .btn-finalizar:hover:not(:disabled) { filter: brightness(1.1); }

    /* ── MODALS ─────────────────────────────────── */
    .totem-overlay {
      position: fixed;
      inset: 0;
      background: rgba(10, 6, 5, .7);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      backdrop-filter: blur(4px);
      animation: tFadeIn .18s ease;
    }

    @keyframes tFadeIn { from { opacity: 0 } to { opacity: 1 } }

    .totem-modal {
      background: var(--c-surface);
      border-radius: 14px;
      border: 1px solid var(--c-border);
      width: 100%;
      max-width: 520px;
      max-height: calc(100vh - 80px);
      display: flex;
      flex-direction: column;
      box-shadow: 0 16px 48px rgba(0, 0, 0, .5);
      animation: tSlideUp .2s ease;
    }

    @keyframes tSlideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .totem-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      border-bottom: 1px solid var(--c-border);
    }

    .totem-modal-header h3 {
      font-size: 15px;
      font-weight: bold;
      color: var(--c-text);
    }

    .modal-close {
      background: none;
      border: none;
      color: var(--c-text-3);
      font-size: 18px;
      cursor: pointer;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      transition: background .12s, color .12s;
    }

    .modal-close:hover {
      background: var(--c-surface2);
      color: var(--c-text);
    }

    .totem-modal-body {
      padding: 20px;
      overflow-y: auto;
      flex: 1;
    }

    .totem-modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      padding: 14px 20px;
      border-top: 1px solid var(--c-border);
    }

    /* Motivo list */
    .motivo-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-height: 260px;
      overflow-y: auto;
      margin-bottom: 14px;
    }

    .motivo-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 8px;
      cursor: pointer;
      border: 1px solid var(--c-border);
      transition: background .12s, border-color .12s;
      min-height: 48px;
    }

    .motivo-item:hover {
      background: var(--c-surface2);
    }

    .motivo-item.selected {
      background: rgba(241, 160, 41, .1);
      border-color: var(--c-gold);
    }

    .motivo-code {
      font-size: 11px;
      font-weight: bold;
      color: var(--c-gold);
      min-width: 50px;
    }

    .motivo-desc {
      font-size: 12px;
      color: var(--c-text);
      flex: 1;
    }

    .motivo-class {
      font-size: 10px;
      color: var(--c-text-3);
      text-transform: uppercase;
    }

    .modal-obs-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    /* Finalizar summary */
    .finalizar-summary {
      text-align: center;
      padding: 10px 0;
    }

    .finalizar-summary p {
      font-size: 13px;
      color: var(--c-text-2);
      line-height: 1.6;
    }

    .finalizar-info {
      margin: 16px 0;
      padding: 14px;
      background: var(--c-surface2);
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .finalizar-row {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      color: var(--c-text-2);
    }

    .finalizar-row strong { color: var(--c-text); }

    .finalizar-warn {
      font-size: 11px !important;
      color: var(--c-red) !important;
      margin-top: 8px;
    }
  `]
})
export class ApontamentoTotemComponent implements OnInit, OnDestroy {
  private api = inject(ApiService);
  private http = inject(HttpClient);
  private toast = inject(ToastService);
  private confirm = inject(ConfirmService);
  private fb = inject(FormBuilder);
  private baseUrl = environment.apiUrl;
  private clockInterval: ReturnType<typeof setInterval> | null = null;

  // State signals
  ordensProducao = signal<OrdemProducao[]>([]);
  selectedOp = signal<OrdemProducao | null>(null);
  operacoes = signal<OpOperacao[]>([]);
  selectedOperacao = signal<OpOperacao | null>(null);
  equipamentos = signal<Equipamento[]>([]);
  operadores = signal<Operador[]>([]);
  turnos = signal<Turno[]>([]);
  motivosParada = signal<MotivoParada[]>([]);
  tiposDefeito = signal<TipoDefeito[]>([]);
  parametrosQualidade = signal<ParametroQualidade[]>([]);
  qualityValues: Record<number, number> = {};

  turnoAtual = signal<Turno | null>(null);
  clockDisplay = signal('--:--:--');

  // Modals
  paradaModalVisible = signal(false);
  finalizarModalVisible = signal(false);
  selectedMotivo = signal<MotivoParada | null>(null);
  paradaObs = '';

  // Computed
  progressPct = computed(() => {
    const op = this.selectedOp();
    if (!op || !op.quantidadePlanejada) return 0;
    return Math.min(100, (op.quantidadeProduzida / op.quantidadePlanejada) * 100);
  });

  showTipoDefeito = computed(() => {
    return this.form?.get('qtdeRefugo')?.value > 0;
  });

  // Form
  form!: FormGroup;
  obsControl = this.fb.control('');

  ngOnInit(): void {
    this.form = this.fb.group({
      qtdeProduzida: [0, [Validators.required, Validators.min(0)]],
      qtdeRefugo: [0, [Validators.min(0)]],
      qtdeRetrabalho: [0, [Validators.min(0)]],
      idTipoDefeito: [null],
      idOperador: [null],
      idEquipamento: [null]
    });

    this.loadMasterData();
    this.startClock();
  }

  ngOnDestroy(): void {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
    }
  }

  private startClock(): void {
    this.updateClock();
    this.clockInterval = setInterval(() => this.updateClock(), 1000);
  }

  private updateClock(): void {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    this.clockDisplay.set(`${h}:${m}:${s}`);
    this.detectTurno(now);
  }

  private detectTurno(now: Date): void {
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const turnos = this.turnos();
    for (const t of turnos) {
      if (t.horaInicio <= t.horaFim) {
        if (hhmm >= t.horaInicio && hhmm < t.horaFim) {
          if (this.turnoAtual()?.id !== t.id) this.turnoAtual.set(t);
          return;
        }
      } else {
        // Overnight shift (e.g., 22:00 - 06:00)
        if (hhmm >= t.horaInicio || hhmm < t.horaFim) {
          if (this.turnoAtual()?.id !== t.id) this.turnoAtual.set(t);
          return;
        }
      }
    }
  }

  private loadMasterData(): void {
    this.api.getAll<OrdemProducao>('OrdemProducao').subscribe({
      next: (data) => {
        const active = data.filter(op => op.status !== 'CONCLUIDA' && op.status !== 'CANCELADA');
        this.ordensProducao.set(active);
      },
      error: () => this.toast.error('Erro ao carregar Ordens de Produção')
    });

    this.api.getAll<Equipamento>('Equipamento').subscribe({
      next: (data) => this.equipamentos.set(data.filter(e => e.ativo)),
      error: () => {}
    });

    this.api.getAll<Operador>('Operador').subscribe({
      next: (data) => this.operadores.set(data),
      error: () => {}
    });

    this.api.getAll<Turno>('Turno').subscribe({
      next: (data) => {
        this.turnos.set(data);
        this.detectTurno(new Date());
      },
      error: () => {}
    });

    this.api.getAll<MotivoParada>('MotivoParada').subscribe({
      next: (data) => this.motivosParada.set(data),
      error: () => {}
    });

    this.api.getAll<TipoDefeito>('TipoDefeito').subscribe({
      next: (data) => this.tiposDefeito.set(data),
      error: () => {}
    });
  }

  onSelectOp(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);
    if (!id) {
      this.selectedOp.set(null);
      this.operacoes.set([]);
      this.selectedOperacao.set(null);
      return;
    }
    const op = this.ordensProducao().find(o => o.id === id) || null;
    this.selectedOp.set(op);
    this.selectedOperacao.set(null);
    this.loadOperacoes(id);
  }

  private loadOperacoes(idOp: number): void {
    this.http.get<OpOperacao[]>(`${this.baseUrl}/OpOperacao?idOp=${idOp}`).subscribe({
      next: (data) => this.operacoes.set(data),
      error: () => this.toast.error('Erro ao carregar operações')
    });
  }

  selectOperacao(oper: OpOperacao): void {
    this.selectedOperacao.set(oper);
    this.resetForm();
    if (oper.idEquipamento) {
      this.form.patchValue({ idEquipamento: oper.idEquipamento });
    }
    this.loadParametrosQualidade(oper.id);
  }

  private loadParametrosQualidade(idOperacao: number): void {
    this.http.get<ParametroQualidade[]>(`${this.baseUrl}/ParametroQualidade?idOperacao=${idOperacao}`).subscribe({
      next: (data) => {
        this.parametrosQualidade.set(data);
        this.qualityValues = {};
      },
      error: () => this.parametrosQualidade.set([])
    });
  }

  getParamPlaceholder(param: ParametroQualidade): string {
    if (param.valorMinimo !== null && param.valorMaximo !== null) {
      return `${param.valorMinimo} – ${param.valorMaximo}`;
    }
    return 'Valor';
  }

  onParamChange(paramId: number, event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    this.qualityValues[paramId] = val;
  }

  getValue(event: Event): string {
    return (event.target as HTMLTextAreaElement).value;
  }

  resetForm(): void {
    this.form.reset({
      qtdeProduzida: 0,
      qtdeRefugo: 0,
      qtdeRetrabalho: 0,
      idTipoDefeito: null,
      idOperador: null,
      idEquipamento: null
    });
    this.obsControl.reset('');
    this.qualityValues = {};
  }

  registrarApontamento(): void {
    if (!this.selectedOperacao()) return;
    const body = {
      idOpOperacao: this.selectedOperacao()!.id,
      idOperador: this.form.value.idOperador,
      idEquipamento: this.form.value.idEquipamento,
      idTurno: this.turnoAtual()?.id || null,
      dataApontamento: new Date().toISOString().split('T')[0],
      horaInicio: this.clockDisplay(),
      horaFim: null,
      qtdeProduzida: this.form.value.qtdeProduzida || 0,
      qtdeRefugo: this.form.value.qtdeRefugo || 0,
      qtdeRetrabalho: this.form.value.qtdeRetrabalho || 0,
      idTipoDefeito: this.form.value.idTipoDefeito,
      resultadoQualidade: 'APROVADO',
      observacoes: this.obsControl.value || '',
      criadoPor: null,
      parametrosQualidade: this.qualityValues
    };

    this.api.create('Apontamento', body).subscribe({
      next: () => {
        this.toast.success('Apontamento registrado com sucesso!');
        this.resetForm();
        if (this.selectedOp()) this.loadOperacoes(this.selectedOp()!.id);
      },
      error: () => this.toast.error('Erro ao registrar apontamento')
    });
  }

  // Parada modal
  openParadaModal(): void {
    this.selectedMotivo.set(null);
    this.paradaObs = '';
    this.paradaModalVisible.set(true);
  }

  confirmarParada(): void {
    if (!this.selectedMotivo() || !this.selectedOperacao()) return;
    const body = {
      idOpOperacao: this.selectedOperacao()!.id,
      idMotivoParada: this.selectedMotivo()!.id,
      idEquipamento: this.form.value.idEquipamento,
      idOperador: this.form.value.idOperador,
      dataParada: new Date().toISOString().split('T')[0],
      horaInicio: this.clockDisplay(),
      horaFim: null,
      observacoes: this.paradaObs,
      criadoPor: null
    };

    this.api.create('ParadaProducao', body).subscribe({
      next: () => {
        this.toast.success('Parada registrada com sucesso!');
        this.paradaModalVisible.set(false);
      },
      error: () => this.toast.error('Erro ao registrar parada')
    });
  }

  // Finalizar modal
  openFinalizarModal(): void {
    this.finalizarModalVisible.set(true);
  }

  confirmarFinalizar(): void {
    if (!this.selectedOperacao()) return;
    const oper = this.selectedOperacao()!;
    this.http.put(`${this.baseUrl}/OpOperacao/${oper.id}`, { ...oper, status: 'CONCLUIDA' }).subscribe({
      next: () => {
        this.toast.success('Operação finalizada com sucesso!');
        this.finalizarModalVisible.set(false);
        this.selectedOperacao.set(null);
        if (this.selectedOp()) this.loadOperacoes(this.selectedOp()!.id);
      },
      error: () => this.toast.error('Erro ao finalizar operação')
    });
  }
}
