import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <div class="topbar">
      <div class="topbar-breadcrumb">
        <span>MES Light</span>
        <span class="sep">›</span>
        <span class="current">{{ currentPageTitle }}</span>
      </div>
      <div class="topbar-right">
        <span class="topbar-time">{{ currentTime }}</span>
      </div>
    </div>
  `
})
export class HeaderComponent implements OnInit, OnDestroy {
  currentPageTitle = '';
  currentTime = '';
  private interval: ReturnType<typeof setInterval> | null = null;
  private sub: Subscription | null = null;

  private titleMap: Record<string, string> = {
    '/producao/gantt': 'Home',
    '/cadastros/unidade-medida': 'Unidades de Medida',
    '/cadastros/tipo-produto': 'Tipos de Produto',
    '/cadastros/tipo-equipamento': 'Tipos de Equipamento',
    '/cadastros/turno': 'Turnos',
    '/cadastros/tipo-defeito': 'Tipos de Defeito',
    '/cadastros/motivo-parada': 'Motivos de Parada',
    '/cadastros/familia-liga': 'Famílias de Liga',
    '/cadastros/familia-liga-compatibilidade': 'Compatibilidade de Ligas',
    '/cadastros/usuarios': 'Usuários',
    '/cadastros/produto': 'Produtos',
    '/cadastros/insumo': 'Insumos',
    '/cadastros/equipamento': 'Equipamentos',
    '/cadastros/operador': 'Operadores',
    '/cadastros/roteiro-producao': 'Roteiros de Produção',
    '/cadastros/lista-materiais': 'Listas de Materiais',
    '/cadastros/operacao-roteiro': 'Operações de Roteiro',
    '/cadastros/produto-regra': 'Regras de Produto',
    '/cadastros/equip-atributo': 'Atributos de Equipamento',
    '/cadastros/lista-materiais-item': 'Itens de Lista de Materiais',
    '/cadastros/parametro-qualidade': 'Parâmetros de Qualidade',
    '/producao/sequenciador': 'Sequenciador de Produção',
    '/producao/dashboard-oee': 'Dashboard OEE & Indicadores',
    '/producao/calendario': 'Calendário de Produção',
    '/execucao/ordem-venda': 'Ordens de Venda',
    '/execucao/ordem-producao': 'Ordens de Produção',
    '/execucao/op-ov-link': 'Vínculo OP × OV',
    '/execucao/op-operacao': 'Operações da OP',
    '/execucao/apontamento': 'Apontamentos',
    '/execucao/parada-producao': 'Paradas de Produção',
    '/execucao/estoque-producao': 'Estoque de Produção',
    '/execucao/explosao': 'Explosão OV → OP',
    '/execucao/apontamento-totem': 'Apontamento de Produção (Totem)',
    '/configuracoes': 'Configurações',
    '/ajuda': 'Ajuda & Documentação',
  };

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateTime();
    this.interval = setInterval(() => this.updateTime(), 1000);

    this.sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => {
        this.currentPageTitle = this.titleMap[e.urlAfterRedirects] ?? '';
      });

    this.currentPageTitle = this.titleMap[this.router.url] ?? '';
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
    this.sub?.unsubscribe();
  }

  private updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
}
