# MES Light — Plano de Desenvolvimento

> 📋 Documento gerado por **Michael Jordan** — Analista de Sistemas Sênior & Orquestrador
> Data: 20/04/2026 | Versão: 1.0

---

## 1. Contexto Geral

O **MES Light** é um sistema de Manufacturing Execution System (MES) focado no setor **siderúrgico**, construído como uma **POC (Prova de Conceito)**. O sistema gerencia todo o ciclo produtivo de uma usina siderúrgica: desde o pedido comercial (Ordem de Venda), passando pela fragmentação em corridas (Ordens de Produção), apontamento de produção no chão de fábrica, controle de qualidade metalúrgico, registro de paradas e gestão de estoque.

### Domínio de Negócio
- **Unidade de produção:** KG (quilograma)
- **Produto:** Ligas de aço (SAE1020, AISI304, etc.)
- **Processo:** Fusão → Refino → Lingotamento → Laminação
- **Conceitos-chave:** Corrida siderúrgica, política de lote, campaign de OVs, família de liga, sequenciamento por família, OEE

---

## 2. Stack Tecnológica (Acordos Técnicos)

| Componente       | Tecnologia                        |
|-----------------|-----------------------------------|
| Backend          | C# .NET 9 (SDK 9.0.301)         |
| Frontend         | Angular 20 (CLI 20.0.5)          |
| Runtime Node     | Node.js 22.17.0 / npm 10.9.2    |
| Componentes UI   | PrimeNG (grid, calendário, etc.) |
| Database         | MS SQL Server                    |
| Servidor BD      | ACI-EST-DEV21 / MSSQLSERVER      |
| Database name    | meslight                         |
| Fontes           | Verdana, Tahoma                  |
| Cores primárias  | #F4F0F0, #B88F76, #81655A, #E8993A, #F1A029 |
| Comunicação RT   | WebSocket (para apontamento/sequenciador) |
| Relatórios       | PDF (geração de relatórios)      |
| Deploy           | Local (script .bat → pasta Deploy) |

### Padrões de Interface
- **Menu:** Sidebar lateral esquerda, estilo sanduíche (expansível/colapsável), com ícones e submenus
- **Inputs:** Todos com mesma altura e espaçamento (exceto textarea multiline)
- **Botões:** Mesma altura dos inputs, com margem interna para não colar texto/ícone na borda
- **Campos Data:** Com calendário + máscara de digitação, largura 150px
- **Grids de cadastro:** Topo arredondado, linhas zebradas, ícones de edição/exclusão
- **Exclusão lógica:** Status = 0 (soft delete), sempre com confirmação
- **Formulário novo:** Abre nova janela, botão Salvar valida obrigatórios, link "Voltar" no canto superior direito
- **Logos:** logo.png (light), logo-dark.png (dark), favicon.ico

### Decisões de Autenticação (POC)
- **Sem login real** — sistema captura o usuário Windows logado na máquina
- **Sem controle de acesso/permissões** — todos os menus e ações visíveis para todos
- **Exibe nome do usuário** na sidebar/topbar apenas para referência

### Deploy
- **Local** — script `deploy.bat` na raiz do projeto compila backend+frontend e copia para `Deploy/`

### Comunicação Real-Time
- **WebSocket** para:
  - Tela de apontamento: notificação quando a produção do equipamento aberto é concluída
  - Sequenciador: atualização de status das OPs em tempo real
  - Dashboard OEE: auto-refresh de indicadores

---

## 3. Modelo de Dados — 19+ Tabelas em 5 Domínios

### 3.1 Domínio: Produto (7 tabelas)
| Tabela | Descrição |
|--------|-----------|
| `unidade_medida` | Tabela base (KG, TON, UN...) |
| `familia_liga` | Família metalúrgica — governa setup de troca |
| `familia_liga_compatibilidade` | Matriz de custo de transição entre famílias |
| `tipo_produto` | Classificação (Aço Bruto, Laminado, etc.) |
| `produto` | Liga de aço — mestre com política de lote inline |
| `produto_regra` | Regras parametrizáveis por produto (temp, composição...) |
| `insumo` | Matéria-prima (sucata, ferro-gusa, ferro-liga, escorificante) |

### 3.2 Domínio: Estrutura de Produção (5 tabelas)
| Tabela | Descrição |
|--------|-----------|
| `roteiro_producao` | Header do roteiro com versão |
| `operacao_roteiro` | Etapas do processo produtivo (sequência) |
| `lista_materiais` | BOM — cabeçalho (versionada) |
| `lista_materiais_item` | Componentes da BOM |
| `parametro_qualidade` | Specs de controle por operação |

