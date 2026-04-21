-- ============================================================
-- MES Light - Sistema MES para Siderurgia
-- Script 04: Dados Iniciais (Seed Data)
-- Carga de dados base para funcionamento do sistema
-- ============================================================

USE [meslight];
GO

-- ============================================================
-- UNIDADES DE MEDIDA
-- ============================================================
PRINT '>> Inserindo unidades de medida...';

IF NOT EXISTS (SELECT 1 FROM [dbo].[unidade_medida] WHERE [sigla] = 'KG')
    INSERT INTO [dbo].[unidade_medida] ([sigla], [descricao]) VALUES ('KG', 'Quilograma');

IF NOT EXISTS (SELECT 1 FROM [dbo].[unidade_medida] WHERE [sigla] = 'TON')
    INSERT INTO [dbo].[unidade_medida] ([sigla], [descricao]) VALUES ('TON', 'Tonelada');

IF NOT EXISTS (SELECT 1 FROM [dbo].[unidade_medida] WHERE [sigla] = 'UN')
    INSERT INTO [dbo].[unidade_medida] ([sigla], [descricao]) VALUES ('UN', 'Unidade');
GO

-- ============================================================
-- FAMÍLIAS DE LIGA
-- ============================================================
PRINT '>> Inserindo familias de liga...';

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga] WHERE [codigo] = 'ACO_CARBONO')
    INSERT INTO [dbo].[familia_liga] ([codigo], [descricao], [setup_troca_min], [permite_campaign], [ordem_sequencia_pref])
    VALUES ('ACO_CARBONO', 'Aço Carbono', 30.00, 1, 1);

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga] WHERE [codigo] = 'ACO_INOX')
    INSERT INTO [dbo].[familia_liga] ([codigo], [descricao], [setup_troca_min], [permite_campaign], [ordem_sequencia_pref])
    VALUES ('ACO_INOX', 'Aço Inoxidável', 45.00, 1, 2);

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga] WHERE [codigo] = 'ACO_FERRAMENTA')
    INSERT INTO [dbo].[familia_liga] ([codigo], [descricao], [setup_troca_min], [permite_campaign], [ordem_sequencia_pref])
    VALUES ('ACO_FERRAMENTA', 'Aço Ferramenta', 60.00, 1, 3);

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga] WHERE [codigo] = 'ACO_ALTA_LIGA')
    INSERT INTO [dbo].[familia_liga] ([codigo], [descricao], [setup_troca_min], [permite_campaign], [ordem_sequencia_pref])
    VALUES ('ACO_ALTA_LIGA', 'Aço Alta Liga', 90.00, 0, 4);
GO

-- ============================================================
-- MATRIZ DE COMPATIBILIDADE ENTRE FAMÍLIAS DE LIGA
-- 12 registros (4 famílias x 3 combinações cada)
-- ACO_ALTA_LIGA → ACO_INOX é a transição PROIBIDA
-- ============================================================
PRINT '>> Inserindo matriz de compatibilidade de familias de liga...';

-- Obter IDs das famílias para montar a matriz
DECLARE @id_carbono   SMALLINT = (SELECT [id] FROM [dbo].[familia_liga] WHERE [codigo] = 'ACO_CARBONO');
DECLARE @id_inox      SMALLINT = (SELECT [id] FROM [dbo].[familia_liga] WHERE [codigo] = 'ACO_INOX');
DECLARE @id_ferram    SMALLINT = (SELECT [id] FROM [dbo].[familia_liga] WHERE [codigo] = 'ACO_FERRAMENTA');
DECLARE @id_alta      SMALLINT = (SELECT [id] FROM [dbo].[familia_liga] WHERE [codigo] = 'ACO_ALTA_LIGA');

-- ACO_CARBONO → demais
IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_carbono AND [id_familia_para] = @id_inox)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_carbono, @id_inox, 45.00, 1, 'Carbono para Inox - limpeza padrão');

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_carbono AND [id_familia_para] = @id_ferram)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_carbono, @id_ferram, 40.00, 1, 'Carbono para Ferramenta - troca moderada');

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_carbono AND [id_familia_para] = @id_alta)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_carbono, @id_alta, 60.00, 1, 'Carbono para Alta Liga - limpeza intensiva');

-- ACO_INOX → demais
IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_inox AND [id_familia_para] = @id_carbono)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_inox, @id_carbono, 35.00, 1, 'Inox para Carbono - setup rápido');

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_inox AND [id_familia_para] = @id_ferram)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_inox, @id_ferram, 50.00, 1, 'Inox para Ferramenta - setup intermediário');

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_inox AND [id_familia_para] = @id_alta)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_inox, @id_alta, 55.00, 1, 'Inox para Alta Liga - troca moderada');

