import { Component } from '@angular/core';

@Component({
  selector: 'app-configuracoes',
  standalone: true,
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Configurações</h1>
        <p>Interfaces de entrada de dados e integrações do sistema</p>
      </div>
    </div>

    <div class="config-placeholder">
      <div class="config-cards">
        <div class="config-card">
          <div class="config-icon">📄</div>
          <h3>Importação de OVs por CSV</h3>
          <p>Upload de arquivo CSV com ordens de venda em lote. Validação automática de campos e preview antes da importação.</p>
          <span class="config-badge">Em breve</span>
        </div>

        <div class="config-card">
          <div class="config-icon">🔌</div>
          <h3>Integração Web API</h3>
          <p>Endpoints REST para recebimento de ordens de venda de sistemas externos (ERP, e-commerce, portais B2B).</p>
          <span class="config-badge">Em breve</span>
        </div>

        <div class="config-card disabled">
          <div class="config-icon">⚙️</div>
          <h3>Parâmetros Gerais</h3>
          <p>Configurações globais do sistema: formato de numeração de OPs, timezone, idioma, unidade padrão.</p>
          <span class="config-badge">Futuro</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }

    .config-placeholder { margin-top: 8px; }

    .config-cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 16px;
    }

    .config-card {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: var(--radius);
      padding: 24px;
      position: relative;
    }
    .config-card.disabled { opacity: .5; }

    .config-icon {
      font-size: 32px;
      margin-bottom: 12px;
    }

    .config-card h3 {
      font-size: 14px;
      color: var(--c-text);
      margin-bottom: 8px;
    }

    .config-card p {
      font-size: 12px;
      color: var(--c-text-2);
      line-height: 1.6;
      margin-bottom: 12px;
    }

    .config-badge {
      display: inline-block;
      font-size: 10px;
      font-weight: bold;
      letter-spacing: .06em;
      text-transform: uppercase;
      padding: 3px 8px;
      border-radius: 3px;
      background: rgba(241,160,41,.1);
      color: var(--c-gold);
      border: 1px solid rgba(241,160,41,.25);
    }
  `]
})
export class ConfiguracoesComponent {}