### 3.3 Domínio: Recursos (5 tabelas)
| Tabela | Descrição |
|--------|-----------|
| `tipo_equipamento` | Categorias (Forno, Panela, Laminador...) |
| `equipamento` | Máquinas e recursos físicos |
| `equip_atributo` | Atributos dinâmicos por equipamento |
| `turno` | Horários de trabalho (3 turnos 24h) |
| `operador` | Colaboradores do chão de fábrica |

### 3.4 Domínio: Execução (7 tabelas)
| Tabela | Descrição |
|--------|-----------|
| `ordem_venda` | Pedido comercial (com produto e kg) |
| `ordem_producao` | OP de fabricação (corrida) |
| `op_operacao` | Snapshot das operações do roteiro na OP |
| `op_ordem_venda_link` | Vínculo N:N entre OP (campaign) e OVs |
| `apontamento` | Coração do MES — registro real de execução |
| `parada_producao` | Registro de paradas (base do OEE) |
| `estoque_producao` | Saldo do produzido (tipo movimento) |

### 3.5 Domínio: Configuração Geral (3 tabelas)
| Tabela | Descrição |
|--------|-----------|
| `usuario` | Login de rede / perfil (ADMIN, SUPERVISOR, OPERADOR, VISUALIZADOR) |
| `motivo_parada` | Classificação OEE (DISPONIBILIDADE, DESEMPENHO, QUALIDADE, PLANEJADA) |
| `calendario_producao` | Feriados, manutenções, paradas programadas |
| `tipo_defeito` | Classificação de refugo/não-conformidade |

---

## 4. Regras de Negócio — 7 Grupos

### RN-01: Explosão OV → OP (Siderurgia)
- **Conceito central:** Janela de lote (min/max/padrão) por liga
- **Campaign:** Agrega OVs abertas da mesma liga para preencher corridas completas
- **Tratamento de resíduo:** NOVA_OP | ABSORVER | REJEITAR
- **8 etapas:** Validação → Campaign → Fragmentação → Resíduo → Regras → Geração OPs → Vínculo OVs → Commit atômico
- **Validações:** Roteiro vigente, BOM vigente, equipamento ativo, regras de produto

### RN-02: Sequenciamento da Fila de Produção
- **Critérios:** FIFO, Data de entrega, Prioridade, Por equipamento, Por família de liga
- **Sequenciamento por família:** Heurística nearest-neighbor para minimizar setup de troca
- **Transições proibidas:** Bloqueio visual e funcional entre famílias incompatíveis
- **Calendário:** OPs bloqueadas por manutenção/feriado sinalizadas na fila

### RN-03: Ciclo de Vida da OP
- **Estados:** PLANEJADA → LIBERADA → EM_PRODUCAO → CONCLUÍDA
- **Cancelamento:** Apenas PLANEJADA ou LIBERADA (sem apontamento)
- **Fechamento automático:** Quando qtde apontada ≥ qtde planejada
- **Encerramento parcial:** Supervisor pode encerrar com produção menor
- **Produção acima:** Alerta mas não bloqueia (setup aproveitado)

### RN-04: Apontamento de Produção
- **Modo manual:** Operador informa qtde, refugo, qualidade
- **Modo automático:** Ao finalizar operação, timestamps automáticas
- **Validações:** Refuge > 0 exige tipo defeito, parâmetros obrigatórios bloqueiam salvar
- **Turno detectado automaticamente** pelo horário
- **Atualiza status OP** automaticamente (LIBERADA → EM_PRODUCAO)

### RN-05: Registro de Parada
- **Uma parada por vez** por equipamento
- **Duração calculada** automaticamente ao fechar
- **Categorias OEE:** DISPONIBILIDADE (impacta), DESEMPENHO (impacta), QUALIDADE (impacta), PLANEJADA (não impacta)

### RN-06: Estoque de Produção
- **ENTRADA:** Automática por apontamento (apenas qtde produzida, sem refugo)
- **SAÍDA:** Manual vinculada a OV
- **AJUSTE:** Manual, requer justificativa, apenas SUPERVISOR/ADMIN
- **Saldo:** Sempre calculado (SUM movimentos), nunca armazenado em campo fixo