-- ACO_FERRAMENTA → demais
IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_ferram AND [id_familia_para] = @id_carbono)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_ferram, @id_carbono, 40.00, 1, 'Ferramenta para Carbono - limpeza padrão');

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_ferram AND [id_familia_para] = @id_inox)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_ferram, @id_inox, 50.00, 1, 'Ferramenta para Inox - troca moderada');

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_ferram AND [id_familia_para] = @id_alta)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_ferram, @id_alta, 65.00, 1, 'Ferramenta para Alta Liga - setup longo');

-- ACO_ALTA_LIGA → demais (ATENÇÃO: Alta Liga → Inox é PROIBIDO)
IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_alta AND [id_familia_para] = @id_carbono)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_alta, @id_carbono, 70.00, 1, 'Alta Liga para Carbono - limpeza intensiva');

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_alta AND [id_familia_para] = @id_inox)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_alta, @id_inox, 0.00, 0, 'PROIBIDO - Risco de contaminação metalúrgica. Alta Liga para Inox não permitido.');

IF NOT EXISTS (SELECT 1 FROM [dbo].[familia_liga_compatibilidade] WHERE [id_familia_de] = @id_alta AND [id_familia_para] = @id_ferram)
    INSERT INTO [dbo].[familia_liga_compatibilidade] ([id_familia_de], [id_familia_para], [setup_min], [permitido], [observacoes])
    VALUES (@id_alta, @id_ferram, 75.00, 1, 'Alta Liga para Ferramenta - setup extensivo');
GO

-- ============================================================
-- TIPOS DE PRODUTO
-- ============================================================
PRINT '>> Inserindo tipos de produto...';

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_produto] WHERE [codigo] = 'ACO_BRUTO')
    INSERT INTO [dbo].[tipo_produto] ([codigo], [descricao]) VALUES ('ACO_BRUTO', 'Aço Bruto (Lingote)');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_produto] WHERE [codigo] = 'SEMIACABADO')
    INSERT INTO [dbo].[tipo_produto] ([codigo], [descricao]) VALUES ('SEMIACABADO', 'Produto Semiacabado (Tarugo/Bloco)');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_produto] WHERE [codigo] = 'LAM_QUENTE')
    INSERT INTO [dbo].[tipo_produto] ([codigo], [descricao]) VALUES ('LAM_QUENTE', 'Laminado a Quente');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_produto] WHERE [codigo] = 'LAM_FRIO')
    INSERT INTO [dbo].[tipo_produto] ([codigo], [descricao]) VALUES ('LAM_FRIO', 'Laminado a Frio');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_produto] WHERE [codigo] = 'TREFILADO')
    INSERT INTO [dbo].[tipo_produto] ([codigo], [descricao]) VALUES ('TREFILADO', 'Trefilado');
GO

-- ============================================================
-- TIPOS DE EQUIPAMENTO
-- ============================================================
PRINT '>> Inserindo tipos de equipamento...';

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_equipamento] WHERE [codigo] = 'FEA')
    INSERT INTO [dbo].[tipo_equipamento] ([codigo], [descricao]) VALUES ('FEA', 'Forno Elétrico a Arco');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_equipamento] WHERE [codigo] = 'FPA')
    INSERT INTO [dbo].[tipo_equipamento] ([codigo], [descricao]) VALUES ('FPA', 'Forno Panela (Refino)');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_equipamento] WHERE [codigo] = 'LIC')
    INSERT INTO [dbo].[tipo_equipamento] ([codigo], [descricao]) VALUES ('LIC', 'Lingotamento Contínuo');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_equipamento] WHERE [codigo] = 'LAM')
    INSERT INTO [dbo].[tipo_equipamento] ([codigo], [descricao]) VALUES ('LAM', 'Laminador');
GO

-- ============================================================
-- TURNOS
-- ============================================================
PRINT '>> Inserindo turnos...';

IF NOT EXISTS (SELECT 1 FROM [dbo].[turno] WHERE [codigo] = 'MANHA')
    INSERT INTO [dbo].[turno] ([codigo], [descricao], [hora_inicio], [hora_fim], [horas_disponiveis])
    VALUES ('MANHA', 'Turno Manhã', '06:00', '14:00', 8.00);

IF NOT EXISTS (SELECT 1 FROM [dbo].[turno] WHERE [codigo] = 'TARDE')
    INSERT INTO [dbo].[turno] ([codigo], [descricao], [hora_inicio], [hora_fim], [horas_disponiveis])
    VALUES ('TARDE', 'Turno Tarde', '14:00', '22:00', 8.00);

