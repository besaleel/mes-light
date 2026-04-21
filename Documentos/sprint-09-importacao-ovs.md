# Sprint 9 — Importação de OVs (CSV + Web API)

## Contexto
O MES Light precisa receber Ordens de Venda de sistemas externos. Duas modalidades de integração mutuamente exclusivas:
1. **CSV Upload** — arquivo local com formato fixo, separador `;`
2. **Web API** — chamada a endpoint REST externo

## Objetivo
- Tela de **Configurações** funcional com formulários para CSV e API
- Botão **[Importar novas OVs]** na tela de Ordens de Venda
- Persistência de configurações em tabela nova `configuracao_integracao`
- Modal de resumo pós-importação

## Requisitos Funcionais

### RF-01: Tabela de Configuração
- Nova tabela `configuracao_integracao` (registro único, padrão singleton)
- Campos:
  - `id` (int, PK)
  - `modalidade_ativa` (varchar(10): 'CSV', 'API' ou 'NENHUMA')
  - `csv_formato_colunas` (text, fixo — referência p/ o usuário)
  - `api_url` (varchar(500), nullable)
  - `api_metodo` (varchar(10): 'GET' | 'POST', nullable)
  - `api_header_auth_tipo` (varchar(20): 'BEARER' | 'API_KEY' | 'BASIC', nullable)
  - `api_header_auth_valor` (varchar(500), nullable)
  - `api_body_params` (text/JSON, nullable) — array de {chave, valor}
  - `atualizado_em` (datetime)

### RF-02: Tela de Configurações
- Duas seções com checkbox mutuamente exclusivo:
  - ☑ **Importação CSV**: exibe formato fixo das colunas, informações de uso
  - ☑ **Integração Web API**: formulário completo (URL, método, auth, body params dinâmicos)
- Card de "Parâmetros Gerais" permanece como placeholder
- Ao marcar um checkbox, desmarca o outro automaticamente
- Botão Salvar persiste no banco via API

### RF-03: Botão Importar OVs
- Na tela Ordens de Venda, novo botão `[📥 Importar novas OVs]` à esquerda do `[+ Novo]`
- Ao clicar:
  - Se `modalidade_ativa = CSV`: abre file picker → lê o arquivo → envia ao backend
  - Se `modalidade_ativa = API`: chama o backend que faz o fetch na API configurada
  - Se `modalidade_ativa = NENHUMA`: toast de aviso
- Após upload CSV: modal pergunta "Deseja importar os dados agora?"
- Backend retorna resultado com contadores

### RF-04: Importação CSV (Backend)
- Endpoint `POST /api/OrdemVenda/importar-csv` (multipart/form-data)
- Formato fixo: `numero;produto_codigo;quantidade_kg;cliente_nome;cliente_cnpj;cliente_ref;data_emissao;data_entrega;observacoes`
- Header na primeira linha (ignorado)
- Separador: `;`
- Detecção de duplicatas por campo `numero`
- Resposta: `{ importadas: N, duplicadas: N, erros: [{linha, motivo}] }`

### RF-05: Importação API (Backend)
- Endpoint `POST /api/OrdemVenda/importar-api`
- Lê configuração do banco → faz HttpClient call para URL configurada
- Mapeia resposta JSON para OVs (espera array de objetos com mesmos campos do CSV)
- Mesma lógica de duplicatas e resposta

### RF-06: Modal de Resumo
- Exibido após importação (CSV ou API)
- Mostra: ✅ X importadas, ⚠️ Y duplicadas ignoradas, ❌ Z com erro (lista de erros)

## Requisitos Não-Funcionais
- Validação de CNPJ formato (não valida dígito, apenas formato)
- Limite de 1000 linhas por importação CSV
- Timeout de 30s para chamada API externa
- Header `Content-Type: application/json` automático para chamadas API

## Tarefas por Agente

### 🏀 Michael Jordan (eu) — Planejamento e Orquestração
- Criar documentos de planejamento ✅
- Executar backend e frontend
- Build, deploy, push

### Backend (.NET 9)
1. Criar entity `ConfiguracaoIntegracao.cs`
2. Criar DTOs
3. Adicionar DbSet no `MesLightDbContext`
4. Criar `ConfiguracaoIntegracaoController` (GET singleton + PUT)
5. Criar migration SQL (tabela + registro default)
6. Adicionar endpoint `POST /api/OrdemVenda/importar-csv`
7. Adicionar endpoint `POST /api/OrdemVenda/importar-api`

### Frontend (Angular 20)
1. Reescrever `ConfiguracoesComponent` com formulários reais
2. Adicionar botão + lógica de import no `OrdemVendaComponent`
3. Criar modal de resumo de importação

## Critérios de Aceite
- [ ] Configuração salva no banco e recuperada ao abrir tela
- [ ] Checkboxes CSV/API são mutuamente exclusivos
- [ ] Upload CSV importa corretamente e ignora duplicatas
- [ ] Chamada API externa funciona com parâmetros configurados
- [ ] Modal resumo exibe contadores corretos
- [ ] Build sem erros, deploy funcional

## Formato CSV Fixo
```
numero;produto_codigo;quantidade_kg;cliente_nome;cliente_cnpj;cliente_ref;data_emissao;data_entrega;observacoes
OV-2025-010;ACO-1020-LQ;50000;Gerdau S.A.;07.358.761/0001-69;PED-G-99001;2025-07-01;2025-08-15;Barras redondas
```

## Riscos
- API externa pode estar fora do ar → tratar timeout com mensagem amigável
- CSV com encoding diferente (UTF-8 vs Windows-1252) → assumir UTF-8, fallback Latin1