### RN-07: Indicadores Derivados
- **OEE:** D × P × Q (calculado por query)
- **Disponibilidade:** tempo_operando / tempo_disponivel
- **Desempenho:** qtde_real / qtde_teórica
- **Qualidade:** qtde_boa / (qtde_boa + refugo)
- **Outros:** Taxa de refugo, Lead time real vs planejado, Produção por turno, Eficiência por operador

---

## 5. Mapeamento de Telas — 25 Telas em 4 Níveis

### Nível 1 — Simples (10 telas) — CRUD direto
| # | Tela | Tabela |
|---|------|--------|
| T01 | Login / Identificação do Usuário | usuario |
| T02 | Cadastro de Unidade de Medida | unidade_medida |
| T03 | Cadastro de Tipo de Produto | tipo_produto |
| T04 | Cadastro de Tipo de Equipamento | tipo_equipamento |
| T05 | Cadastro de Turnos | turno |
| T06 | Tipos de Defeito / Refugo | tipo_defeito |
| T07 | Motivos de Parada | motivo_parada |
| T08 | Calendário de Produção | calendario_producao |
| T09 | Família de Liga | familia_liga |
| T10 | Compatibilidade entre Famílias | familia_liga_compatibilidade |

### Nível 2 — Intermediário (8 telas) — Relacionamentos + validações
| # | Tela | Tabelas |
|---|------|---------|
| T11 | Cadastro de Insumos | insumo, unidade_medida |
| T12 | Cadastro de Produto (Liga) | produto, tipo_produto, familia_liga, unidade_medida, produto_regra |
| T13 | Cadastro de Equipamentos | equipamento, tipo_equipamento, equip_atributo |
| T14 | Cadastro de Operadores | operador, turno |
| T15 | Lista de Materiais (BOM) | lista_materiais, lista_materiais_item, insumo |
| T16 | Roteiro de Produção | roteiro_producao, operacao_roteiro, parametro_qualidade |
| T17 | Ordem de Venda | ordem_venda, produto |
| T18 | Regras do Produto | produto_regra, produto |

### Nível 3 — Avançado (5 telas) — Lógica de negócio
| # | Tela | Tabelas |
|---|------|---------|
| T19 | Ordens de Produção (Lista + Detalhe) | ordem_producao, op_operacao, apontamento |
| T20 | Explosão OV → OP (Campaign + Lotes) | ordem_venda, ordem_producao, produto, roteiro, familia_liga |
| T21 | Apontamento de Produção | apontamento, op_operacao, parametro_qualidade, estoque_producao |
| T22 | Registro de Parada | parada_producao, motivo_parada, op_operacao |
| T23 | Estoque de Produção | estoque_producao, produto, ordem_producao |

### Nível 4 — Complexo (2 telas) — ~40% do esforço frontend
| # | Tela | Tabelas |
|---|------|---------|
| T24 | Sequenciador de Produção | ordem_producao, equipamento, familia_liga, familia_liga_compatibilidade, calendario |
| T25 | Dashboard OEE e Indicadores | apontamento, parada_producao, estoque_producao, todas as tabelas |

---

## 6. Ordem de Desenvolvimento Recomendada

A ordem respeita as dependências entre entidades e telas:

### Sprint 1 — Infraestrutura + Cadastros Base
1. ⚙️ Setup do projeto (backend + frontend + banco)
2. 🗃️ Criação das tabelas no SQL Server
3. T01 Login (autenticação via rede)
4. T02 Unidade de Medida
5. T03 Tipo de Produto
6. T04 Tipo de Equipamento
7. T05 Turnos
8. T06 Tipos de Defeito
9. T07 Motivos de Parada
8. T08 Calendário de Produção

### Sprint 2 — Cadastros Siderúrgicos
1. T09 Família de Liga
2. T10 Compatibilidade entre Famílias
3. T11 Insumos
4. T12 Produto (Liga de Aço) — com política de lote
5. T18 Regras do Produto

### Sprint 3 — Recursos + Estrutura de Produção
1. T13 Equipamentos (com atributos dinâmicos)
2. T14 Operadores
3. T15 BOM (Lista de Materiais)
4. T16 Roteiro de Produção (com parâmetros de qualidade)

### Sprint 4 — Execução
1. T17 Ordem de Venda
2. T19 Ordens de Produção
3. T20 Explosão OV → OP (campaign + lotes)

### Sprint 5 — Chão de Fábrica
1. T21 Apontamento de Produção
2. T22 Registro de Parada
3. T23 Estoque de Produção