IF NOT EXISTS (SELECT 1 FROM [dbo].[turno] WHERE [codigo] = 'NOITE')
    INSERT INTO [dbo].[turno] ([codigo], [descricao], [hora_inicio], [hora_fim], [horas_disponiveis])
    VALUES ('NOITE', 'Turno Noite', '22:00', '06:00', 8.00);
GO

-- ============================================================
-- MOTIVOS DE PARADA (com categorias OEE diversas)
-- ============================================================
PRINT '>> Inserindo motivos de parada...';

IF NOT EXISTS (SELECT 1 FROM [dbo].[motivo_parada] WHERE [codigo] = 'MANUT_CORRETIVA')
    INSERT INTO [dbo].[motivo_parada] ([codigo], [descricao], [categoria_oee], [impacta_oee])
    VALUES ('MANUT_CORRETIVA', 'Manutenção Corretiva', 'DISPONIBILIDADE', 1);

IF NOT EXISTS (SELECT 1 FROM [dbo].[motivo_parada] WHERE [codigo] = 'MANUT_PREVENTIVA')
    INSERT INTO [dbo].[motivo_parada] ([codigo], [descricao], [categoria_oee], [impacta_oee])
    VALUES ('MANUT_PREVENTIVA', 'Manutenção Preventiva Programada', 'PLANEJADA', 0);

IF NOT EXISTS (SELECT 1 FROM [dbo].[motivo_parada] WHERE [codigo] = 'SETUP_TROCA')
    INSERT INTO [dbo].[motivo_parada] ([codigo], [descricao], [categoria_oee], [impacta_oee])
    VALUES ('SETUP_TROCA', 'Setup / Troca de Liga', 'DISPONIBILIDADE', 1);

IF NOT EXISTS (SELECT 1 FROM [dbo].[motivo_parada] WHERE [codigo] = 'FALTA_MATERIAL')
    INSERT INTO [dbo].[motivo_parada] ([codigo], [descricao], [categoria_oee], [impacta_oee])
    VALUES ('FALTA_MATERIAL', 'Falta de Matéria-Prima', 'DISPONIBILIDADE', 1);

IF NOT EXISTS (SELECT 1 FROM [dbo].[motivo_parada] WHERE [codigo] = 'AJUSTE_PROCESSO')
    INSERT INTO [dbo].[motivo_parada] ([codigo], [descricao], [categoria_oee], [impacta_oee])
    VALUES ('AJUSTE_PROCESSO', 'Ajuste de Processo / Parâmetros', 'PERFORMANCE', 1);
GO

-- ============================================================
-- TIPOS DE DEFEITO
-- ============================================================
PRINT '>> Inserindo tipos de defeito...';

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_defeito] WHERE [codigo] = 'TRINCA_SUPERF')
    INSERT INTO [dbo].[tipo_defeito] ([codigo], [descricao], [classificacao])
    VALUES ('TRINCA_SUPERF', 'Trinca Superficial', 'CRITICO');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_defeito] WHERE [codigo] = 'INCLUSAO')
    INSERT INTO [dbo].[tipo_defeito] ([codigo], [descricao], [classificacao])
    VALUES ('INCLUSAO', 'Inclusão Não-Metálica', 'CRITICO');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_defeito] WHERE [codigo] = 'FORA_DIMENS')
    INSERT INTO [dbo].[tipo_defeito] ([codigo], [descricao], [classificacao])
    VALUES ('FORA_DIMENS', 'Fora de Dimensão Especificada', 'MAIOR');

IF NOT EXISTS (SELECT 1 FROM [dbo].[tipo_defeito] WHERE [codigo] = 'MARCA_SUPERF')
    INSERT INTO [dbo].[tipo_defeito] ([codigo], [descricao], [classificacao])
    VALUES ('MARCA_SUPERF', 'Marca Superficial / Risco', 'MENOR');
GO

-- ============================================================
-- USUÁRIO ADMINISTRADOR
-- ============================================================
PRINT '>> Inserindo usuario administrador...';

IF NOT EXISTS (SELECT 1 FROM [dbo].[usuario] WHERE [login_rede] = 'DOMINIO\admin')
    INSERT INTO [dbo].[usuario] ([login_rede], [nome_completo], [email], [perfil], [ativo])
    VALUES ('DOMINIO\admin', 'Administrador do Sistema', 'admin@meslight.local', 'ADMIN', 1);
GO

PRINT '============================================================';
PRINT '>> Dados iniciais inseridos com sucesso!';
PRINT '============================================================';
GO
