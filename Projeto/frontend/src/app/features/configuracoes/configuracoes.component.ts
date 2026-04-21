import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ToastService } from '../../core/services/toast.service';

interface BodyParam { chave: string; valor: string; }

interface ConfigIntegracao {
  modalidadeAtiva: string;
  csvFormatoColunas: string;
  apiUrl: string | null;
  apiMetodo: string | null;
  apiHeaderAuthTipo: string | null;
  apiHeaderAuthValor: string | null;
  apiBodyParams: string | null;
  atualizadoEm: string;
}

@Component({
  selector: 'app-configuracoes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Configurações</h1>
        <p>Interfaces de entrada de dados e integrações do sistema</p>
      </div>
      <div class="page-header-actions">
        <button class="btn btn-primary" (click)="salvar()">💾 Salvar Configurações</button>
      </div>
    </div>

    <div class="cfg-grid">
      <!-- ═══ CARD CSV ═══ -->
      <div class="cfg-card" [class.cfg-active]="modalidade === 'CSV'">
        <div class="cfg-card-header">
          <label class="cfg-toggle">
            <input type="checkbox" [checked]="modalidade === 'CSV'" (change)="setModalidade('CSV')">
            <span class="cfg-toggle-label">📄 Importação de OVs por CSV</span>
          </label>
          @if (modalidade === 'CSV') {
            <span class="cfg-badge active">Ativo</span>
          }
        </div>
        <div class="cfg-card-body">
          <p class="cfg-desc">Upload de arquivo CSV com ordens de venda em lote. Formato fixo com separador <code>;</code> (ponto e vírgula).</p>

          <div class="cfg-section-label">Formato das Colunas (fixo)</div>
          <div class="cfg-csv-format">
            <code>numero;produto_codigo;quantidade_kg;cliente_nome;cliente_cnpj;cliente_ref;data_emissao;data_entrega;observacoes</code>
          </div>

          <div class="cfg-section-label">Exemplo</div>
          <div class="cfg-csv-example">
            <div class="csv-header">numero;produto_codigo;quantidade_kg;cliente_nome;cliente_cnpj;cliente_ref;data_emissao;data_entrega;observacoes</div>
            <div>OV-2025-010;ACO-1020-LQ;50000;Gerdau S.A.;07.358.761/0001-69;PED-99001;2025-07-01;2025-08-15;Barras redondas</div>
          </div>

          <div class="cfg-info">
            <span class="cfg-info-icon">ℹ️</span>
            <span>Primeira linha (header) é ignorada. Duplicatas detectadas pelo número da OV. Limite: 1000 linhas.</span>
          </div>
        </div>
      </div>

      <!-- ═══ CARD API ═══ -->
      <div class="cfg-card" [class.cfg-active]="modalidade === 'API'">
        <div class="cfg-card-header">
          <label class="cfg-toggle">
            <input type="checkbox" [checked]="modalidade === 'API'" (change)="setModalidade('API')">
            <span class="cfg-toggle-label">🔌 Integração Web API</span>
          </label>
          @if (modalidade === 'API') {
            <span class="cfg-badge active">Ativo</span>
          }
        </div>
        <div class="cfg-card-body">
          <p class="cfg-desc">Endpoint REST para buscar ordens de venda de sistema externo (ERP, e-commerce, portais B2B).</p>

          <div class="cfg-form">
            <div class="cfg-row">
              <div class="field" style="flex:3">
                <label class="field-required">URL do Endpoint</label>
                <input type="text" class="inp" [(ngModel)]="apiUrl" placeholder="https://erp.empresa.com/api/ordens-venda" [disabled]="modalidade !== 'API'">
              </div>
              <div class="field" style="flex:1">
                <label class="field-required">Método</label>
                <select class="inp" [(ngModel)]="apiMetodo" [disabled]="modalidade !== 'API'">
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                </select>
              </div>
            </div>

            <div class="cfg-row">
              <div class="field" style="flex:1">
                <label>Tipo de Autenticação</label>
                <select class="inp" [(ngModel)]="apiAuthTipo" [disabled]="modalidade !== 'API'">
                  <option value="">Nenhuma</option>
                  <option value="BEARER">Bearer Token</option>
                  <option value="API_KEY">API Key (X-Api-Key)</option>
                  <option value="BASIC">Basic Auth</option>
                </select>
              </div>
              <div class="field" style="flex:2">
                <label>Token / Chave</label>
                <input type="text" class="inp" [(ngModel)]="apiAuthValor" placeholder="Token ou chave de acesso" [disabled]="modalidade !== 'API' || !apiAuthTipo">
              </div>
            </div>

            @if (apiMetodo === 'POST') {
              <div class="cfg-section-label" style="margin-top:12px">Parâmetros do Body (JSON)</div>
              <div class="cfg-params">
                @for (p of bodyParams; track $index) {
                  <div class="cfg-param-row">
                    <input type="text" class="inp" [(ngModel)]="p.chave" placeholder="Chave" [disabled]="modalidade !== 'API'" style="flex:1">
                    <input type="text" class="inp" [(ngModel)]="p.valor" placeholder="Valor" [disabled]="modalidade !== 'API'" style="flex:2">
                    <button class="btn btn-ghost btn-icon" (click)="removeParam($index)" title="Remover" style="color:var(--c-danger)" [disabled]="modalidade !== 'API'">✕</button>
                  </div>
                }
                <button class="btn btn-secondary btn-sm" (click)="addParam()" [disabled]="modalidade !== 'API'">+ Adicionar Parâmetro</button>
              </div>
            }
          </div>

          <div class="cfg-info">
            <span class="cfg-info-icon">ℹ️</span>
            <span>A API deve retornar array JSON: numero, produtoCodigo, quantidadeKg, clienteNome, clienteCnpj, clienteRef, dataEmissao, dataEntrega, observacoes. Timeout: 30s.</span>
          </div>
        </div>
      </div>

      <!-- ═══ CARD FUTURO ═══ -->
      <div class="cfg-card cfg-disabled">
        <div class="cfg-card-header">
          <span class="cfg-toggle-label" style="opacity:.5">⚙️ Parâmetros Gerais</span>
          <span class="cfg-badge">Futuro</span>
        </div>
        <div class="cfg-card-body">
          <p class="cfg-desc" style="opacity:.5">Configurações globais do sistema: formato de numeração de OPs, timezone, idioma, unidade padrão.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .cfg-grid { display: flex; flex-direction: column; gap: 16px; margin-top: 8px; }
    .cfg-card {
      background: var(--c-surface); border: 1px solid var(--c-border);
      border-radius: var(--radius); overflow: hidden; transition: border-color .2s;
    }
    .cfg-card.cfg-active { border-color: var(--c-amber); box-shadow: 0 0 0 1px var(--c-amber); }
    .cfg-card.cfg-disabled { opacity: .5; pointer-events: none; }
    .cfg-card-header {
      display: flex; align-items: center; gap: 12px; padding: 14px 20px;
      background: linear-gradient(180deg, #FDFAF8 0%, var(--c-surface) 100%);
      border-bottom: 1px solid var(--c-border);
    }
    .cfg-toggle { display: flex; align-items: center; gap: 8px; cursor: pointer; }
    .cfg-toggle input { accent-color: var(--c-amber); width: 16px; height: 16px; cursor: pointer; }
    .cfg-toggle-label { font-size: 14px; font-weight: bold; color: var(--c-text); }
    .cfg-badge {
      margin-left: auto; font-size: 10px; font-weight: bold;
      letter-spacing: .06em; text-transform: uppercase;
      padding: 3px 8px; border-radius: 3px;
      background: rgba(241,160,41,.1); color: var(--c-gold); border: 1px solid rgba(241,160,41,.25);
    }
    .cfg-badge.active { background: rgba(39,112,74,.1); color: var(--c-success); border-color: rgba(39,112,74,.25); }
    .cfg-card-body { padding: 16px 20px; }
    .cfg-desc { font-size: 12px; color: var(--c-text-2); line-height: 1.6; margin-bottom: 14px; }
    .cfg-desc code { background: #FAF6F3; padding: 1px 5px; border-radius: 3px; font-size: 11px; color: var(--c-terra-dk); }
    .cfg-section-label {
      font-size: 10px; font-weight: bold; letter-spacing: .1em; text-transform: uppercase;
      color: var(--c-text-3); margin-bottom: 6px;
    }
    .cfg-csv-format {
      background: #FAF6F3; border: 1px solid var(--c-border);
      border-radius: var(--radius-sm); padding: 10px 14px; margin-bottom: 14px;
    }
    .cfg-csv-format code { font-family: 'Consolas', monospace; font-size: 11px; color: var(--c-terra-dk); word-break: break-all; }
    .cfg-csv-example {
      background: #1e1e1e; color: #d4d4d4; border-radius: var(--radius-sm);
      padding: 10px 14px; margin-bottom: 14px;
      font-family: 'Consolas', monospace; font-size: 11px;
      overflow-x: auto; white-space: pre; line-height: 1.6;
    }
    .cfg-csv-example .csv-header { color: #569cd6; }
    .cfg-info {
      display: flex; align-items: flex-start; gap: 8px;
      background: rgba(59,130,246,.04); border: 1px solid rgba(59,130,246,.15);
      border-radius: var(--radius-sm); padding: 10px 14px; margin-top: 12px;
      font-size: 11px; color: var(--c-text-2);
    }
    .cfg-info-icon { flex-shrink: 0; }
    .cfg-form { display: flex; flex-direction: column; gap: 10px; }
    .cfg-row { display: flex; gap: 12px; }
    .cfg-row .field { display: flex; flex-direction: column; gap: 4px; }
    .cfg-params { display: flex; flex-direction: column; gap: 6px; }
    .cfg-param-row { display: flex; gap: 8px; align-items: center; }
    .btn-sm { font-size: 11px; padding: 4px 12px; }
  `]
})
export class ConfiguracoesComponent implements OnInit {
  private http = inject(HttpClient);
  private toast = inject(ToastService);
  private apiBase = environment.apiUrl;

  modalidade = 'NENHUMA';
  apiUrl = '';
  apiMetodo = 'GET';
  apiAuthTipo = '';
  apiAuthValor = '';
  bodyParams: BodyParam[] = [];

  ngOnInit() { this.carregar(); }

  carregar() {
    this.http.get<ConfigIntegracao>(`${this.apiBase}/ConfiguracaoIntegracao`).subscribe({
      next: cfg => {
        this.modalidade = cfg.modalidadeAtiva || 'NENHUMA';
        this.apiUrl = cfg.apiUrl || '';
        this.apiMetodo = cfg.apiMetodo || 'GET';
        this.apiAuthTipo = cfg.apiHeaderAuthTipo || '';
        this.apiAuthValor = cfg.apiHeaderAuthValor || '';
        try { this.bodyParams = cfg.apiBodyParams ? JSON.parse(cfg.apiBodyParams) : []; }
        catch { this.bodyParams = []; }
      },
      error: () => this.toast.error('Erro ao carregar configurações')
    });
  }

  setModalidade(m: string) { this.modalidade = this.modalidade === m ? 'NENHUMA' : m; }

  addParam() { this.bodyParams.push({ chave: '', valor: '' }); }
  removeParam(i: number) { this.bodyParams.splice(i, 1); }

  salvar() {
    const dto: any = {
      modalidadeAtiva: this.modalidade,
      apiUrl: this.apiUrl || null,
      apiMetodo: this.apiMetodo || null,
      apiHeaderAuthTipo: this.apiAuthTipo || null,
      apiHeaderAuthValor: this.apiAuthValor || null,
      apiBodyParams: this.bodyParams.length > 0 ? JSON.stringify(this.bodyParams) : null
    };
    this.http.put(`${this.apiBase}/ConfiguracaoIntegracao`, dto).subscribe({
      next: () => this.toast.success('Configurações salvas com sucesso'),
      error: () => this.toast.error('Erro ao salvar configurações')
    });
  }
}