### Sprint 6 — Visualizações Complexas
1. T24 Sequenciador de Produção
2. T25 Dashboard OEE e Indicadores

---

## 7. Delegação de Tarefas por Agente

### 🟠 Oscar Schmidt — DBA & Banco de Dados
- Criação do schema completo no SQL Server (19+ tabelas)
- Constraints, índices, relationships
- Scripts de seed data para testes
- Queries otimizadas para o Dashboard OEE (RN-07)
- Validação de integridade referencial

### 🟢 Kobe — Frontend Angular + PrimeNG
- Estrutura do projeto Angular
- Layout master (sidebar, topbar, routing)
- Componentes de cadastro reutilizáveis (grid + form + modal)
- Template de cadastro (T02-T18)
- Template de apontamento (T21 - tema escuro, inputs grandes)
- Sequenciador (T24) — drag-and-drop, cálculo visual de setup
- Dashboard OEE (T25) — gráficos, filtros dinâmicos

### 🔵 Rainha Hortência — UX/Design
- Validação dos wireframes contra padrões de usabilidade industrial
- Guideline de acessibilidade (chão de fábrica: telas grandes, contraste alto)
- Design tokens baseados nas cores primárias definidas
- Fluxo de navegação entre telas

### 🔴 Dennis Rodman — Backend C# .NET Core 9
- Estrutura da API (controllers, services, repositories)
- Endpoints CRUD para cada entidade
- Lógica de explosão OV → OP (RN-01)
- Lógica de apontamento (RN-04)
- Lógica de estoque (RN-06)
- Validações de regras de negócio
- Autenticação via login de rede

### ⚪ Gui Santos — Testes & QA
- Testes unitários para regras de negócio (explosão, apontamento, estoque)
- Testes de integração para fluxos completos (OV → OP → Apontamento → Estoque)
- Testes E2E para fluxos críticos
- Plano de testes de regressão

### 🟡 Karl Malone — N/A neste momento
- Não há sistema legado a migrar nesta POC

---

## 8. Dependências entre Tarefas

```
[Oscar Schmidt: Schema BD]
        ↓
[Dennis Rodman: API Backend] ← [Rainha Hortência: UX Guidelines]
        ↓
[Kobe: Frontend Angular]
        ↓
[Gui Santos: Testes]
```

> ⚠️ **Paralelismo possível:** Oscar Schmidt e Rainha Hortência podem trabalhar em paralelo. Kobe pode iniciar o scaffold do projeto Angular e componentes visuais enquanto o backend é construído.

---

## 9. Riscos Identificados

| # | Risco | Impacto | Mitigação |
|---|-------|---------|-----------|
| R1 | Complexidade da explosão com campaign | Alto | Prototipar algoritmo isolado antes de integrar |
| R2 | Performance do Dashboard OEE com queries pesadas | Médio | Índices otimizados, possível cache |
| R3 | Sequenciador com drag-and-drop e recálculo em tempo real | Alto | Avaliar performance com volume real de OPs |
| R4 | Turno noturno cruzando meia-noite | Baixo | Tratar caso no backend desde o início |
| R5 | Templates de tela (cadastro/apontamento) foram fornecidos como HTML estático | Médio | Usar como referência visual, não como código |
| R6 | Credenciais de banco expostas em documento | Alto | Mover para variáveis de ambiente/secrets |

---

## 10. Decisões de Alinhamento (Resolvidas)

| # | Pergunta | Decisão |
|---|----------|----------|
| P1 | Autenticação | **Sem autenticação real na POC.** Apenas captura o usuário logado na máquina Windows e exibe na tela. Sem controle de acesso/permissões. |
| P2 | Volume de dados | **500–1000 OPs/apontamentos por dia** — volume moderado. |
| P3 | Deploy | **Local.** Script `.bat` compila e copia artefatos para a pasta `Deploy/`. |
| P4 | Versão Angular | **Angular 20** (CLI 20.0.5, Node 22.17.0, npm 10.9.2) |
| P5 | Real-time | **WebSocket** para tela de apontamento e sequenciador. |
| P6 | OV multi-produto | **1 OV = 1 Produto** (relação 1:1 definitiva). |
| P7 | Relatórios PDF | **Sim**, geração de relatórios em PDF. |
| P8 | Notificações | **Sem email.** Notificação in-app (toast/banner) na tela de apontamento quando a produção do equipamento aberto é concluída via WebSocket. |

---

*"O talento vence jogos, mas o trabalho em equipe e a inteligência vencem campeonatos."*

— Jordan
