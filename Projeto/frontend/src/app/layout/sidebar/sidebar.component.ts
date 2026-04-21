import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

interface MenuGroup {
  label: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar" [class.collapsed]="collapsed()">
      <div class="sidebar-brand">
        <button class="sidebar-toggle" (click)="toggleSidebar.emit()" title="Menu">
          ☰
        </button>
        <img src="logo.png" alt="MES Light" class="sidebar-logo">
        <div class="sidebar-brand-text">
          <span class="sidebar-brand-name">MES Light</span>
          <span class="sidebar-brand-sub">Siderurgia · POC</span>
        </div>
      </div>

      @for (group of menuGroups; track group.label) {
        <div class="sidebar-section">
          <div class="sidebar-section-label">{{ group.label }}</div>
          @for (item of group.items; track item.route) {
            <a class="nav-item" [routerLink]="item.route" routerLinkActive="active" [title]="item.label">
              <span class="nav-icon">{{ item.icon }}</span>
              <span class="nav-label">{{ item.label }}</span>
            </a>
          }
        </div>
      }

      <div class="sidebar-footer">
        <div class="user-chip">
          <div class="user-avatar">OP</div>
          <div class="user-info">
            <div class="user-name">Operador</div>
            <div class="user-role">Sistema</div>
          </div>
        </div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  collapsed = input(false);
  toggleSidebar = output();

  menuGroups: MenuGroup[] = [
    {
      label: 'Cadastros',
      items: [
        { label: 'Unidade Medida', icon: '📏', route: '/cadastros/unidade-medida' },
        { label: 'Tipo Produto', icon: '⬡', route: '/cadastros/tipo-produto' },
        { label: 'Tipo Equipamento', icon: '⚙', route: '/cadastros/tipo-equipamento' },
        { label: 'Turno', icon: '🕐', route: '/cadastros/turno' },
        { label: 'Tipo Defeito', icon: '⚠', route: '/cadastros/tipo-defeito' },
        { label: 'Motivo Parada', icon: '🚫', route: '/cadastros/motivo-parada' },
        { label: 'Família Liga', icon: '⚗', route: '/cadastros/familia-liga' },
        { label: 'Compatibilidade', icon: '🔗', route: '/cadastros/familia-liga-compatibilidade' },
        { label: 'Usuários', icon: '👤', route: '/cadastros/usuarios' },
        { label: 'Produto', icon: '🏭', route: '/cadastros/produto' },
        { label: 'Insumo', icon: '🧱', route: '/cadastros/insumo' },
        { label: 'Equipamento', icon: '🔧', route: '/cadastros/equipamento' },
        { label: 'Operador', icon: '👷', route: '/cadastros/operador' },
        { label: 'Roteiro Produção', icon: '📋', route: '/cadastros/roteiro-producao' },
        { label: 'Lista Materiais', icon: '📦', route: '/cadastros/lista-materiais' },
        { label: 'Operação Roteiro', icon: '⚡', route: '/cadastros/operacao-roteiro' },
        { label: 'Regra Produto', icon: '📐', route: '/cadastros/produto-regra' },
        { label: 'Atrib. Equipamento', icon: '🏷', route: '/cadastros/equip-atributo' },
        { label: 'Itens Lista Mat.', icon: '📑', route: '/cadastros/lista-materiais-item' },
        { label: 'Parâm. Qualidade', icon: '🔬', route: '/cadastros/parametro-qualidade' },
      ]
    },
    {
      label: 'Produção',
      items: [
        { label: 'Gantt Produção', icon: '📊', route: '/producao/gantt' },
        { label: 'Sequenciador', icon: '🔀', route: '/producao/sequenciador' },
        { label: 'Dashboard OEE', icon: '📈', route: '/producao/dashboard-oee' },
        { label: 'Calendário', icon: '🗓', route: '/producao/calendario' },
      ]
    },
    {
      label: 'Execução',
      items: [
        { label: 'Ordem de Venda', icon: '💰', route: '/execucao/ordem-venda' },
        { label: 'Ordem Produção', icon: '🏭', route: '/execucao/ordem-producao' },
        { label: 'Vínculo OP×OV', icon: '🔗', route: '/execucao/op-ov-link' },
        { label: 'Op. da OP', icon: '⚙️', route: '/execucao/op-operacao' },
        { label: 'Apontamento', icon: '✍️', route: '/execucao/apontamento' },
        { label: 'Parada', icon: '⏸️', route: '/execucao/parada-producao' },
        { label: 'Estoque', icon: '📦', route: '/execucao/estoque-producao' },
        { label: 'Explosão OV→OP', icon: '💥', route: '/execucao/explosao' },
        { label: 'Totem Apontam.', icon: '📱', route: '/execucao/apontamento-totem' },
      ]
    }
  ];
}
