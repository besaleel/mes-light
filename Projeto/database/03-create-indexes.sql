-- ============================================================
-- MES Light - Sistema MES para Siderurgia
-- Script 03: Criação de Índices para Performance
-- Índices em colunas de filtro, FK com JOINs e datas de dashboard
-- ============================================================

USE [meslight];
GO

-- ============================================================
-- ÍNDICES DE STATUS (filtros mais frequentes nas telas)
-- ============================================================

-- Ordem de venda: filtro por status é o principal acesso
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_ordem_venda_status' AND object_id = OBJECT_ID(N'[dbo].[ordem_venda]'))
    CREATE NONCLUSTERED INDEX [IX_ordem_venda_status]
        ON [dbo].[ordem_venda] ([status])
        INCLUDE ([numero], [id_produto], [quantidade_kg], [data_entrega]);
GO

-- Ordem de produção: filtro por status + prioridade para tela de sequenciamento
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_ordem_producao_status' AND object_id = OBJECT_ID(N'[dbo].[ordem_producao]'))
    CREATE NONCLUSTERED INDEX [IX_ordem_producao_status]
        ON [dbo].[ordem_producao] ([status], [prioridade])
        INCLUDE ([numero], [id_produto], [quantidade], [data_prevista]);
GO

-- Operação da OP: filtro por status para acompanhamento de chão de fábrica
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_op_operacao_status' AND object_id = OBJECT_ID(N'[dbo].[op_operacao]'))
    CREATE NONCLUSTERED INDEX [IX_op_operacao_status]
        ON [dbo].[op_operacao] ([status])
        INCLUDE ([id_op], [id_equipamento], [sequencia]);
GO

-- ============================================================
-- ÍNDICES EM FK COLUMNS (JOINs frequentes)
-- ============================================================

