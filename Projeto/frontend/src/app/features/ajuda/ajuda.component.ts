import { Component, signal } from '@angular/core';

interface HelpSection {
  id: string;
  category: string;
  title: string;
  description: string;
  documented: boolean;
}

@Component({
  selector: 'app-ajuda',
  standalone: true,
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1>Ajuda & Documentação</h1>
        <p>Documentação das telas, regras de negócio e guia de uso do MES Light</p>
      </div>
    </div>

    <div class="help-layout">
      <!-- Sidebar de navegação -->
      <div class="help-nav">
        <div class="help-search">
          <input type="text" placeholder="Buscar tela..." (input)="filterText.set($any($event.target).value)">
        </div>

        @for (cat of categories(); track cat) {
          <div class="help-nav-group">
            <div class="help-nav-group-label">{{ cat }}</div>
            @for (section of sectionsByCategory(cat); track section.id) {
              <button class="help-nav-item"
                      [class.active]="selectedSection()?.id === section.id"
                      [class.pending]="!section.documented"
                      (click)="selectedSection.set(section)">
                <span class="help-nav-status" [class.done]="section.documented">
                  {{ section.documented ? '✓' : '○' }}
                </span>
                {{ section.title }}
              </button>
            }
          </div>
        }

        <div class="help-nav-stats">
          <div class="stats-bar">
            <div class="stats-fill" [style.width.%]="progressPct()"></div>
          </div>
          <span class="stats-text">{{ documentedCount() }}/{{ sections.length }} telas documentadas</span>
        </div>
      </div>

      <!-- Conteúdo -->
      <div class="help-content">
        @if (selectedSection(); as s) {
          <div class="help-article">
            <div class="help-article-header">
              <span class="help-badge" [class.done]="s.documented">
                {{ s.documented ? 'Documentada' : 'Pendente' }}
              </span>
              <h2>{{ s.title }}</h2>
              <p class="help-article-desc">{{ s.description }}</p>
            </div>

            @if (s.documented) {
              <div class="help-article-body">
                <p>Conteúdo da documentação será adicionado na próxima sprint.</p>
              </div>
            } @else {
              <div class="help-empty">
                <div class="help-empty-icon">📝</div>
                <h3>Documentação pendente</h3>
                <p>Esta tela ainda não possui documentação. O conteúdo será adicionado em sprints futuras com:</p>
                <ul>
                  <li>Descrição detalhada da funcionalidade</li>
                  <li>Regras de negócio aplicáveis</li>
                  <li>Campos e validações</li>
                  <li>Fluxos de operação</li>
                  <li>Exemplos de uso</li>
                </ul>
              </div>
            }
          </div>
        } @else {
          <div class="help-welcome">
            <div class="help-welcome-icon">📖</div>
            <h2>Bem-vindo à documentação</h2>
            <p>Selecione uma tela no menu lateral para visualizar a documentação.</p>
            <div class="help-quick-stats">
              <div class="stat-card">
                <div class="stat-number">{{ sections.length }}</div>
                <div class="stat-label">Telas mapeadas</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">{{ documentedCount() }}</div>
                <div class="stat-label">Documentadas</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">{{ sections.length - documentedCount() }}</div>
                <div class="stat-label">Pendentes</div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }

    .help-layout {
      display: flex; gap: 0;
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: var(--radius);
      overflow: hidden;
      min-height: calc(100vh - 180px);
    }

    .help-nav {
      width: 280px; flex-shrink: 0;
      background: #FAF6F3;
      border-right: 1px solid var(--c-border);
      display: flex; flex-direction: column;
      overflow-y: auto;
    }

    .help-search {
      padding: 12px;
      border-bottom: 1px solid var(--c-border);
    }
    .help-search input {
      width: 100%;
      padding: 8px 12px;
      border: 1px solid var(--c-border);
      border-radius: var(--radius-sm);
      font-family: var(--font);
      font-size: 12px;
      background: var(--c-surface);
    }
    .help-search input:focus {
      outline: none;
      border-color: var(--c-terra-dk);
    }

    .help-nav-group { padding: 8px 0 4px; }
    .help-nav-group-label {
      font-size: 9px; font-weight: bold;
      letter-spacing: .12em; text-transform: uppercase;
      color: var(--c-text-3);
      padding: 4px 16px 6px;
    }

    .help-nav-item {
      display: flex; align-items: center; gap: 8px;
      width: 100%;
      padding: 7px 16px;
      border: none; background: none;
      font-family: var(--font);
      font-size: 11px;
      color: var(--c-text-2);
      cursor: pointer;
      text-align: left;
      transition: background .15s;
    }
    .help-nav-item:hover { background: rgba(129,101,90,.06); }
    .help-nav-item.active {
      background: rgba(129,101,90,.1);
      color: var(--c-terra-dk);
      font-weight: bold;
    }
    .help-nav-item.pending { color: var(--c-text-3); }

    .help-nav-status {
      font-size: 10px; width: 14px; text-align: center;
      color: var(--c-disabled);
    }
    .help-nav-status.done { color: var(--c-success); }

    .help-nav-stats {
      margin-top: auto;
      padding: 12px 16px;
      border-top: 1px solid var(--c-border);
    }
    .stats-bar {
      height: 4px; border-radius: 2px;
      background: var(--c-border);
      margin-bottom: 6px;
    }
    .stats-fill {
      height: 100%; border-radius: 2px;
      background: var(--c-success);
      transition: width .3s;
    }
    .stats-text {
      font-size: 10px; color: var(--c-text-3);
    }

    .help-content {
      flex: 1; padding: 32px;
      overflow-y: auto;
    }

    .help-article-header {
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--c-border);
    }
    .help-article-header h2 {
      font-size: 18px; color: var(--c-text);
      margin: 8px 0 4px;
    }
    .help-article-desc {
      font-size: 12px; color: var(--c-text-2);
    }

    .help-badge {
      display: inline-block;
      font-size: 10px; font-weight: bold;
      letter-spacing: .06em;
      padding: 2px 8px;
      border-radius: 3px;
      background: var(--c-danger-lt);
      color: var(--c-danger);
    }
    .help-badge.done {
      background: rgba(39,112,74,.1);
      color: var(--c-success);
    }

    .help-empty, .help-welcome {
      text-align: center;
      padding: 48px 24px;
      color: var(--c-text-2);
    }
    .help-empty-icon, .help-welcome-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }
    .help-empty h3, .help-welcome h2 {
      font-size: 16px; color: var(--c-text);
      margin-bottom: 8px;
    }
    .help-empty p, .help-welcome p {
      font-size: 12px; margin-bottom: 12px;
    }
    .help-empty ul {
      text-align: left;
      display: inline-block;
      font-size: 12px;
      color: var(--c-text-3);
    }
    .help-empty ul li { margin-bottom: 4px; }

    .help-quick-stats {
      display: flex; gap: 16px;
      justify-content: center;
      margin-top: 24px;
    }
    .stat-card {
      background: #FAF6F3;
      border: 1px solid var(--c-border);
      border-radius: var(--radius);
      padding: 16px 24px;
      min-width: 100px;
    }
    .stat-number {
      font-size: 28px; font-weight: bold;
      color: var(--c-terra-dk);
    }
    .stat-label {
      font-size: 10px; color: var(--c-text-3);
      text-transform: uppercase;
      letter-spacing: .06em;
    }

    .help-article-body {
      font-size: 13px; line-height: 1.7;
      color: var(--c-text-2);
    }
  `]
})
export class AjudaComponent {
  filterText = signal('');
  selectedSection = signal<HelpSection | null>(null);

  sections: HelpSection[] = [
    // Cadastros
    { id: 'unidade-medida', category: 'Cadastros', title: 'Unidade de Medida', description: 'Tabela base de unidades (KG, TON, UN). Primeiro cadastro obrigatório.', documented: false },
    { id: 'tipo-produto', category: 'Cadastros', title: 'Tipo de Produto', description: 'Classificação dos produtos siderúrgicos.', documented: false },
    { id: 'tipo-equipamento', category: 'Cadastros', title: 'Tipo de Equipamento', description: 'Categorias de máquinas e recursos produtivos.', documented: false },
    { id: 'turno', category: 'Cadastros', title: 'Turnos', description: 'Horários de trabalho. Operação contínua 24h em três turnos.', documented: false },
    { id: 'tipo-defeito', category: 'Cadastros', title: 'Tipos de Defeito', description: 'Classificação de refugo e não-conformidade.', documented: false },
    { id: 'motivo-parada', category: 'Cadastros', title: 'Motivos de Parada', description: 'Classificação OEE de paradas de produção.', documented: false },
    { id: 'familia-liga', category: 'Cadastros', title: 'Família de Liga', description: 'Famílias metalúrgicas, setup de troca e campaign.', documented: false },
    { id: 'compatibilidade', category: 'Cadastros', title: 'Compatibilidade Famílias', description: 'Matriz de custo de transição entre famílias de liga.', documented: false },
    { id: 'usuarios', category: 'Cadastros', title: 'Usuários', description: 'Login de rede e perfil de acesso.', documented: false },
    { id: 'produto', category: 'Cadastros', title: 'Produto / Liga de Aço', description: 'Cadastro mestre com política de lote inline.', documented: false },
    { id: 'insumo', category: 'Cadastros', title: 'Insumos', description: 'Matéria-prima: sucata, ferro-gusa, ferro-ligas, escorificantes.', documented: false },
    { id: 'equipamento', category: 'Cadastros', title: 'Equipamentos', description: 'Máquinas e recursos com atributos dinâmicos.', documented: false },
    { id: 'operador', category: 'Cadastros', title: 'Operadores', description: 'Colaboradores do chão de fábrica.', documented: false },
    { id: 'roteiro-producao', category: 'Cadastros', title: 'Roteiro de Produção', description: 'Etapas do processo produtivo com parâmetros de qualidade.', documented: false },
    { id: 'lista-materiais', category: 'Cadastros', title: 'Lista de Materiais (BOM)', description: 'Bill of Materials versionada por produto.', documented: false },
    { id: 'operacao-roteiro', category: 'Cadastros', title: 'Operações do Roteiro', description: 'Sequência de operações do processo produtivo.', documented: false },
    { id: 'produto-regra', category: 'Cadastros', title: 'Regras do Produto', description: 'Regras parametrizáveis por produto (explosão/apontamento).', documented: false },
    { id: 'equip-atributo', category: 'Cadastros', title: 'Atributos de Equipamento', description: 'Atributos dinâmicos por equipamento.', documented: false },
    { id: 'lista-materiais-item', category: 'Cadastros', title: 'Itens da Lista de Materiais', description: 'Componentes e insumos da BOM.', documented: false },
    { id: 'parametro-qualidade', category: 'Cadastros', title: 'Parâmetros de Qualidade', description: 'Specs de controle por operação do roteiro.', documented: false },

    // Produção
    { id: 'gantt', category: 'Produção', title: 'Gantt de Produção (Home)', description: 'Acompanhamento visual de OPs com barras CSS por status.', documented: false },
    { id: 'sequenciador', category: 'Produção', title: 'Sequenciador', description: 'Kanban por equipamento com custo de transição entre famílias.', documented: false },
    { id: 'dashboard-oee', category: 'Produção', title: 'Dashboard OEE', description: 'Indicadores OEE (D×P×Q), Pareto de paradas, produção por turno.', documented: false },
    { id: 'calendario', category: 'Produção', title: 'Calendário de Produção', description: 'Feriados, manutenções e paradas programadas.', documented: false },

    // Execução
    { id: 'ordem-venda', category: 'Execução', title: 'Ordens de Venda', description: 'Pedidos comerciais em kg por liga de aço.', documented: false },
    { id: 'ordem-producao', category: 'Execução', title: 'Ordens de Produção', description: 'Gestão de OPs com ciclo de vida PLANEJADA→CONCLUÍDA.', documented: false },
    { id: 'op-ov-link', category: 'Execução', title: 'Vínculo OP×OV', description: 'Rastreabilidade N:N entre OPs e OVs (campaign).', documented: false },
    { id: 'op-operacao', category: 'Execução', title: 'Operações da OP', description: 'Snapshot das operações do roteiro na OP.', documented: false },
    { id: 'apontamento', category: 'Execução', title: 'Apontamento', description: 'Registro de produção com parâmetros de qualidade.', documented: false },
    { id: 'parada-producao', category: 'Execução', title: 'Paradas de Produção', description: 'Registro de paradas com categoria OEE.', documented: false },
    { id: 'estoque-producao', category: 'Execução', title: 'Estoque de Produção', description: 'Saldo calculado por movimentos (ENTRADA/SAÍDA/AJUSTE).', documented: false },
    { id: 'explosao', category: 'Execução', title: 'Explosão OV→OP', description: 'Wizard 4 etapas: fragmentação por política de lote + campaign.', documented: false },
    { id: 'apontamento-totem', category: 'Execução', title: 'Apontamento Totem', description: 'Tela full-screen touch para chão de fábrica.', documented: false },
  ];

  categories = signal(['Cadastros', 'Produção', 'Execução']);

  sectionsByCategory(cat: string): HelpSection[] {
    const filter = this.filterText().toLowerCase();
    return this.sections.filter(s =>
      s.category === cat &&
      (!filter || s.title.toLowerCase().includes(filter) || s.description.toLowerCase().includes(filter))
    );
  }

  documentedCount(): number {
    return this.sections.filter(s => s.documented).length;
  }

  progressPct(): number {
    return (this.documentedCount() / this.sections.length) * 100;
  }
}
