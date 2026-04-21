/**
 * Conteúdo de documentação para cada seção da Ajuda.
 * Chaves correspondem ao `id` de cada HelpSection.
 */
export const HELP_CONTENT: Record<string, string> = {

  // ════════════════════════════════════════════════════════
  // CADASTROS
  // ════════════════════════════════════════════════════════

  'unidade-medida': `
    <h3>O que é</h3>
    <p>Cadastro base de unidades de medida utilizadas em todo o sistema — produtos, insumos e parâmetros de qualidade.
       É o <strong>primeiro cadastro obrigatório</strong>, pois outras entidades dependem dele.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Sigla</td><td>Texto (10)</td><td>Sim</td><td>Abreviação da unidade. Ex: KG, TON, UN, M, L</td></tr>
        <tr><td>Descrição</td><td>Texto (60)</td><td>Sim</td><td>Nome completo. Ex: Quilograma, Tonelada</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Apenas unidades ativas aparecem em combos de seleção</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>A sigla deve ser <strong>única</strong> no sistema.</li>
      <li>Não é possível inativar uma unidade de medida que esteja vinculada a produtos ou insumos ativos.</li>
      <li>Valores típicos para siderurgia: <code>KG</code> (quilograma), <code>TON</code> (tonelada), <code>UN</code> (unidade), <code>M</code> (metro), <code>L</code> (litro).</li>
    </ul>

    <h3>Como Usar</h3>
    <ol>
      <li>Acesse <strong>Cadastros → Unidade de Medida</strong> no menu lateral.</li>
      <li>Clique em <strong>+ Novo</strong> para criar uma unidade.</li>
      <li>Preencha sigla e descrição e salve.</li>
      <li>Para editar, clique no ícone de edição na linha da tabela.</li>
    </ol>
  `,

  'tipo-produto': `
    <h3>O que é</h3>
    <p>Classificação dos tipos de produto siderúrgico. Define a natureza do produto acabado
       (lingote, laminado, trefilado, forjado etc.).</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (20)</td><td>Sim</td><td>Código alfanumérico único. Ex: ABO, LAQ</td></tr>
        <tr><td>Descrição</td><td>Texto (100)</td><td>Sim</td><td>Nome descritivo do tipo</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>O código deve ser <strong>único</strong>.</li>
      <li>Cada produto será vinculado a exatamente um tipo de produto.</li>
      <li>Tipos padrão sugeridos: <code>ABO</code> (Aço Bruto/Lingote), <code>LAQ</code> (Laminado a Quente), <code>LAF</code> (Laminado a Frio), <code>TRE</code> (Trefilado), <code>FOR</code> (Forjado).</li>
    </ul>

    <h3>Como Usar</h3>
    <ol>
      <li>Acesse <strong>Cadastros → Tipo de Produto</strong>.</li>
      <li>Cadastre os tipos antes de criar produtos, pois é campo obrigatório no cadastro de produto.</li>
    </ol>
  `,

  'tipo-equipamento': `
    <h3>O que é</h3>
    <p>Categorias de máquinas e recursos produtivos da fábrica. Utilizado no cadastro
       de equipamentos e nas operações do roteiro de produção.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (20)</td><td>Sim</td><td>Código alfanumérico único. Ex: FEA, LAM</td></tr>
        <tr><td>Descrição</td><td>Texto (100)</td><td>Sim</td><td>Nome do tipo de equipamento</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>Cada equipamento pertence a exatamente um tipo.</li>
      <li>O tipo de equipamento é usado nas operações do roteiro para definir <strong>qual recurso</strong> executa cada etapa.</li>
      <li>Tipos comuns: <code>FEA</code> (Forno Elétrico a Arco), <code>FPA</code> (Forno Panela), <code>LIC</code> (Lingotamento Contínuo), <code>LAM</code> (Laminador), <code>TTR</code> (Tratamento Térmico).</li>
    </ul>
  `,

  'turno': `
    <h3>O que é</h3>
    <p>Horários de trabalho da operação. A siderurgia opera tipicamente em regime contínuo
       (24h) com três turnos. Os turnos são usados nos apontamentos e no cálculo de horas disponíveis
       para o OEE.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (20)</td><td>Sim</td><td>Identificação do turno. Ex: MANHA, TARDE, NOITE</td></tr>
        <tr><td>Descrição</td><td>Texto (80)</td><td>Sim</td><td>Nome descritivo</td></tr>
        <tr><td>Hora Início</td><td>Hora</td><td>Sim</td><td>Início do turno (HH:mm)</td></tr>
        <tr><td>Hora Fim</td><td>Hora</td><td>Sim</td><td>Fim do turno (HH:mm)</td></tr>
        <tr><td>Horas Disponíveis</td><td>Decimal</td><td>Sim</td><td>Horas produtivas descontando intervalo. Usado no cálculo de OEE</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>O turno noturno pode cruzar a meia-noite (hora_fim &lt; hora_inicio).</li>
      <li><strong>Horas Disponíveis</strong> = duração total menos intervalo de refeição. Esse valor alimenta o <em>denominador</em> do cálculo de Disponibilidade OEE.</li>
      <li>Cada operador pode ter um turno padrão vinculado.</li>
    </ul>

    <h3>Exemplo Típico</h3>
    <table>
      <thead><tr><th>Turno</th><th>Início</th><th>Fim</th><th>Horas Disp.</th></tr></thead>
      <tbody>
        <tr><td>Manhã</td><td>06:00</td><td>14:00</td><td>7,5h</td></tr>
        <tr><td>Tarde</td><td>14:00</td><td>22:00</td><td>7,5h</td></tr>
        <tr><td>Noite</td><td>22:00</td><td>06:00</td><td>7,0h</td></tr>
      </tbody>
    </table>
  `,

  'tipo-defeito': `
    <h3>O que é</h3>
    <p>Classificação de defeitos e não-conformidades da produção. Cada apontamento com
       produção rejeitada referencia um tipo de defeito.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (20)</td><td>Sim</td><td>Código do defeito. Ex: SEG, TRI</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Nome descritivo</td></tr>
        <tr><td>Classificação</td><td>Seleção</td><td>Sim</td><td><code>REFUGO</code> (perda total) ou <code>RETRABALHO</code> (pode ser corrigido)</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>A classificação impacta diretamente o índice <strong>Qualidade</strong> do OEE.</li>
      <li><code>REFUGO</code>: material descartado — impacta 100% no índice de Qualidade.</li>
      <li><code>RETRABALHO</code>: material que retorna ao processo — impacta parcialmente.</li>
    </ul>

    <h3>Exemplos</h3>
    <ul>
      <li><strong>SEG</strong> — Segregação central (REFUGO)</li>
      <li><strong>TRI</strong> — Trinca superficial (REFUGO)</li>
      <li><strong>INC</strong> — Inclusão não-metálica (REFUGO)</li>
      <li><strong>QUI</strong> — Composição química fora de especificação (RETRABALHO)</li>
      <li><strong>DIM</strong> — Dimensional fora de spec (RETRABALHO)</li>
    </ul>
  `,

  'motivo-parada': `
    <h3>O que é</h3>
    <p>Classificação de motivos de parada de equipamento. Cada parada registrada é vinculada
       a um motivo, que por sua vez possui uma <strong>categoria OEE</strong> que determina
       o impacto nos indicadores.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (20)</td><td>Sim</td><td>Código único do motivo</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Nome descritivo</td></tr>
        <tr><td>Categoria OEE</td><td>Seleção</td><td>Sim</td><td><code>DISPONIBILIDADE</code>, <code>DESEMPENHO</code> ou <code>PLANEJADA</code></td></tr>
        <tr><td>Impacta OEE</td><td>Sim/Não</td><td>Sim</td><td>Se marcado, essa parada entra no cálculo OEE. Paradas planejadas tipicamente NÃO impactam</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Categorias OEE</h3>
    <table>
      <thead><tr><th>Categoria</th><th>Impacto</th><th>Exemplo</th></tr></thead>
      <tbody>
        <tr><td><code>DISPONIBILIDADE</code></td><td>Reduz tempo disponível</td><td>Falha elétrica, falta de sucata, troca de eletrodo</td></tr>
        <tr><td><code>DESEMPENHO</code></td><td>Reduz velocidade/ritmo</td><td>Tap-to-tap alto, alimentação lenta</td></tr>
        <tr><td><code>PLANEJADA</code></td><td>Não impacta OEE</td><td>Manutenção preventiva, refeição, revestimento refratário</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>Paradas com <code>impacta_oee = true</code> alimentam o Pareto de paradas no Dashboard OEE.</li>
      <li>Paradas de <code>DISPONIBILIDADE</code> reduzem o numerador de Disponibilidade = (Tempo disponível − Paradas) / Tempo disponível.</li>
      <li>Paradas de <code>DESEMPENHO</code> são consideradas micro-paradas que reduzem o ritmo.</li>
    </ul>
  `,

  'familia-liga': `
    <h3>O que é</h3>
    <p>Agrupamento metalúrgico de produtos por família de liga. Define o custo de setup
       na troca de família e se é possível fundir produtos em <strong>campaign</strong>
       (mesma corrida com múltiplas OVs da mesma família).</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (20)</td><td>Sim</td><td>Código da família. Ex: ACO_C, ACO_I</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Nome da família de liga</td></tr>
        <tr><td>Setup Troca (min)</td><td>Decimal</td><td>Sim</td><td>Tempo de setup padrão ao trocar PARA esta família</td></tr>
        <tr><td>Permite Campaign</td><td>Sim/Não</td><td>Sim</td><td>Se true, a explosão pode agrupar OVs da mesma família em uma OP</td></tr>
        <tr><td>Ordem Sequência Preferencial</td><td>Inteiro</td><td>Não</td><td>Ordem sugerida pelo sequenciador para minimizar setup</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>O <strong>Sequenciador</strong> usa a ordem de sequência preferencial para sugerir a melhor sequência de corridas.</li>
      <li>Quando <code>permite_campaign = true</code>, a <strong>Explosão</strong> pode combinar múltiplas OVs da mesma família em uma única Ordem de Produção.</li>
      <li>O custo de transição entre famílias é definido na tela de <strong>Compatibilidade de Famílias</strong>.</li>
    </ul>
  `,

  'compatibilidade': `
    <h3>O que é</h3>
    <p>Matriz de compatibilidade e custo de transição entre famílias de liga. Define o
       tempo de setup necessário para trocar de uma família para outra no equipamento,
       e se a transição é permitida.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Família De</td><td>Seleção</td><td>Sim</td><td>Família de origem (corrida anterior)</td></tr>
        <tr><td>Família Para</td><td>Seleção</td><td>Sim</td><td>Família de destino (próxima corrida)</td></tr>
        <tr><td>Setup (min)</td><td>Decimal</td><td>Sim</td><td>Tempo de setup para essa transição</td></tr>
        <tr><td>Permitido</td><td>Sim/Não</td><td>Sim</td><td>Se false, o sequenciador bloqueia essa transição</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>A relação <strong>não é simétrica</strong>: trocar de Aço Carbono → Inox pode ter custo diferente de Inox → Aço Carbono.</li>
      <li>Quando <code>permitido = false</code>, o Sequenciador <strong>não</strong> coloca essas famílias em sequência.</li>
      <li>O setup informado aqui é somado ao setup da operação no cálculo de tempo total.</li>
      <li>O Sequenciador exibe o custo de transição entre OPs adjacentes no Kanban.</li>
    </ul>

    <h3>Exemplo</h3>
    <p>Aço Alta Liga → Aço Inoxidável: 360 min, <strong>NÃO permitido</strong> (risco de contaminação de Cromo no refratário).</p>
  `,

  'usuarios': `
    <h3>O que é</h3>
    <p>Cadastro de usuários do sistema. Utiliza login de rede (Active Directory) e define
       o perfil de acesso. Na versão POC, <strong>não há controle de login ativo</strong> —
       o cadastro serve como referência para identificação de criadores de registros.  </p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Login de Rede</td><td>Texto (60)</td><td>Sim</td><td>Login AD no formato DOMÍNIO\\usuário</td></tr>
        <tr><td>Nome Completo</td><td>Texto (150)</td><td>Sim</td><td>Nome para exibição</td></tr>
        <tr><td>E-mail</td><td>Texto (150)</td><td>Não</td><td>E-mail corporativo</td></tr>
        <tr><td>Perfil</td><td>Seleção</td><td>Sim</td><td><code>ADMIN</code>, <code>SUPERVISOR</code> ou <code>OPERADOR</code></td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de acesso</td></tr>
      </tbody>
    </table>

    <h3>Perfis</h3>
    <table>
      <thead><tr><th>Perfil</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td><code>ADMIN</code></td><td>Acesso total — configuração e administração</td></tr>
        <tr><td><code>SUPERVISOR</code></td><td>Gestão de produção — sequenciamento, explosão, relatórios</td></tr>
        <tr><td><code>OPERADOR</code></td><td>Apontamento e consulta — interface chão de fábrica</td></tr>
      </tbody>
    </table>
  `,

  'produto': `
    <h3>O que é</h3>
    <p>Cadastro mestre de produtos (ligas de aço). É a entidade central do MES Light,
       pois cada Ordem de Venda referencia um produto e a explosão usa as regras
       de lote e família definidas aqui.</p>

    <h3>Campos Principais</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (30)</td><td>Sim</td><td>Código único. Ex: ACO-1020-LQ</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Nome completo do produto</td></tr>
        <tr><td>Descrição Curta</td><td>Texto (60)</td><td>Não</td><td>Abreviação para telas compactas</td></tr>
        <tr><td>Tipo de Produto</td><td>Seleção</td><td>Sim</td><td>Ex: Laminado a Quente</td></tr>
        <tr><td>Família de Liga</td><td>Seleção</td><td>Sim</td><td>Ex: Aço Carbono</td></tr>
        <tr><td>Unidade</td><td>Seleção</td><td>Sim</td><td>Unidade de medida (geralmente KG)</td></tr>
      </tbody>
    </table>

    <h3>Política de Lote (inline)</h3>
    <table>
      <thead><tr><th>Campo</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Lote Mínimo (KG)</td><td>Peso mínimo para abrir uma OP. A explosão alerta se ficar abaixo</td></tr>
        <tr><td>Lote Máximo (KG)</td><td>Capacidade máxima do forno/equipamento. A explosão fragmenta se ultrapassar</td></tr>
        <tr><td>Lote Padrão (KG)</td><td>Tamanho ideal de corrida. Usado como sugestão pela explosão</td></tr>
        <tr><td>Lote Múltiplo (KG)</td><td>Quantidades múltiplas obrigatórias (opcional)</td></tr>
        <tr><td>Política de Resíduo</td><td><code>NOVA_OP</code> (cria OP extra), <code>ESTOQUE</code> (envia ao estoque) ou <code>DESCARTE</code></td></tr>
        <tr><td>Permite Campaign</td><td>Se true, OVs da mesma família podem ser agrupadas em uma OP</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>A <strong>explosão</strong> fragmenta a demanda em lotes usando: lote_padrao, lote_minimo, lote_maximo.</li>
      <li>Se a quantidade restante é menor que o lote mínimo, aplica-se a <code>politica_residuo</code>.</li>
      <li>O produto precisa ter um <strong>roteiro vigente</strong> e uma <strong>lista de materiais</strong> para ser explodido.</li>
    </ul>
  `,

  'insumo': `
    <h3>O que é</h3>
    <p>Cadastro de insumos e matérias-primas utilizados na produção siderúrgica.
       Vinculados à Lista de Materiais (BOM) de cada produto.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (30)</td><td>Sim</td><td>Código único. Ex: INS-SUC, INS-FEL</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Nome do insumo</td></tr>
        <tr><td>Tipo</td><td>Seleção</td><td>Sim</td><td><code>MATERIA_PRIMA</code> ou <code>INSUMO</code></td></tr>
        <tr><td>Unidade</td><td>Seleção</td><td>Sim</td><td>Unidade de medida do insumo</td></tr>
        <tr><td>Estoque Mínimo</td><td>Decimal</td><td>Não</td><td>Alerta quando abaixo deste nível</td></tr>
        <tr><td>Observações</td><td>Texto</td><td>Não</td><td>Notas adicionais</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Tipos de Insumo</h3>
    <ul>
      <li><code>MATERIA_PRIMA</code>: Material que compõe o produto final — sucata, ferro-ligas, níquel, cromo.</li>
      <li><code>INSUMO</code>: Material de consumo no processo — cal, eletrodo, refratário.</li>
    </ul>

    <h3>Exemplos Siderúrgicos</h3>
    <ul>
      <li>Sucata de aço (matéria-prima principal)</li>
      <li>FeSi — ferro-silício (liga)</li>
      <li>FeMn — ferro-manganês (liga)</li>
      <li>FeCr — ferro-cromo (liga para inox)</li>
      <li>Cal calcítica (escorificante)</li>
      <li>Eletrodo grafite 600mm (consumível do forno)</li>
    </ul>
  `,

  'equipamento': `
    <h3>O que é</h3>
    <p>Cadastro de máquinas e recursos produtivos. Cada equipamento pertence a um
       <strong>Tipo de Equipamento</strong> e pode ter <strong>atributos dinâmicos</strong>
       configuráveis (capacidade, potência etc.).</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Código</td><td>Texto (30)</td><td>Sim</td><td>Ex: FEA-01, LAM-02</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Nome do equipamento</td></tr>
        <tr><td>Tipo</td><td>Seleção</td><td>Sim</td><td>Tipo de equipamento (FK)</td></tr>
        <tr><td>Número de Série</td><td>Texto (60)</td><td>Não</td><td>Serial do fabricante</td></tr>
        <tr><td>Fabricante</td><td>Texto (100)</td><td>Não</td><td>Nome do fabricante</td></tr>
        <tr><td>Modelo</td><td>Texto (100)</td><td>Não</td><td>Modelo do equipamento</td></tr>
        <tr><td>Ano Fabricação</td><td>Inteiro</td><td>Não</td><td>Ano de fabricação</td></tr>
        <tr><td>Data Aquisição</td><td>Data</td><td>Não</td><td>Data de compra</td></tr>
        <tr><td>Observações</td><td>Texto</td><td>Não</td><td>Notas livres</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>Os equipamentos aparecem no <strong>Sequenciador</strong> como colunas do Kanban.</li>
      <li>No <strong>Gantt</strong>, as OPs são alocadas por equipamento.</li>
      <li>As paradas de produção são registradas por equipamento.</li>
      <li>Atributos dinâmicos (capacidade, potência) são gerenciados na tela <strong>Atributos de Equipamento</strong>.</li>
    </ul>
  `,

  'operador': `
    <h3>O que é</h3>
    <p>Cadastro de operadores do chão de fábrica. Vinculados a apontamentos
       e podem ter um turno padrão.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Matrícula</td><td>Texto (30)</td><td>Sim</td><td>Matrícula funcional. Ex: OP-001</td></tr>
        <tr><td>Nome</td><td>Texto (150)</td><td>Sim</td><td>Nome do operador</td></tr>
        <tr><td>Turno Padrão</td><td>Seleção</td><td>Não</td><td>Turno habitual do operador</td></tr>
        <tr><td>Função</td><td>Texto (80)</td><td>Não</td><td>Ex: Fundidor, Lingotador, Laminador</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>O operador é selecionado no <strong>Apontamento Totem</strong> via teclado numérico (matrícula).</li>
      <li>Operações do roteiro marcadas como <code>requer_operador = true</code> exigem a informação do operador no apontamento.</li>
    </ul>
  `,

  'roteiro-producao': `
    <h3>O que é</h3>
    <p>Define a sequência de etapas do processo produtivo para cada produto.
       Cada produto pode ter múltiplas versões de roteiro, mas apenas uma é
       <strong>vigente</strong> por vez.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Produto</td><td>Seleção</td><td>Sim</td><td>Produto dono do roteiro</td></tr>
        <tr><td>Versão</td><td>Inteiro</td><td>Sim</td><td>Número da versão (default: 1)</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Não</td><td>Descrição do roteiro</td></tr>
        <tr><td>Vigente</td><td>Sim/Não</td><td>Sim</td><td>Se é a versão ativa para novas OPs</td></tr>
        <tr><td>Data Vigência</td><td>Data</td><td>Não</td><td>Data de início da vigência</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>Ao criar uma nova OP (explosão), as operações do roteiro vigente são <strong>copiadas</strong> como snapshot para a OP.</li>
      <li>Somente <strong>um roteiro</strong> pode estar vigente por produto.</li>
      <li>As operações são gerenciadas na tela <strong>Operações do Roteiro</strong>.</li>
    </ul>

    <h3>Fluxo Típico de Roteiro Siderúrgico</h3>
    <ol>
      <li>Fusão em Forno Elétrico a Arco (FEA)</li>
      <li>Refino em Forno Panela (FPA)</li>
      <li>Lingotamento Contínuo (LIC)</li>
      <li>Laminação a Quente (LAM) ou Tratamento Térmico (TTR)</li>
    </ol>
  `,

  'lista-materiais': `
    <h3>O que é</h3>
    <p>Bill of Materials (BOM) — lista de insumos e matérias-primas necessários
       para produzir uma quantidade base do produto. Versionada e com flag de vigência.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Produto</td><td>Seleção</td><td>Sim</td><td>Produto dono da BOM</td></tr>
        <tr><td>Versão</td><td>Inteiro</td><td>Sim</td><td>Número da versão</td></tr>
        <tr><td>Vigente</td><td>Sim/Não</td><td>Sim</td><td>Se é a BOM ativa para cálculos</td></tr>
        <tr><td>Quantidade Base</td><td>Decimal</td><td>Sim</td><td>Quantidade de referência em KG (geralmente 1000 = 1 tonelada)</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>Uma BOM com <code>quantidade_base = 1000</code> significa que os itens estão proporcionais a 1 tonelada.</li>
      <li>Os itens da BOM são gerenciados na tela <strong>Itens da Lista de Materiais</strong>.</li>
      <li>Somente uma versão pode estar vigente por produto.</li>
    </ul>
  `,

  'operacao-roteiro': `
    <h3>O que é</h3>
    <p>Detalhe de cada operação (etapa) dentro de um roteiro de produção.
       Define sequência, tempos, tipo de equipamento necessário e se requer operador.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Roteiro</td><td>Seleção</td><td>Sim</td><td>Roteiro pai</td></tr>
        <tr><td>Sequência</td><td>Inteiro</td><td>Sim</td><td>Ordem de execução (10, 20, 30...)</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Nome da operação</td></tr>
        <tr><td>Tipo Equipamento</td><td>Seleção</td><td>Não</td><td>Qual tipo de recurso executa essa etapa</td></tr>
        <tr><td>Tempo Setup (min)</td><td>Decimal</td><td>Não</td><td>Tempo de preparação</td></tr>
        <tr><td>Tempo Ciclo (min)</td><td>Decimal</td><td>Sim</td><td>Tempo de processamento por unidade/corrida</td></tr>
        <tr><td>Requer Operador</td><td>Sim/Não</td><td>Não</td><td>Se o apontamento exige operador</td></tr>
        <tr><td>Instruções</td><td>Texto</td><td>Não</td><td>Instruções de trabalho</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>A numeração por dezenas (10, 20, 30) permite inserir operações intermediárias posteriormente.</li>
      <li>O <strong>tempo_ciclo</strong> é usado no cálculo de Desempenho do OEE.</li>
      <li>O <strong>tipo de equipamento</strong> determina em quais máquinas essa operação pode ser executada.</li>
      <li>Parâmetros de qualidade são vinculados a operações específicas.</li>
    </ul>
  `,

  'produto-regra': `
    <h3>O que é</h3>
    <p>Regras parametrizáveis por produto, aplicáveis na explosão de OVs ou
       no apontamento. Permitem validações customizáveis sem alterar código.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Produto</td><td>Seleção</td><td>Sim</td><td>Produto ao qual a regra se aplica</td></tr>
        <tr><td>Tipo Regra</td><td>Texto (40)</td><td>Sim</td><td>Ex: LOTE, COMPOSICAO, TRATAMENTO</td></tr>
        <tr><td>Parâmetro</td><td>Texto (80)</td><td>Sim</td><td>Nome do parâmetro controlado</td></tr>
        <tr><td>Valor Mín / Máx / Nominal</td><td>Decimal</td><td>Não</td><td>Faixa de valores aceitáveis</td></tr>
        <tr><td>Unidade</td><td>Texto (20)</td><td>Não</td><td>Unidade do parâmetro</td></tr>
        <tr><td>Aplicar Em</td><td>Seleção</td><td>Sim</td><td><code>EXPLOSAO</code> ou <code>QUALIDADE</code></td></tr>
        <tr><td>Ação Violação</td><td>Seleção</td><td>Sim</td><td><code>ALERTAR</code> ou <code>BLOQUEAR</code></td></tr>
        <tr><td>Mensagem</td><td>Texto (255)</td><td>Não</td><td>Mensagem exibida ao violar a regra</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de ativação</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li><code>ALERTAR</code>: exibe warning mas permite prosseguir.</li>
      <li><code>BLOQUEAR</code>: impede a operação até a correção.</li>
    </ul>
  `,

  'equip-atributo': `
    <h3>O que é</h3>
    <p>Atributos dinâmicos associados a equipamentos (chave-valor). Permite armazenar
       informações técnicas como capacidade, potência, velocidade sem alterar estrutura do banco.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Equipamento</td><td>Seleção</td><td>Sim</td><td>Equipamento pai</td></tr>
        <tr><td>Atributo</td><td>Texto (80)</td><td>Sim</td><td>Nome do atributo. Ex: Capacidade, Potência</td></tr>
        <tr><td>Valor</td><td>Texto (200)</td><td>Sim</td><td>Valor do atributo. Ex: 80 ton/corrida, 85 MVA</td></tr>
      </tbody>
    </table>

    <h3>Exemplos</h3>
    <table>
      <thead><tr><th>Equipamento</th><th>Atributo</th><th>Valor</th></tr></thead>
      <tbody>
        <tr><td>FEA-01</td><td>Capacidade</td><td>80 ton/corrida</td></tr>
        <tr><td>FEA-01</td><td>Potência</td><td>85 MVA</td></tr>
        <tr><td>LIC-01</td><td>Num Veios</td><td>4</td></tr>
        <tr><td>TTR-01</td><td>Temperatura Máx</td><td>1200 °C</td></tr>
      </tbody>
    </table>
  `,

  'lista-materiais-item': `
    <h3>O que é</h3>
    <p>Itens que compõem uma Lista de Materiais (BOM). Cada item vincula um insumo
       ao produto com quantidade proporcional à quantidade base da BOM.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Lista de Materiais</td><td>Seleção</td><td>Sim</td><td>BOM pai</td></tr>
        <tr><td>Insumo</td><td>Seleção</td><td>Sim</td><td>Insumo consumido</td></tr>
        <tr><td>Quantidade</td><td>Decimal</td><td>Sim</td><td>Quantidade por unidade base (ex: kg por tonelada)</td></tr>
        <tr><td>Percentual Perda</td><td>Decimal</td><td>Não</td><td>Fator de perda esperado (%)</td></tr>
        <tr><td>Operação</td><td>Seleção</td><td>Não</td><td>Em qual operação do roteiro o insumo é consumido</td></tr>
        <tr><td>Observações</td><td>Texto (200)</td><td>Não</td><td>Notas adicionais</td></tr>
      </tbody>
    </table>

    <h3>Cálculo de Consumo</h3>
    <p>Consumo real = <code>(quantidade × peso_corrida / quantidade_base) × (1 + percentual_perda/100)</code></p>

    <h3>Exemplo para SAE 1020 (base 1000 kg)</h3>
    <table>
      <thead><tr><th>Insumo</th><th>Qtde/ton</th><th>Perda</th><th>Operação</th></tr></thead>
      <tbody>
        <tr><td>Sucata de Aço</td><td>1100 kg</td><td>5%</td><td>Fusão</td></tr>
        <tr><td>FeSi</td><td>8 kg</td><td>2%</td><td>Refino</td></tr>
        <tr><td>FeMn</td><td>12 kg</td><td>2%</td><td>Refino</td></tr>
        <tr><td>Cal Calcítica</td><td>45 kg</td><td>—</td><td>Fusão</td></tr>
      </tbody>
    </table>
  `,

  'parametro-qualidade': `
    <h3>O que é</h3>
    <p>Parâmetros de qualidade vinculados a operações do roteiro. Definem as especificações
       que devem ser verificadas/registradas durante o apontamento de cada etapa.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Operação</td><td>Seleção</td><td>Sim</td><td>Operação do roteiro à qual o parâmetro é vinculado</td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Nome do parâmetro. Ex: Temperatura de Vazamento</td></tr>
        <tr><td>Tipo Valor</td><td>Seleção</td><td>Sim</td><td><code>NUMERICO</code>, <code>TEXTO</code> ou <code>LISTA</code></td></tr>
        <tr><td>Valor Mín / Máx / Nominal</td><td>Decimal</td><td>Não</td><td>Faixa aceitável (para numéricos)</td></tr>
        <tr><td>Unidade</td><td>Texto (20)</td><td>Não</td><td>Ex: °C, %, HB</td></tr>
        <tr><td>Opções Lista</td><td>Texto</td><td>Não</td><td>Opções separadas por vírgula (para tipo LISTA)</td></tr>
        <tr><td>Obrigatório</td><td>Sim/Não</td><td>Sim</td><td>Se é obrigatório informar no apontamento</td></tr>
        <tr><td>Ativo</td><td>Sim/Não</td><td>Sim</td><td>Controle de visibilidade</td></tr>
      </tbody>
    </table>

    <h3>Exemplos Siderúrgicos</h3>
    <table>
      <thead><tr><th>Operação</th><th>Parâmetro</th><th>Faixa</th><th>Unidade</th></tr></thead>
      <tbody>
        <tr><td>Fusão</td><td>Temperatura de Vazamento</td><td>1580 – 1620</td><td>°C</td></tr>
        <tr><td>Fusão</td><td>Teor de Carbono</td><td>0,18 – 0,23</td><td>%</td></tr>
        <tr><td>Refino</td><td>Teor de Cromo (inox)</td><td>18,0 – 20,0</td><td>%</td></tr>
      </tbody>
    </table>
  `,

  // ════════════════════════════════════════════════════════
  // PRODUÇÃO
  // ════════════════════════════════════════════════════════

  'gantt': `
    <h3>O que é</h3>
    <p>Tela principal (<strong>Home</strong>) do MES Light. Exibe o cronograma de produção
       em formato Gantt com barras CSS coloridas por status. Mostra todas as OPs com
       suas datas de início e fim programados.</p>

    <h3>Elementos do Gantt</h3>
    <table>
      <thead><tr><th>Elemento</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Eixo Y (linhas)</td><td>Equipamentos ativos</td></tr>
        <tr><td>Eixo X (colunas)</td><td>Linha do tempo (dias/turnos)</td></tr>
        <tr><td>Barras</td><td>Ordens de Produção posicionadas por período</td></tr>
        <tr><td>Cores</td><td>Status da OP (Planejada, Em Execução, Concluída etc.)</td></tr>
      </tbody>
    </table>

    <h3>Legenda de Cores</h3>
    <table>
      <thead><tr><th>Cor</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td style="color:#3b82f6">■ Azul</td><td>PLANEJADA</td></tr>
        <tr><td style="color:#f59e0b">■ Âmbar</td><td>EM_EXECUCAO</td></tr>
        <tr><td style="color:#10b981">■ Verde</td><td>CONCLUIDA</td></tr>
        <tr><td style="color:#ef4444">■ Vermelho</td><td>CANCELADA</td></tr>
        <tr><td style="color:#8b5cf6">■ Roxo</td><td>PARCIAL</td></tr>
      </tbody>
    </table>

    <h3>Interações</h3>
    <ul>
      <li>Passar o mouse sobre uma barra exibe tooltip com detalhes da OP.</li>
      <li>Clicar na barra abre os detalhes da OP.</li>
      <li>Filtros por período, equipamento e status no topo.</li>
    </ul>
  `,

  'sequenciador': `
    <h3>O que é</h3>
    <p>Visualização Kanban das OPs por equipamento, focado na <strong>sequência ótima</strong>
       de produção com base nas famílias de liga e custo de transição.</p>

    <h3>Layout</h3>
    <table>
      <thead><tr><th>Elemento</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Colunas</td><td>Um equipamento por coluna</td></tr>
        <tr><td>Cards</td><td>OPs ordenadas por sequência sugerida</td></tr>
        <tr><td>Badge de transição</td><td>Tempo de setup entre OPs adjacentes de famílias diferentes</td></tr>
        <tr><td>Painel de filtros</td><td>Data, família, status</td></tr>
      </tbody>
    </table>

    <h3>Lógica de Sequenciamento</h3>
    <ul>
      <li>O sequenciador agrupa OPs da <strong>mesma família de liga</strong> para minimizar trocas.</li>
      <li>Quando há troca de família, exibe o <strong>custo de transição</strong> da matriz de compatibilidade.</li>
      <li>Transições <strong>não permitidas</strong> (compatibilidade = false) são bloqueadas e exibidas em vermelho.</li>
      <li>A <strong>ordem de sequência preferencial</strong> da família é sugerida como base.</li>
    </ul>

    <h3>Indicadores</h3>
    <ul>
      <li><strong>Setup total</strong>: soma de todos os tempos de transição no período.</li>
      <li><strong>Carga por equipamento</strong>: horas alocadas vs. horas disponíveis.</li>
    </ul>
  `,

  'dashboard-oee': `
    <h3>O que é</h3>
    <p>Dashboard com indicadores de <strong>OEE — Overall Equipment Effectiveness</strong>.
       Exibe os três pilares (Disponibilidade, Desempenho, Qualidade) e análises complementares.</p>

    <h3>Fórmula OEE</h3>
    <p><code>OEE = Disponibilidade × Desempenho × Qualidade</code></p>

    <h3>Pilares</h3>
    <table>
      <thead><tr><th>Pilar</th><th>Fórmula</th><th>Fonte</th></tr></thead>
      <tbody>
        <tr><td><strong>Disponibilidade</strong></td><td>(Tempo planejado − Paradas) / Tempo planejado</td><td>Turnos + Paradas registradas</td></tr>
        <tr><td><strong>Desempenho</strong></td><td>Produção real / Produção teórica no tempo</td><td>Apontamentos + Tempo ciclo do roteiro</td></tr>
        <tr><td><strong>Qualidade</strong></td><td>Produção boa / Produção total</td><td>Apontamentos (bom vs. refugo)</td></tr>
      </tbody>
    </table>

    <h3>Componentes Visuais</h3>
    <ul>
      <li><strong>Gauge OEE</strong>: indicador principal com as 3 barras sobrepostas.</li>
      <li><strong>Pareto de Paradas</strong>: gráfico de barras ordenado por frequência/duração dos motivos de parada.</li>
      <li><strong>Produção por Turno</strong>: barras comparativas Manhã × Tarde × Noite.</li>
      <li><strong>Tendência</strong>: linha temporal do OEE nos últimos dias.</li>
    </ul>

    <h3>Filtros</h3>
    <ul>
      <li>Período (data início / fim)</li>
      <li>Equipamento</li>
      <li>Turno</li>
    </ul>

    <h3>Metas de Referência (World Class)</h3>
    <table>
      <thead><tr><th>Indicador</th><th>Meta</th></tr></thead>
      <tbody>
        <tr><td>Disponibilidade</td><td>≥ 90%</td></tr>
        <tr><td>Desempenho</td><td>≥ 95%</td></tr>
        <tr><td>Qualidade</td><td>≥ 99%</td></tr>
        <tr><td>OEE Total</td><td>≥ 85%</td></tr>
      </tbody>
    </table>
  `,

  'calendario': `
    <h3>O que é</h3>
    <p>Calendário de produção para registrar dias úteis, feriados, manutenções programadas
       e paradas planejadas. Alimenta o cálculo de <strong>tempo disponível</strong> do OEE.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Data</td><td>Data</td><td>Sim</td><td>Dia do calendário</td></tr>
        <tr><td>Tipo</td><td>Seleção</td><td>Sim</td><td><code>PRODUCAO</code>, <code>MANUTENCAO</code>, <code>FERIADO</code></td></tr>
        <tr><td>Descrição</td><td>Texto (150)</td><td>Sim</td><td>Detalhamento do evento</td></tr>
        <tr><td>Equipamento</td><td>Seleção</td><td>Não</td><td>Se vazio, aplica a todos. Se preenchido, só ao equipamento</td></tr>
        <tr><td>Hora Início / Fim</td><td>Hora</td><td>Não</td><td>Período específico (para manutenções parciais)</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>Dias do tipo <code>PRODUCAO</code> são contados como disponíveis.</li>
      <li>Dias com <code>FERIADO</code> ou <code>MANUTENCAO</code> reduzem a capacidade.</li>
      <li>Manutenção por equipamento específico reduz apenas a capacidade daquele recurso.</li>
    </ul>
  `,

  // ════════════════════════════════════════════════════════
  // EXECUÇÃO
  // ════════════════════════════════════════════════════════

  'ordem-venda': `
    <h3>O que é</h3>
    <p>Pedidos comerciais do cliente. Cada OV solicita uma quantidade em KG de um
       produto específico com data de entrega. A OV é o ponto de partida para a
       <strong>Explosão</strong> de Ordens de Produção.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Número</td><td>Texto (30)</td><td>Sim</td><td>Número da OV. Ex: OV-2025-001</td></tr>
        <tr><td>Produto</td><td>Seleção</td><td>Sim</td><td>Liga de aço solicitada</td></tr>
        <tr><td>Quantidade (KG)</td><td>Decimal</td><td>Sim</td><td>Peso total do pedido</td></tr>
        <tr><td>Cliente</td><td>Texto (200)</td><td>Sim</td><td>Razão social do cliente</td></tr>
        <tr><td>CNPJ</td><td>Texto (20)</td><td>Não</td><td>CNPJ do cliente</td></tr>
        <tr><td>Referência Cliente</td><td>Texto (80)</td><td>Não</td><td>Código do pedido no sistema do cliente</td></tr>
        <tr><td>Data Emissão</td><td>Data</td><td>Sim</td><td>Data de criação do pedido</td></tr>
        <tr><td>Data Entrega</td><td>Data</td><td>Sim</td><td>Prazo de entrega ao cliente</td></tr>
        <tr><td>Status</td><td>Seleção</td><td>Sim</td><td>Status da OV no ciclo de vida</td></tr>
        <tr><td>Observações</td><td>Texto</td><td>Não</td><td>Especificações adicionais</td></tr>
      </tbody>
    </table>

    <h3>Ciclo de Vida da OV</h3>
    <ol>
      <li><code>ABERTA</code> → OV aguardando explosão</li>
      <li><code>EM_PRODUCAO</code> → OVs com OPs geradas pela explosão</li>
      <li><code>CONCLUIDA</code> → Todas as OPs concluídas</li>
      <li><code>CANCELADA</code> → OV cancelada</li>
    </ol>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>Somente OVs com status <code>ABERTA</code> podem ser selecionadas na explosão.</li>
      <li>Uma OV pode gerar <strong>múltiplas OPs</strong> se a quantidade exceder o lote máximo.</li>
      <li>Via campaign, uma OP pode atender <strong>múltiplas OVs</strong> da mesma família.</li>
    </ul>
  `,

  'ordem-producao': `
    <h3>O que é</h3>
    <p>Ordem de Produção — o principal documento de controle do chão de fábrica.
       Criada pela explosão, representa uma corrida de aço com peso, produto,
       operações e vínculos com OVs.</p>

    <h3>Ciclo de Vida</h3>
    <table>
      <thead><tr><th>Status</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td><code>PLANEJADA</code></td><td>Criada pela explosão, aguardando sequenciamento</td></tr>
        <tr><td><code>PROGRAMADA</code></td><td>Incluída na programação do sequenciador</td></tr>
        <tr><td><code>EM_EXECUCAO</code></td><td>Primeiro apontamento registrado</td></tr>
        <tr><td><code>PARCIAL</code></td><td>Produção parcial (refugo ou interrupção)</td></tr>
        <tr><td><code>CONCLUIDA</code></td><td>Todas operações apontadas com sucesso</td></tr>
        <tr><td><code>CANCELADA</code></td><td>OP cancelada antes da conclusão</td></tr>
      </tbody>
    </table>

    <h3>Campos Principais</h3>
    <ul>
      <li><strong>Número da OP</strong>: gerado automaticamente pela explosão</li>
      <li><strong>Produto</strong>: liga de aço a ser produzida</li>
      <li><strong>Quantidade Planejada (KG)</strong>: peso alvo da corrida</li>
      <li><strong>Quantidade Produzida (KG)</strong>: soma dos apontamentos com qualidade BOA</li>
      <li><strong>Prioridade</strong>: define ordem no sequenciador</li>
    </ul>
  `,

  'op-ov-link': `
    <h3>O que é</h3>
    <p>Tabela de vínculo N:N entre Ordens de Produção e Ordens de Venda.
       Uma OP pode atender múltiplas OVs (campaign) e uma OV pode ser
       atendida por múltiplas OPs (fragmentação por lote).</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Ordem de Produção</td><td>FK</td><td>OP vinculada</td></tr>
        <tr><td>Ordem de Venda</td><td>FK</td><td>OV vinculada</td></tr>
        <tr><td>Quantidade Alocada (KG)</td><td>Decimal</td><td>Parcela da OP destinada a esta OV</td></tr>
      </tbody>
    </table>

    <h3>Cenários de Uso</h3>
    <ul>
      <li><strong>1 OV → N OPs</strong>: OV de 80.000 kg fragmentada em 2 OPs de 40.000 kg cada.</li>
      <li><strong>N OVs → 1 OP</strong>: Campaign — 3 OVs de Aço Carbono de 15.000 kg agrupadas em 1 OP de 45.000 kg.</li>
    </ul>
  `,

  'op-operacao': `
    <h3>O que é</h3>
    <p>Snapshot das operações do roteiro copiadas para a OP no momento da explosão.
       Preserva o roteiro original mesmo que ele seja alterado posteriormente.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Ordem de Produção</td><td>FK</td><td>OP pai</td></tr>
        <tr><td>Sequência</td><td>Inteiro</td><td>Ordem de execução herdada do roteiro</td></tr>
        <tr><td>Descrição</td><td>Texto</td><td>Nome da operação</td></tr>
        <tr><td>Equipamento Planejado</td><td>FK</td><td>Equipamento específico alocado</td></tr>
        <tr><td>Equipamento Real</td><td>FK</td><td>Equipamento onde realmente executou</td></tr>
        <tr><td>Status</td><td>Seleção</td><td><code>PENDENTE</code>, <code>EM_EXECUCAO</code>, <code>CONCLUIDA</code></td></tr>
        <tr><td>Início/Fim Real</td><td>DateTime</td><td>Timestamps reais de execução</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>As operações são executadas na sequência definida.</li>
      <li>O apontamento atualiza o status da operação e registra equipamento e operador reais.</li>
      <li>Todas operações concluídas → OP pode ser marcada como <code>CONCLUIDA</code>.</li>
    </ul>
  `,

  'apontamento': `
    <h3>O que é</h3>
    <p>Registro de produção vinculado a uma operação de uma OP.
       Cada apontamento registra a quantidade produzida (boa + refugo),
       operador, equipamento e parâmetros de qualidade.</p>

    <h3>Campos Principais</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Operação da OP</td><td>FK</td><td>Operação apontada</td></tr>
        <tr><td>Operador</td><td>FK</td><td>Quem executou</td></tr>
        <tr><td>Turno</td><td>FK</td><td>Turno da produção</td></tr>
        <tr><td>Quantidade Boa (KG)</td><td>Decimal</td><td>Produção aprovada</td></tr>
        <tr><td>Quantidade Refugo (KG)</td><td>Decimal</td><td>Produção rejeitada</td></tr>
        <tr><td>Tipo Defeito</td><td>FK</td><td>Se houver refugo, qual o defeito</td></tr>
        <tr><td>Início / Fim</td><td>DateTime</td><td>Período de processamento</td></tr>
      </tbody>
    </table>

    <h3>Impacto no OEE</h3>
    <ul>
      <li><strong>Desempenho</strong>: (Tempo ciclo × Qtde produzida) / Tempo real.</li>
      <li><strong>Qualidade</strong>: Qtde boa / (Qtde boa + Qtde refugo).</li>
    </ul>

    <h3>Regras</h3>
    <ul>
      <li>Ao salvar, o status da operação da OP é atualizado automaticamente.</li>
      <li>A soma de quantidades boas dos apontamentos atualiza <code>quantidade_produzida</code> da OP.</li>
    </ul>
  `,

  'parada-producao': `
    <h3>O que é</h3>
    <p>Registro de paradas de equipamento com início, fim, motivo e observações.
       Alimenta o cálculo de <strong>Disponibilidade</strong> do OEE e o Pareto de paradas.</p>

    <h3>Campos</h3>
    <table>
      <thead><tr><th>Campo</th><th>Tipo</th><th>Obrigatório</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>Equipamento</td><td>FK</td><td>Sim</td><td>Equipamento parado</td></tr>
        <tr><td>Motivo</td><td>FK</td><td>Sim</td><td>Motivo da parada (com categoria OEE)</td></tr>
        <tr><td>Início</td><td>DateTime</td><td>Sim</td><td>Início da parada</td></tr>
        <tr><td>Fim</td><td>DateTime</td><td>Não</td><td>Fim da parada (vazio = em andamento)</td></tr>
        <tr><td>Turno</td><td>FK</td><td>Não</td><td>Turno em que ocorreu</td></tr>
        <tr><td>OP</td><td>FK</td><td>Não</td><td>OP afetada pela parada</td></tr>
        <tr><td>Observações</td><td>Texto</td><td>Não</td><td>Detalhes adicionais</td></tr>
      </tbody>
    </table>

    <h3>Regras de Negócio</h3>
    <ul>
      <li>Duração = fim − início. Se fim está vazio, a parada está em andamento.</li>
      <li>Apenas paradas com motivo <code>impacta_oee = true</code> entram no cálculo OEE.</li>
      <li>A duração em minutos é somada e subtraída do tempo planejado no cálculo de Disponibilidade.</li>
    </ul>
  `,

  'estoque-producao': `
    <h3>O que é</h3>
    <p>Controle de estoque de produção por movimentação. O saldo é <strong>calculado</strong>
       pela soma algébrica dos movimentos (entradas − saídas ± ajustes) em vez de
       armazenar quantidade diretamente.</p>

    <h3>Tipos de Movimento</h3>
    <table>
      <thead><tr><th>Tipo</th><th>Efeito</th><th>Origem Típica</th></tr></thead>
      <tbody>
        <tr><td><code>ENTRADA</code></td><td>+Saldo</td><td>Apontamento de produção → produto acabado</td></tr>
        <tr><td><code>SAIDA</code></td><td>−Saldo</td><td>Expedição ao cliente / transferência</td></tr>
        <tr><td><code>AJUSTE</code></td><td>+/−Saldo</td><td>Inventário, correção manual</td></tr>
      </tbody>
    </table>

    <h3>Campos</h3>
    <ul>
      <li><strong>Produto</strong>: material movimentado</li>
      <li><strong>Tipo</strong>: ENTRADA, SAIDA ou AJUSTE</li>
      <li><strong>Quantidade (KG)</strong>: peso movimentado</li>
      <li><strong>OP</strong>: OP de origem (para entradas de produção)</li>
      <li><strong>Referência</strong>: documento de referência</li>
      <li><strong>Data</strong>: data do movimento</li>
    </ul>
  `,

  'explosao': `
    <h3>O que é</h3>
    <p>Wizard de 4 etapas que transforma Ordens de Venda em Ordens de Produção.
       É o coração do planejamento do MES Light — aplica regras de fragmentação
       por política de lote e agrupamento por campaign.</p>

    <h3>Etapas do Wizard</h3>
    <table>
      <thead><tr><th>#</th><th>Etapa</th><th>Descrição</th></tr></thead>
      <tbody>
        <tr><td>1</td><td><strong>Seleção de OVs</strong></td><td>Selecione as OVs com status ABERTA que serão explodidas. Filtros por produto, família e período</td></tr>
        <tr><td>2</td><td><strong>Fragmentação</strong></td><td>O sistema calcula as OPs baseado nas políticas de lote do produto. Exibe preview</td></tr>
        <tr><td>3</td><td><strong>Campaign (opcional)</strong></td><td>Se há OVs da mesma família com permite_campaign, sugere agrupamento em uma OP</td></tr>
        <tr><td>4</td><td><strong>Confirmação</strong></td><td>Resumo final com OPs geradas, vínculos OP×OV e operações copiadas do roteiro</td></tr>
      </tbody>
    </table>

    <h3>Algoritmo de Fragmentação</h3>
    <ol>
      <li>Divide <code>quantidade_kg</code> da OV pelo <code>lote_padrao</code> do produto.</li>
      <li>Se o último lote fica abaixo do <code>lote_minimo</code>, aplica a <strong>política de resíduo</strong>.</li>
      <li>Se um lote excede o <code>lote_maximo</code>, fragmenta em lotes menores.</li>
      <li>Se <code>lote_multiplo</code> está definido, arredonda para o múltiplo mais próximo.</li>
    </ol>

    <h3>Políticas de Resíduo</h3>
    <table>
      <thead><tr><th>Política</th><th>Ação</th></tr></thead>
      <tbody>
        <tr><td><code>NOVA_OP</code></td><td>Cria uma OP adicional com o resíduo (mesmo abaixo do mínimo)</td></tr>
        <tr><td><code>ESTOQUE</code></td><td>Absorve o resíduo no estoque de produção</td></tr>
        <tr><td><code>DESCARTE</code></td><td>Descarta o resíduo (perda planejada)</td></tr>
      </tbody>
    </table>

    <h3>Campaign</h3>
    <p>Quando múltiplas OVs da mesma família de liga permitem campaign, o wizard sugere
       agrupar em uma única OP. Isso minimiza setups e otimiza a utilização do forno.</p>

    <h3>Ao Confirmar</h3>
    <ul>
      <li>OPs são criadas com status <code>PLANEJADA</code></li>
      <li>Operações do roteiro vigente são copiadas como snapshot</li>
      <li>Vínculos OP×OV são criados com quantidade alocada</li>
      <li>OVs mudam para status <code>EM_PRODUCAO</code></li>
    </ul>
  `,

  'apontamento-totem': `
    <h3>O que é</h3>
    <p>Tela full-screen otimizada para <strong>terminais touch no chão de fábrica</strong> (totem).
       Permite que operadores registrem apontamentos de forma rápida e simplificada,
       com teclado numérico em tela e botões grandes.</p>

    <h3>Fluxo de Operação</h3>
    <ol>
      <li><strong>Identificação</strong>: operador digita matrícula no teclado numérico.</li>
      <li><strong>Seleção da OP</strong>: seleciona a OP em execução no equipamento.</li>
      <li><strong>Operação</strong>: seleciona qual operação do roteiro está apontando.</li>
      <li><strong>Registro</strong>: informa quantidade boa, quantidade refugo (se houver), defeito e parâmetros de qualidade.</li>
      <li><strong>Confirmação</strong>: revisão e salvamento do apontamento.</li>
    </ol>

    <h3>Características de Interface</h3>
    <ul>
      <li>Layout full-screen sem sidebar ou header</li>
      <li>Teclado numérico em tela para entrada de dados</li>
      <li>Botões grandes para toque em tela</li>
      <li>Feedback visual claro (cores, ícones, mensagens)</li>
      <li>Timer de inatividade para retornar à tela inicial</li>
    </ul>

    <h3>Diferença do Apontamento Padrão</h3>
    <p>O apontamento padrão é a tela CRUD completa para supervisores/admin. O Totem é
       a interface simplificada e focada para o operador no chão de fábrica.</p>
  `
};
