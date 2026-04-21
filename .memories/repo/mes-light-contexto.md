# MES Light — Repositório de Contexto

## Projeto
- **Nome:** MES Light — Manufacturing Execution System (POC Siderúrgica)
- **Stack:** C# .NET 9 SDK 9.0.301 (Backend) + Angular 20 CLI 20.0.5 + PrimeNG (Frontend) + MS SQL Server
- **Runtime:** Node.js 22.17.0 / npm 10.9.2
- **Servidor BD:** ACI-EST-DEV21 / MSSQLSERVER / meslight
- **Deploy:** Local via `deploy.bat` → pasta `Deploy/`
- **Real-time:** WebSocket (apontamento, sequenciador, dashboard)
- **Relatórios:** PDF
- **Autenticação POC:** Captura usuário Windows logado (sem AD, sem controle de acesso)
- **Notificações:** In-app via WebSocket (toast quando produção do equipamento aberto é concluída)
- **Volume esperado:** 500–1000 OPs/apontamentos por dia
- **OV:Produto:** Relação 1:1 (definitivo)

## Documentação
- `01 - acordos_tecnicos`: Stack, padrões de UI, cores, fontes, padrão de grids/forms
- `02 - especificacao`: 19+ tabelas (DDL), 5 domínios, 7 grupos de regras de negócio com pseudocódigo
- `03 - telas`: 25 telas em 4 níveis de dificuldade com wireframes textuais
- `04 - template_cadastro`: Template HTML estático para telas de cadastro (tema claro, sidebar, grid, modal)
- `05 - template_apontamento`: Template HTML estático para tela de apontamento (tema escuro, split panel, inputs grandes)
- `plano-desenvolvimento-mes-light.md/.html`: Plano consolidado de desenvolvimento

## Domínios Funcionais
1. **Produto** (7 tabelas): unidade_medida, familia_liga, familia_liga_compatibilidade, tipo_produto, produto, produto_regra, insumo
2. **Estrutura** (5 tabelas): roteiro_producao, operacao_roteiro, lista_materiais, lista_materiais_item, parametro_qualidade
3. **Recursos** (5 tabelas): tipo_equipamento, equipamento, equip_atributo, turno, operador
4. **Execução** (7 tabelas): ordem_venda, ordem_producao, op_operacao, op_ordem_venda_link, apontamento, parada_producao, estoque_producao
5. **Config** (4 tabelas): usuario, motivo_parada, calendario_producao, tipo_defeito

## Regras de Negócio Críticas
- RN-01: Explosão OV→OP (política de lote + campaign + resíduo)
- RN-02: Sequenciamento por família de liga (nearest-neighbor)
- RN-03: Ciclo de vida OP (PLANEJADA→LIBERADA→EM_PRODUCAO→CONCLUIDA)
- RN-04: Apontamento (manual/auto, qualidade, turno)
- RN-05: Parada (OEE: DISPONIBILIDADE/DESEMPENHO/QUALIDADE/PLANEJADA)
- RN-06: Estoque (ENTRADA auto, SAÍDA manual, AJUSTE)
- RN-07: Indicadores OEE (D×P×Q, calculados por query)

## Padrões de Interface
- Cores: #F4F0F0, #B88F76, #81655A, #E8993A, #F1A029
- Fontes: Verdana, Tahoma
- Menu: Sidebar esquerda, colapsável, ícones + submenus
- Exclusão: Lógica (Status=0), sempre com confirmação
- Assets: images/logo.png, images/logo-dark.png, images/favicon.ico
