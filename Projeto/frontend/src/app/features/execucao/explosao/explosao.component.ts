import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmService } from '../../../core/services/confirm.service';
import { environment } from '../../../../environments/environment';

interface OrdemVenda {
  id: number;
  numero: string;
  clienteNome: string;
  idProduto: number;
  produtoDescricao: string;
  quantidade: number;
  status: string;
}

interface LotePlanejado {
  sequencia: number;
  quantidade: number;
  observacao: string;
}

interface ChecklistItem {
  descricao: string;
  ok: boolean;
}

interface ExplosaoPreview {
  produtoDescricao: string;
  familiaLiga: string;
  ovsAgrupadas: OrdemVenda[];
  lotes: LotePlanejado[];
  checklist: ChecklistItem[];
  alertas: string[];
  totalQuantidade: number;
}

interface OpCriada {
  numero: string;
  quantidade: number;
  status: string;
}

interface ExplosaoResultado {
  opsCriadas: OpCriada[];
  mensagem: string;
}

@Component({
  selector: 'app-explosao',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Explosão OV → OP</h1>
        <p>Converter Ordens de Venda em Ordens de Produção</p>
      </div>
    </div>

    <div class="wizard-container">
      <!-- Step Indicator -->
      <div class="wizard-steps">
        @for (s of steps; track s.num) {
          <div class="wizard-step"
               [class.active]="currentStep() === s.num"
               [class.done]="currentStep() > s.num">
            <div class="step-circle">
              @if (currentStep() > s.num) {
                <span>✓</span>
              } @else {
                <span>{{ s.num }}</span>
              }
            </div>
            <span class="step-label">{{ s.label }}</span>
          </div>
          @if (s.num < 4) {
            <div class="step-line" [class.done]="currentStep() > s.num"></div>
          }
        }
      </div>

      <!-- STEP 1 — Selecionar OV e Modo -->
      @if (currentStep() === 1) {
        <div class="apt-card">
          <div class="apt-card-header">
            <h3>1. Selecionar OV e Modo</h3>
          </div>
          <div class="apt-card-body">
            <form [formGroup]="form" class="form-grid">
              <div class="field form-col-full">
                <label class="field-required">Ordem de Venda</label>
                <select class="inp" formControlName="idOv">
                  <option [ngValue]="null">Selecione uma OV…</option>
                  @for (ov of ordensVenda(); track ov.id) {
                    <option [ngValue]="ov.id">{{ ov.numero }} — {{ ov.clienteNome }}</option>
                  }
                </select>
                @if (form.get('idOv')?.invalid && form.get('idOv')?.touched) {
                  <span class="field-error" style="display:block">Selecione uma OV</span>
                }
              </div>
              <div class="field form-col-full">
                <label class="field-required">Modo de Explosão</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" formControlName="modo" value="SIMPLES">
                    <span class="radio-text"><strong>Simples</strong> — Apenas esta OV</span>
                  </label>
                  <label class="radio-label">
                    <input type="radio" formControlName="modo" value="CAMPAIGN">
                    <span class="radio-text"><strong>Campaign</strong> — Agrupar OVs do mesmo produto</span>
                  </label>
                </div>
              </div>
            </form>
          </div>
          <div class="apt-card-footer">
            <span></span>
            <button class="btn btn-primary" (click)="calcularPreview()" [disabled]="form.invalid || loading()">
              Calcular Plano →
            </button>
          </div>
        </div>
      }

      <!-- STEP 2 — Preview do Plano -->
      @if (currentStep() === 2) {
        <div class="apt-card">
          <div class="apt-card-header">
            <h3>2. Preview do Plano</h3>
          </div>
          <div class="apt-card-body">
            @if (loading()) {
              <div class="loading-msg">Calculando plano…</div>
            } @else if (preview()) {
              <div class="preview-section">
                <div class="info-row">
                  <span class="info-label">Produto</span>
                  <span class="info-value">{{ preview()!.produtoDescricao }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Família / Liga</span>
                  <span class="info-value">{{ preview()!.familiaLiga || '—' }}</span>
                </div>
              </div>

              <!-- OVs agrupadas (campaign) -->
              @if (preview()!.ovsAgrupadas.length > 1) {
                <div class="preview-section">
                  <h4>OVs do Campaign</h4>
                  <table class="data-grid mini-grid">
                    <thead>
                      <tr>
                        <th>Número</th>
                        <th>Cliente</th>
                        <th style="text-align:right">Qtde (kg)</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (ov of preview()!.ovsAgrupadas; track ov.id) {
                        <tr>
                          <td><strong>{{ ov.numero }}</strong></td>
                          <td>{{ ov.clienteNome }}</td>
                          <td style="text-align:right">{{ ov.quantidade | number:'1.0-2' }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              }

              <!-- Lotes planejados -->
              <div class="preview-section">
                <h4>Lotes Planejados</h4>
                <table class="data-grid mini-grid">
                  <thead>
                    <tr>
                      <th style="width:60px;text-align:center">#</th>
                      <th style="text-align:right">Quantidade (kg)</th>
                      <th>Observação</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (lote of preview()!.lotes; track lote.sequencia) {
                      <tr>
                        <td style="text-align:center">{{ lote.sequencia }}</td>
                        <td style="text-align:right">{{ lote.quantidade | number:'1.0-2' }}</td>
                        <td>{{ lote.observacao || '—' }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>

              <!-- Checklist -->
              @if (preview()!.checklist.length) {
                <div class="preview-section">
                  <h4>Checklist</h4>
                  <ul class="checklist">
                    @for (item of preview()!.checklist; track item.descricao) {
                      <li [class.ok]="item.ok" [class.fail]="!item.ok">
                        <span class="check-icon">{{ item.ok ? '✓' : '✗' }}</span>
                        {{ item.descricao }}
                      </li>
                    }
                  </ul>
                </div>
              }

              <!-- Alertas -->
              @if (preview()!.alertas.length) {
                <div class="preview-section">
                  <h4>Alertas</h4>
                  <ul class="alertas">
                    @for (a of preview()!.alertas; track a) {
                      <li>⚠ {{ a }}</li>
                    }
                  </ul>
                </div>
              }

              <!-- Total -->
              <div class="preview-total">
                <span>Total Quantidade</span>
                <strong>{{ preview()!.totalQuantidade | number:'1.0-2' }} kg</strong>
              </div>
            }
          </div>
          <div class="apt-card-footer">
            <button class="btn btn-secondary" (click)="currentStep.set(1)">← Voltar</button>
            <button class="btn btn-primary" (click)="currentStep.set(3)" [disabled]="!preview()">
              Confirmar Explosão →
            </button>
          </div>
        </div>
      }

      <!-- STEP 3 — Confirmar -->
      @if (currentStep() === 3) {
        <div class="apt-card">
          <div class="apt-card-header">
            <h3>3. Confirmar Explosão</h3>
          </div>
          <div class="apt-card-body">
            <div class="confirm-summary">
              <div class="confirm-icon">🏭</div>
              <h4>Confirmar criação das Ordens de Produção?</h4>
              <p>Serão criadas <strong>{{ preview()?.lotes?.length || 0 }}</strong> OP(s) com total de
                <strong>{{ preview()?.totalQuantidade | number:'1.0-2' }} kg</strong></p>
              <p class="confirm-detail">
                Produto: {{ preview()?.produtoDescricao }}<br>
                Modo: {{ form.get('modo')?.value === 'CAMPAIGN' ? 'Campaign' : 'Simples' }}
              </p>
            </div>
          </div>
          <div class="apt-card-footer">
            <button class="btn btn-secondary" (click)="currentStep.set(2)">← Voltar</button>
            <button class="btn btn-primary" (click)="confirmarExplosao()" [disabled]="loading()">
              {{ loading() ? 'Processando…' : '✔ Confirmar' }}
            </button>
          </div>
        </div>
      }

      <!-- STEP 4 — Resultado -->
      @if (currentStep() === 4) {
        <div class="apt-card">
          <div class="apt-card-header">
            <h3>4. Resultado</h3>
          </div>
          <div class="apt-card-body">
            @if (resultado()) {
              <div class="result-banner">
                <span class="result-icon">✔</span>
                <span>{{ resultado()!.mensagem }}</span>
              </div>

              <table class="data-grid mini-grid" style="margin-top:16px">
                <thead>
                  <tr>
                    <th>Número OP</th>
                    <th style="text-align:right">Quantidade (kg)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  @for (op of resultado()!.opsCriadas; track op.numero) {
                    <tr>
                      <td><strong>{{ op.numero }}</strong></td>
                      <td style="text-align:right">{{ op.quantidade | number:'1.0-2' }}</td>
                      <td><span class="badge badge-active">{{ op.status }}</span></td>
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>
          <div class="apt-card-footer">
            <span></span>
            <button class="btn btn-primary" (click)="novaExplosao()">Nova Explosão</button>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    :host { display: block; }

    .wizard-container {
      max-width: 800px;
      margin: 0 auto;
    }

    /* ── Step indicator ──────────────────────────── */
    .wizard-steps {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0;
      margin-bottom: 24px;
      padding: 16px 0;
    }

    .wizard-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      position: relative;
      z-index: 1;
    }

    .step-circle {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: bold;
      border: 2px solid var(--c-border);
      background: var(--c-surface);
      color: var(--c-text-3);
      transition: all .25s;
    }

    .wizard-step.active .step-circle {
      border-color: var(--c-gold);
      color: var(--c-gold);
      box-shadow: 0 0 0 4px rgba(241, 160, 41, .18);
    }

    .wizard-step.done .step-circle {
      background: var(--c-success);
      border-color: var(--c-success);
      color: #FFF;
    }

    .step-label {
      font-size: 10px;
      font-weight: bold;
      color: var(--c-text-3);
      text-transform: uppercase;
      letter-spacing: .05em;
      white-space: nowrap;
    }

    .wizard-step.active .step-label { color: var(--c-gold); }
    .wizard-step.done .step-label { color: var(--c-success); }

    .step-line {
      flex: 1;
      height: 2px;
      background: var(--c-border);
      min-width: 32px;
      max-width: 80px;
      margin: 0 8px;
      margin-bottom: 22px;
      transition: background .25s;
    }

    .step-line.done { background: var(--c-success); }

    /* ── Card ─────────────────────────────────────── */
    .apt-card {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: 8px;
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }

    .apt-card-header {
      padding: 16px 20px 14px;
      border-bottom: 1px solid var(--c-border);
      background: linear-gradient(180deg, #FDFAF8 0%, var(--c-surface) 100%);
    }

    .apt-card-header h3 {
      font-size: 14px;
      font-weight: bold;
      color: var(--c-text);
    }

    .apt-card-body {
      padding: 20px;
    }

    .apt-card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 20px;
      border-top: 1px solid var(--c-border);
      background: #FDFAF8;
    }

    /* ── Radio group ──────────────────────────────── */
    .radio-group {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 4px;
    }

    .radio-label {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px;
      border: 1px solid var(--c-border);
      border-radius: 6px;
      cursor: pointer;
      transition: border-color .15s, background .15s;
    }

    .radio-label:hover {
      border-color: var(--c-terra-lt);
      background: rgba(241, 160, 41, .04);
    }

    .radio-label input[type="radio"] {
      accent-color: var(--c-amber);
      width: 16px;
      height: 16px;
    }

    .radio-text {
      font-size: 12px;
      color: var(--c-text);
    }

    .radio-text strong {
      color: var(--c-terra-dk);
    }

    /* ── Preview ──────────────────────────────────── */
    .preview-section {
      margin-bottom: 18px;
    }

    .preview-section h4 {
      font-size: 12px;
      font-weight: bold;
      color: var(--c-terra-dk);
      text-transform: uppercase;
      letter-spacing: .06em;
      margin-bottom: 8px;
    }

    .info-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 0;
      border-bottom: 1px solid var(--c-border);
    }

    .info-label {
      font-size: 11px;
      color: var(--c-text-3);
      width: 120px;
      flex-shrink: 0;
    }

    .info-value {
      font-size: 13px;
      font-weight: bold;
      color: var(--c-text);
    }

    .mini-grid {
      font-size: 12px;
    }

    .mini-grid thead tr th {
      height: 32px;
      padding: 0 12px;
      font-size: 10px;
    }

    .mini-grid tbody tr td {
      height: 34px;
      padding: 0 12px;
    }

    /* ── Checklist ─────────────────────────────────── */
    .checklist {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .checklist li {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      padding: 6px 10px;
      border-radius: 4px;
    }

    .checklist li.ok {
      background: #E6F4EE;
      color: #27704A;
    }

    .checklist li.fail {
      background: #F9ECEB;
      color: var(--c-danger);
    }

    .check-icon {
      font-weight: bold;
      font-size: 14px;
    }

    /* ── Alertas ───────────────────────────────────── */
    .alertas {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .alertas li {
      font-size: 12px;
      padding: 8px 12px;
      background: #FEF3E7;
      color: #A0611A;
      border-radius: 4px;
      border-left: 3px solid var(--c-amber);
    }

    /* ── Preview total ─────────────────────────────── */
    .preview-total {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 16px;
      background: linear-gradient(180deg, #FDFAF8 0%, #F4EDE8 100%);
      border-radius: 6px;
      border: 1px solid var(--c-border);
      font-size: 13px;
      color: var(--c-text);
    }

    .preview-total strong {
      font-size: 16px;
      color: var(--c-terra-dk);
    }

    /* ── Confirm ───────────────────────────────────── */
    .confirm-summary {
      text-align: center;
      padding: 20px 10px;
    }

    .confirm-icon {
      font-size: 40px;
      margin-bottom: 12px;
    }

    .confirm-summary h4 {
      font-size: 15px;
      color: var(--c-text);
      margin-bottom: 8px;
    }

    .confirm-summary p {
      font-size: 13px;
      color: var(--c-text-2);
      line-height: 1.6;
    }

    .confirm-detail {
      margin-top: 12px;
      font-size: 12px !important;
      color: var(--c-text-3) !important;
    }

    /* ── Result ─────────────────────────────────────── */
    .result-banner {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 16px;
      background: #E6F4EE;
      border: 1px solid #B3DFC9;
      border-radius: 6px;
      color: #27704A;
      font-size: 13px;
      font-weight: bold;
    }

    .result-icon {
      font-size: 18px;
    }

    /* ── Loading ────────────────────────────────────── */
    .loading-msg {
      text-align: center;
      padding: 40px 0;
      font-size: 13px;
      color: var(--c-text-3);
    }
  `]
})
export class ExplosaoComponent implements OnInit {
  private api = inject(ApiService);
  private http = inject(HttpClient);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);
  private baseUrl = environment.apiUrl;

  steps = [
    { num: 1, label: 'Selecionar OV' },
    { num: 2, label: 'Preview' },
    { num: 3, label: 'Confirmar' },
    { num: 4, label: 'Resultado' }
  ];

  currentStep = signal(1);
  loading = signal(false);
  ordensVenda = signal<OrdemVenda[]>([]);
  preview = signal<ExplosaoPreview | null>(null);
  resultado = signal<ExplosaoResultado | null>(null);

  form!: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      idOv: [null, Validators.required],
      modo: ['SIMPLES', Validators.required]
    });
    this.loadOrdensVenda();
  }

  private loadOrdensVenda(): void {
    this.api.getAll<OrdemVenda>('OrdemVenda').subscribe({
      next: (data) => this.ordensVenda.set(data),
      error: () => this.toast.error('Erro ao carregar Ordens de Venda')
    });
  }

  calcularPreview(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    const body = {
      idOv: this.form.value.idOv,
      modo: this.form.value.modo,
      criadoPor: null
    };
    this.http.post<ExplosaoPreview>(`${this.baseUrl}/Explosao/preview`, body).subscribe({
      next: (data) => {
        this.preview.set(data);
        this.currentStep.set(2);
        this.loading.set(false);
      },
      error: () => {
        this.toast.error('Erro ao calcular preview da explosão');
        this.loading.set(false);
      }
    });
  }

  confirmarExplosao(): void {
    this.loading.set(true);
    const body = {
      idOv: this.form.value.idOv,
      modo: this.form.value.modo,
      criadoPor: null
    };
    this.http.post<ExplosaoResultado>(`${this.baseUrl}/Explosao/confirmar`, body).subscribe({
      next: (data) => {
        this.resultado.set(data);
        this.currentStep.set(4);
        this.loading.set(false);
        this.toast.success('Explosão realizada com sucesso!');
      },
      error: () => {
        this.toast.error('Erro ao confirmar explosão');
        this.loading.set(false);
      }
    });
  }

  novaExplosao(): void {
    this.form.reset({ idOv: null, modo: 'SIMPLES' });
    this.preview.set(null);
    this.resultado.set(null);
    this.currentStep.set(1);
  }
}