-- Produto: FK para tipo, família e unidade (consultas de catálogo)
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_produto_id_tipo_produto' AND object_id = OBJECT_ID(N'[dbo].[produto]'))
    CREATE NONCLUSTERED INDEX [IX_produto_id_tipo_produto]
        ON [dbo].[produto] ([id_tipo_produto]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_produto_id_familia_liga' AND object_id = OBJECT_ID(N'[dbo].[produto]'))
    CREATE NONCLUSTERED INDEX [IX_produto_id_familia_liga]
        ON [dbo].[produto] ([id_familia_liga]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_produto_id_unidade' AND object_id = OBJECT_ID(N'[dbo].[produto]'))
    CREATE NONCLUSTERED INDEX [IX_produto_id_unidade]
        ON [dbo].[produto] ([id_unidade]);
GO

-- Produto regra: FK para produto
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_produto_regra_id_produto' AND object_id = OBJECT_ID(N'[dbo].[produto_regra]'))
    CREATE NONCLUSTERED INDEX [IX_produto_regra_id_produto]
        ON [dbo].[produto_regra] ([id_produto]);
GO

-- Insumo: FK para unidade
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_insumo_id_unidade' AND object_id = OBJECT_ID(N'[dbo].[insumo]'))
    CREATE NONCLUSTERED INDEX [IX_insumo_id_unidade]
        ON [dbo].[insumo] ([id_unidade]);
GO

-- Equipamento: FK para tipo
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_equipamento_id_tipo' AND object_id = OBJECT_ID(N'[dbo].[equipamento]'))
    CREATE NONCLUSTERED INDEX [IX_equipamento_id_tipo]
        ON [dbo].[equipamento] ([id_tipo]);
GO

-- Equip atributo: FK para equipamento
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_equip_atributo_id_equipamento' AND object_id = OBJECT_ID(N'[dbo].[equip_atributo]'))
    CREATE NONCLUSTERED INDEX [IX_equip_atributo_id_equipamento]
        ON [dbo].[equip_atributo] ([id_equipamento]);
GO

-- Operador: FK para turno
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_operador_id_turno_padrao' AND object_id = OBJECT_ID(N'[dbo].[operador]'))
    CREATE NONCLUSTERED INDEX [IX_operador_id_turno_padrao]
        ON [dbo].[operador] ([id_turno_padrao]);
GO

-- Roteiro de produção: FK para produto
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_roteiro_producao_id_produto' AND object_id = OBJECT_ID(N'[dbo].[roteiro_producao]'))
    CREATE NONCLUSTERED INDEX [IX_roteiro_producao_id_produto]
        ON [dbo].[roteiro_producao] ([id_produto]);
GO

-- Operação do roteiro: FK para roteiro e tipo equipamento
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_operacao_roteiro_id_roteiro' AND object_id = OBJECT_ID(N'[dbo].[operacao_roteiro]'))
    CREATE NONCLUSTERED INDEX [IX_operacao_roteiro_id_roteiro]
        ON [dbo].[operacao_roteiro] ([id_roteiro]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_operacao_roteiro_id_tipo_equip' AND object_id = OBJECT_ID(N'[dbo].[operacao_roteiro]'))
    CREATE NONCLUSTERED INDEX [IX_operacao_roteiro_id_tipo_equip]
        ON [dbo].[operacao_roteiro] ([id_tipo_equip]);
GO

-- Lista de materiais: FK para produto
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_lista_materiais_id_produto' AND object_id = OBJECT_ID(N'[dbo].[lista_materiais]'))
    CREATE NONCLUSTERED INDEX [IX_lista_materiais_id_produto]
        ON [dbo].[lista_materiais] ([id_produto]);
GO

-- Itens da lista de materiais: FKs para lista, insumo e operação
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_lista_materiais_item_id_lista' AND object_id = OBJECT_ID(N'[dbo].[lista_materiais_item]'))
    CREATE NONCLUSTERED INDEX [IX_lista_materiais_item_id_lista]
        ON [dbo].[lista_materiais_item] ([id_lista]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_lista_materiais_item_id_insumo' AND object_id = OBJECT_ID(N'[dbo].[lista_materiais_item]'))
    CREATE NONCLUSTERED INDEX [IX_lista_materiais_item_id_insumo]
        ON [dbo].[lista_materiais_item] ([id_insumo]);
GO

-- Parâmetro de qualidade: FK para operação
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_parametro_qualidade_id_operacao' AND object_id = OBJECT_ID(N'[dbo].[parametro_qualidade]'))
    CREATE NONCLUSTERED INDEX [IX_parametro_qualidade_id_operacao]
        ON [dbo].[parametro_qualidade] ([id_operacao]);
GO

-- Calendário de produção: FK equipamento + data (consultas de planejamento)
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_calendario_producao_data' AND object_id = OBJECT_ID(N'[dbo].[calendario_producao]'))
    CREATE NONCLUSTERED INDEX [IX_calendario_producao_data]
        ON [dbo].[calendario_producao] ([data])
        INCLUDE ([tipo], [id_equipamento]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_calendario_producao_id_equipamento' AND object_id = OBJECT_ID(N'[dbo].[calendario_producao]'))
    CREATE NONCLUSTERED INDEX [IX_calendario_producao_id_equipamento]
        ON [dbo].[calendario_producao] ([id_equipamento]);
GO

-- Ordem de venda: FK para produto (alocação e planejamento)
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_ordem_venda_id_produto' AND object_id = OBJECT_ID(N'[dbo].[ordem_venda]'))
    CREATE NONCLUSTERED INDEX [IX_ordem_venda_id_produto]
        ON [dbo].[ordem_venda] ([id_produto]);
GO

-- Ordem de produção: FKs para produto, roteiro, OV
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_ordem_producao_id_produto' AND object_id = OBJECT_ID(N'[dbo].[ordem_producao]'))
    CREATE NONCLUSTERED INDEX [IX_ordem_producao_id_produto]
        ON [dbo].[ordem_producao] ([id_produto]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_ordem_producao_id_roteiro' AND object_id = OBJECT_ID(N'[dbo].[ordem_producao]'))
    CREATE NONCLUSTERED INDEX [IX_ordem_producao_id_roteiro]
        ON [dbo].[ordem_producao] ([id_roteiro]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_ordem_producao_id_ordem_venda' AND object_id = OBJECT_ID(N'[dbo].[ordem_producao]'))
    CREATE NONCLUSTERED INDEX [IX_ordem_producao_id_ordem_venda]
        ON [dbo].[ordem_producao] ([id_ordem_venda]);
GO

-- OP Ordem Venda Link: FKs (JOINs N:N)
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_op_ordem_venda_link_id_ov' AND object_id = OBJECT_ID(N'[dbo].[op_ordem_venda_link]'))
    CREATE NONCLUSTERED INDEX [IX_op_ordem_venda_link_id_ov]
        ON [dbo].[op_ordem_venda_link] ([id_ov]);
GO

-- OP Operação: FKs para OP, operação roteiro, equipamento
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_op_operacao_id_op' AND object_id = OBJECT_ID(N'[dbo].[op_operacao]'))
    CREATE NONCLUSTERED INDEX [IX_op_operacao_id_op]
        ON [dbo].[op_operacao] ([id_op]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_op_operacao_id_equipamento' AND object_id = OBJECT_ID(N'[dbo].[op_operacao]'))
    CREATE NONCLUSTERED INDEX [IX_op_operacao_id_equipamento]
        ON [dbo].[op_operacao] ([id_equipamento]);
GO

-- ============================================================
-- ÍNDICES PARA QUERIES DE DASHBOARD (datas de apontamento/movimento)
-- ============================================================

-- Apontamento: data_apontamento + turno para dashboard diário
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_apontamento_data_apontamento' AND object_id = OBJECT_ID(N'[dbo].[apontamento]'))
    CREATE NONCLUSTERED INDEX [IX_apontamento_data_apontamento]
        ON [dbo].[apontamento] ([data_apontamento])
        INCLUDE ([id_op_operacao], [id_turno], [qtde_produzida], [qtde_refugo], [qtde_retrabalho]);
GO

-- Apontamento: FK para op_operacao (JOIN principal)
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_apontamento_id_op_operacao' AND object_id = OBJECT_ID(N'[dbo].[apontamento]'))
    CREATE NONCLUSTERED INDEX [IX_apontamento_id_op_operacao]
        ON [dbo].[apontamento] ([id_op_operacao]);
GO

-- Apontamento: FK equipamento e operador
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_apontamento_id_equipamento' AND object_id = OBJECT_ID(N'[dbo].[apontamento]'))
    CREATE NONCLUSTERED INDEX [IX_apontamento_id_equipamento]
        ON [dbo].[apontamento] ([id_equipamento]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_apontamento_id_operador' AND object_id = OBJECT_ID(N'[dbo].[apontamento]'))
    CREATE NONCLUSTERED INDEX [IX_apontamento_id_operador]
        ON [dbo].[apontamento] ([id_operador]);
GO

-- Parada de produção: FK op_operacao e motivo
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_parada_producao_id_op_operacao' AND object_id = OBJECT_ID(N'[dbo].[parada_producao]'))
    CREATE NONCLUSTERED INDEX [IX_parada_producao_id_op_operacao]
        ON [dbo].[parada_producao] ([id_op_operacao]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_parada_producao_id_motivo_parada' AND object_id = OBJECT_ID(N'[dbo].[parada_producao]'))
    CREATE NONCLUSTERED INDEX [IX_parada_producao_id_motivo_parada]
        ON [dbo].[parada_producao] ([id_motivo_parada]);
GO

-- Parada de produção: hora_inicio para dashboard temporal
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_parada_producao_hora_inicio' AND object_id = OBJECT_ID(N'[dbo].[parada_producao]'))
    CREATE NONCLUSTERED INDEX [IX_parada_producao_hora_inicio]
        ON [dbo].[parada_producao] ([hora_inicio])
        INCLUDE ([id_motivo_parada], [duracao_min]);
GO

-- Estoque produção: data_movimento para dashboard de movimentação
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_estoque_producao_data_movimento' AND object_id = OBJECT_ID(N'[dbo].[estoque_producao]'))
    CREATE NONCLUSTERED INDEX [IX_estoque_producao_data_movimento]
        ON [dbo].[estoque_producao] ([data_movimento])
        INCLUDE ([id_produto], [tipo_movimento], [quantidade]);
GO

-- Estoque produção: FK produto (consultas por produto)
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_estoque_producao_id_produto' AND object_id = OBJECT_ID(N'[dbo].[estoque_producao]'))
    CREATE NONCLUSTERED INDEX [IX_estoque_producao_id_produto]
        ON [dbo].[estoque_producao] ([id_produto]);
GO

-- Estoque produção: FK OP
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_estoque_producao_id_op' AND object_id = OBJECT_ID(N'[dbo].[estoque_producao]'))
    CREATE NONCLUSTERED INDEX [IX_estoque_producao_id_op]
        ON [dbo].[estoque_producao] ([id_op]);
GO

-- Compatibilidade de famílias: FKs para consultas de sequenciamento
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_familia_liga_compat_id_familia_de' AND object_id = OBJECT_ID(N'[dbo].[familia_liga_compatibilidade]'))
    CREATE NONCLUSTERED INDEX [IX_familia_liga_compat_id_familia_de]
        ON [dbo].[familia_liga_compatibilidade] ([id_familia_de])
        INCLUDE ([id_familia_para], [setup_min], [permitido]);
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_familia_liga_compat_id_familia_para' AND object_id = OBJECT_ID(N'[dbo].[familia_liga_compatibilidade]'))
    CREATE NONCLUSTERED INDEX [IX_familia_liga_compat_id_familia_para]
        ON [dbo].[familia_liga_compatibilidade] ([id_familia_para]);
GO

-- Ordem de venda: data_entrega para planejamento de demanda
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_ordem_venda_data_entrega' AND object_id = OBJECT_ID(N'[dbo].[ordem_venda]'))
    CREATE NONCLUSTERED INDEX [IX_ordem_venda_data_entrega]
        ON [dbo].[ordem_venda] ([data_entrega])
        INCLUDE ([status], [id_produto], [quantidade_kg]);
GO

-- Ordem de produção: data_prevista para planejamento
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_ordem_producao_data_prevista' AND object_id = OBJECT_ID(N'[dbo].[ordem_producao]'))
    CREATE NONCLUSTERED INDEX [IX_ordem_producao_data_prevista]
        ON [dbo].[ordem_producao] ([data_prevista])
        INCLUDE ([status], [id_produto], [quantidade]);
GO

PRINT '============================================================';
PRINT '>> Todos os indices foram criados com sucesso!';
PRINT '============================================================';
GO
