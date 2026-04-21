import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'producao/gantt', pathMatch: 'full' },
  {
    path: 'cadastros',
    children: [
      { path: 'unidade-medida', loadComponent: () => import('./features/cadastros/unidade-medida/unidade-medida.component').then(m => m.UnidadeMedidaComponent) },
      { path: 'tipo-produto', loadComponent: () => import('./features/cadastros/tipo-produto/tipo-produto.component').then(m => m.TipoProdutoComponent) },
      { path: 'tipo-equipamento', loadComponent: () => import('./features/cadastros/tipo-equipamento/tipo-equipamento.component').then(m => m.TipoEquipamentoComponent) },
      { path: 'turno', loadComponent: () => import('./features/cadastros/turno/turno.component').then(m => m.TurnoComponent) },
      { path: 'tipo-defeito', loadComponent: () => import('./features/cadastros/tipo-defeito/tipo-defeito.component').then(m => m.TipoDefeitoComponent) },
      { path: 'motivo-parada', loadComponent: () => import('./features/cadastros/motivo-parada/motivo-parada.component').then(m => m.MotivoParadaComponent) },
      { path: 'familia-liga', loadComponent: () => import('./features/cadastros/familia-liga/familia-liga.component').then(m => m.FamiliaLigaComponent) },
      { path: 'familia-liga-compatibilidade', loadComponent: () => import('./features/cadastros/familia-liga-compatibilidade/familia-liga-compatibilidade.component').then(m => m.FamiliaLigaCompatibilidadeComponent) },
      { path: 'usuarios', loadComponent: () => import('./features/cadastros/usuarios/usuario.component').then(m => m.UsuarioComponent) },
      { path: 'produto', loadComponent: () => import('./features/cadastros/produto/produto.component').then(m => m.ProdutoComponent) },
      { path: 'insumo', loadComponent: () => import('./features/cadastros/insumo/insumo.component').then(m => m.InsumoComponent) },
      { path: 'equipamento', loadComponent: () => import('./features/cadastros/equipamento/equipamento.component').then(m => m.EquipamentoComponent) },
      { path: 'operador', loadComponent: () => import('./features/cadastros/operador/operador.component').then(m => m.OperadorComponent) },
      { path: 'roteiro-producao', loadComponent: () => import('./features/cadastros/roteiro-producao/roteiro-producao.component').then(m => m.RoteiroProducaoComponent) },
      { path: 'lista-materiais', loadComponent: () => import('./features/cadastros/lista-materiais/lista-materiais.component').then(m => m.ListaMateriaisComponent) },
      { path: 'operacao-roteiro', loadComponent: () => import('./features/cadastros/operacao-roteiro/operacao-roteiro.component').then(m => m.OperacaoRoteiroComponent) },
      { path: 'produto-regra', loadComponent: () => import('./features/cadastros/produto-regra/produto-regra.component').then(m => m.ProdutoRegraComponent) },
      { path: 'equip-atributo', loadComponent: () => import('./features/cadastros/equip-atributo/equip-atributo.component').then(m => m.EquipAtributoComponent) },
      { path: 'lista-materiais-item', loadComponent: () => import('./features/cadastros/lista-materiais-item/lista-materiais-item.component').then(m => m.ListaMateriaisItemComponent) },
      { path: 'parametro-qualidade', loadComponent: () => import('./features/cadastros/parametro-qualidade/parametro-qualidade.component').then(m => m.ParametroQualidadeComponent) },
    ]
  },
  {
    path: 'producao',
    children: [
      { path: 'gantt', loadComponent: () => import('./features/producao/gantt/gantt.component').then(m => m.GanttComponent) },
      { path: 'sequenciador', loadComponent: () => import('./features/producao/sequenciador/sequenciador.component').then(m => m.SequenciadorComponent) },
      { path: 'dashboard-oee', loadComponent: () => import('./features/producao/dashboard-oee/dashboard-oee.component').then(m => m.DashboardOeeComponent) },
      { path: 'calendario', loadComponent: () => import('./features/producao/calendario-producao/calendario-producao.component').then(m => m.CalendarioProducaoComponent) },
    ]
  },
  {
    path: 'execucao',
    children: [
      { path: 'ordem-venda', loadComponent: () => import('./features/execucao/ordem-venda/ordem-venda.component').then(m => m.OrdemVendaComponent) },
      { path: 'ordem-producao', loadComponent: () => import('./features/execucao/ordem-producao/ordem-producao.component').then(m => m.OrdemProducaoComponent) },
      { path: 'op-ov-link', loadComponent: () => import('./features/execucao/op-ov-link/op-ov-link.component').then(m => m.OpOrdemVendaLinkComponent) },
      { path: 'op-operacao', loadComponent: () => import('./features/execucao/op-operacao/op-operacao.component').then(m => m.OpOperacaoComponent) },
      { path: 'apontamento', loadComponent: () => import('./features/execucao/apontamento/apontamento.component').then(m => m.ApontamentoComponent) },
      { path: 'parada-producao', loadComponent: () => import('./features/execucao/parada-producao/parada-producao.component').then(m => m.ParadaProducaoComponent) },
      { path: 'estoque-producao', loadComponent: () => import('./features/execucao/estoque-producao/estoque-producao.component').then(m => m.EstoqueProducaoComponent) },
      { path: 'explosao', loadComponent: () => import('./features/execucao/explosao/explosao.component').then(m => m.ExplosaoComponent) },
      { path: 'apontamento-totem', loadComponent: () => import('./features/execucao/apontamento-totem/apontamento-totem.component').then(m => m.ApontamentoTotemComponent) },
    ]
  },
  {
    path: 'configuracoes',
    loadComponent: () => import('./features/configuracoes/configuracoes.component').then(m => m.ConfiguracoesComponent)
  },
  {
    path: 'ajuda',
    loadComponent: () => import('./features/ajuda/ajuda.component').then(m => m.AjudaComponent)
  },
  { path: '**', redirectTo: 'producao/gantt' }
];
