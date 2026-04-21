-- ============================================================
-- MES Light - Sistema MES para Siderurgia
-- Script 02: Criação das Tabelas
-- Ordem de criação respeitando dependências de FK
-- ============================================================

USE [meslight];
GO

-- ============================================================
-- DOMÍNIO: CONFIGURAÇÃO GERAL
-- ============================================================

-- Tabela de usuários do sistema (autenticação via login de rede)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[usuario]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[usuario] (
        [id]              INT           IDENTITY(1,1) NOT NULL,
        [login_rede]      VARCHAR(60)   NOT NULL,
        [nome_completo]   VARCHAR(150)  NOT NULL,
        [email]           VARCHAR(150)  NULL,
        [perfil]          VARCHAR(30)   NOT NULL DEFAULT 'OPERADOR',
        [ativo]           BIT           NOT NULL DEFAULT 1,
        [ultimo_acesso]   DATETIME2     NULL,
        [criado_em]       DATETIME2     NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_usuario] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_usuario_login_rede] UNIQUE ([login_rede])
    );
    PRINT '>> Tabela [usuario] criada.';
END
GO

-- Motivos de parada de produção (classificados por categoria OEE)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[motivo_parada]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[motivo_parada] (
        [id]            SMALLINT      IDENTITY(1,1) NOT NULL,
        [codigo]        VARCHAR(20)   NOT NULL,
        [descricao]     VARCHAR(150)  NOT NULL,
        [categoria_oee] VARCHAR(20)   NOT NULL,
        [impacta_oee]   BIT           NOT NULL DEFAULT 1,
        [ativo]         BIT           NOT NULL DEFAULT 1,
        CONSTRAINT [PK_motivo_parada] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_motivo_parada_codigo] UNIQUE ([codigo])
    );
    PRINT '>> Tabela [motivo_parada] criada.';
END
GO

-- Tipos de defeito para classificação de refugo/retrabalho
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[tipo_defeito]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[tipo_defeito] (
        [id]             SMALLINT      IDENTITY(1,1) NOT NULL,
        [codigo]         VARCHAR(20)   NOT NULL,
        [descricao]      VARCHAR(150)  NOT NULL,
        [classificacao]  VARCHAR(20)   NOT NULL,
        [ativo]          BIT           NOT NULL DEFAULT 1,
        CONSTRAINT [PK_tipo_defeito] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_tipo_defeito_codigo] UNIQUE ([codigo])
    );
    PRINT '>> Tabela [tipo_defeito] criada.';
END
GO

-- ============================================================
-- DOMÍNIO: PRODUTO
-- ============================================================

-- Unidades de medida (KG, TON, UN, etc.)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[unidade_medida]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[unidade_medida] (
        [id]        SMALLINT     IDENTITY(1,1) NOT NULL,
        [sigla]     VARCHAR(10)  NOT NULL,
        [descricao] VARCHAR(60)  NOT NULL,
        [ativo]     BIT          NOT NULL DEFAULT 1,
        CONSTRAINT [PK_unidade_medida] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_unidade_medida_sigla] UNIQUE ([sigla])
    );
    PRINT '>> Tabela [unidade_medida] criada.';
END
GO

-- Famílias de liga (agrupamento metalúrgico dos produtos)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[familia_liga]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[familia_liga] (
        [id]                    SMALLINT       IDENTITY(1,1) NOT NULL,
        [codigo]                VARCHAR(20)    NOT NULL,
        [descricao]             VARCHAR(150)   NOT NULL,
        [setup_troca_min]       DECIMAL(8,2)   NOT NULL DEFAULT 0,
        [permite_campaign]      BIT            NOT NULL DEFAULT 1,
        [ordem_sequencia_pref]  SMALLINT       NULL,
        [observacoes]           NVARCHAR(MAX)  NULL,
        [ativo]                 BIT            NOT NULL DEFAULT 1,
        CONSTRAINT [PK_familia_liga] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_familia_liga_codigo] UNIQUE ([codigo])
    );
    PRINT '>> Tabela [familia_liga] criada.';
END
GO

-- Matriz de compatibilidade entre famílias de liga (controle de setup entre trocas)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[familia_liga_compatibilidade]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[familia_liga_compatibilidade] (
        [id]              SMALLINT      IDENTITY(1,1) NOT NULL,
        [id_familia_de]   SMALLINT      NOT NULL,
        [id_familia_para] SMALLINT      NOT NULL,
        [setup_min]       DECIMAL(8,2)  NOT NULL,
        [permitido]       BIT           NOT NULL DEFAULT 1,
        [observacoes]     VARCHAR(255)  NULL,
        CONSTRAINT [PK_familia_liga_compatibilidade] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_familia_liga_compat_de_para] UNIQUE ([id_familia_de], [id_familia_para]),
        CONSTRAINT [FK_familia_liga_compat_de] FOREIGN KEY ([id_familia_de]) REFERENCES [dbo].[familia_liga]([id]),
        CONSTRAINT [FK_familia_liga_compat_para] FOREIGN KEY ([id_familia_para]) REFERENCES [dbo].[familia_liga]([id])
    );
    PRINT '>> Tabela [familia_liga_compatibilidade] criada.';
END
GO

-- Tipos de produto (bruto, semiacabado, laminado, etc.)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[tipo_produto]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[tipo_produto] (
        [id]        SMALLINT      IDENTITY(1,1) NOT NULL,
        [codigo]    VARCHAR(20)   NOT NULL,
        [descricao] VARCHAR(100)  NOT NULL,
        [ativo]     BIT           NOT NULL DEFAULT 1,
        CONSTRAINT [PK_tipo_produto] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_tipo_produto_codigo] UNIQUE ([codigo])
    );
    PRINT '>> Tabela [tipo_produto] criada.';
END
GO

-- Cadastro de produtos (ligas de aço e derivados)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[produto]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[produto] (
        [id]                INT            IDENTITY(1,1) NOT NULL,
        [codigo]            VARCHAR(30)    NOT NULL,
        [descricao]         VARCHAR(150)   NOT NULL,
        [descricao_curta]   VARCHAR(60)    NULL,
        [id_tipo_produto]   SMALLINT       NOT NULL,
        [id_familia_liga]   SMALLINT       NOT NULL,
        [id_unidade]        SMALLINT       NOT NULL,
        [lote_minimo_kg]    DECIMAL(12,3)  NOT NULL,
        [lote_maximo_kg]    DECIMAL(12,3)  NOT NULL,
        [lote_padrao_kg]    DECIMAL(12,3)  NOT NULL,
        [lote_multiplo_kg]  DECIMAL(12,3)  NULL DEFAULT 0,
        [politica_residuo]  VARCHAR(20)    NOT NULL DEFAULT 'NOVA_OP',
        [permite_campaign]  BIT            NOT NULL DEFAULT 1,
        [lead_time_dias]    SMALLINT       NULL DEFAULT 0,
        [observacoes]       NVARCHAR(MAX)  NULL,
        [ativo]             BIT            NOT NULL DEFAULT 1,
        [criado_em]         DATETIME2      NOT NULL DEFAULT GETDATE(),
        [atualizado_em]     DATETIME2      NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_produto] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_produto_codigo] UNIQUE ([codigo]),
        CONSTRAINT [FK_produto_tipo_produto] FOREIGN KEY ([id_tipo_produto]) REFERENCES [dbo].[tipo_produto]([id]),
        CONSTRAINT [FK_produto_familia_liga] FOREIGN KEY ([id_familia_liga]) REFERENCES [dbo].[familia_liga]([id]),
        CONSTRAINT [FK_produto_unidade_medida] FOREIGN KEY ([id_unidade]) REFERENCES [dbo].[unidade_medida]([id]),
        CONSTRAINT [chk_lote_minmax] CHECK ([lote_minimo_kg] > 0 AND [lote_maximo_kg] >= [lote_minimo_kg] AND [lote_padrao_kg] >= [lote_minimo_kg] AND [lote_padrao_kg] <= [lote_maximo_kg]),
        CONSTRAINT [chk_multiplo] CHECK ([lote_multiplo_kg] = 0 OR [lote_multiplo_kg] <= [lote_minimo_kg])
    );
    PRINT '>> Tabela [produto] criada.';
END
GO

-- Regras de negócio parametrizáveis por produto (ex.: faixa de temperatura, composição)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[produto_regra]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[produto_regra] (
        [id]             INT            IDENTITY(1,1) NOT NULL,
        [id_produto]     INT            NOT NULL,
        [tipo_regra]     VARCHAR(40)    NOT NULL,
        [parametro]      VARCHAR(80)    NOT NULL,
        [valor_min]      DECIMAL(14,4)  NULL,
        [valor_max]      DECIMAL(14,4)  NULL,
        [valor_nominal]  DECIMAL(14,4)  NULL,
        [unidade]        VARCHAR(20)    NULL,
        [aplicar_em]     VARCHAR(20)    NOT NULL DEFAULT 'EXPLOSAO',
        [acao_violacao]  VARCHAR(20)    NOT NULL DEFAULT 'ALERTAR',
        [mensagem]       VARCHAR(255)   NULL,
        [ativo]          BIT            NOT NULL DEFAULT 1,
        CONSTRAINT [PK_produto_regra] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_produto_regra_tipo_param] UNIQUE ([id_produto], [tipo_regra], [parametro]),
        CONSTRAINT [FK_produto_regra_produto] FOREIGN KEY ([id_produto]) REFERENCES [dbo].[produto]([id])
    );
    PRINT '>> Tabela [produto_regra] criada.';
END
GO

-- Cadastro de insumos (matérias-primas, ligas, aditivos)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[insumo]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[insumo] (
        [id]              INT            IDENTITY(1,1) NOT NULL,
        [codigo]          VARCHAR(30)    NOT NULL,
        [descricao]       VARCHAR(150)   NOT NULL,
        [tipo]            VARCHAR(20)    NOT NULL,
        [id_unidade]      SMALLINT       NOT NULL,
        [estoque_minimo]  DECIMAL(12,4)  NULL DEFAULT 0,
        [observacoes]     NVARCHAR(MAX)  NULL,
        [ativo]           BIT            NOT NULL DEFAULT 1,
        [criado_em]       DATETIME2      NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_insumo] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_insumo_codigo] UNIQUE ([codigo]),
        CONSTRAINT [FK_insumo_unidade_medida] FOREIGN KEY ([id_unidade]) REFERENCES [dbo].[unidade_medida]([id])
    );
    PRINT '>> Tabela [insumo] criada.';
END
GO

-- ============================================================
-- DOMÍNIO: RECURSOS
-- ============================================================

-- Tipos de equipamento (FEA, FPA, LIC, LAM, etc.)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[tipo_equipamento]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[tipo_equipamento] (
        [id]        SMALLINT      IDENTITY(1,1) NOT NULL,
        [codigo]    VARCHAR(20)   NOT NULL,
        [descricao] VARCHAR(100)  NOT NULL,
        [ativo]     BIT           NOT NULL DEFAULT 1,
        CONSTRAINT [PK_tipo_equipamento] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_tipo_equipamento_codigo] UNIQUE ([codigo])
    );
    PRINT '>> Tabela [tipo_equipamento] criada.';
END
GO

-- Cadastro de equipamentos (fornos, laminadores, lingoteiras)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[equipamento]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[equipamento] (
        [id]              INT            IDENTITY(1,1) NOT NULL,
        [codigo]          VARCHAR(30)    NOT NULL,
        [descricao]       VARCHAR(150)   NOT NULL,
        [id_tipo]         SMALLINT       NOT NULL,
        [numero_serie]    VARCHAR(60)    NULL,
        [fabricante]      VARCHAR(100)   NULL,
        [modelo]          VARCHAR(100)   NULL,
        [ano_fabricacao]  SMALLINT       NULL,
        [data_aquisicao]  DATE           NULL,
        [ativo]           BIT            NOT NULL DEFAULT 1,
        [observacoes]     NVARCHAR(MAX)  NULL,
        CONSTRAINT [PK_equipamento] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_equipamento_codigo] UNIQUE ([codigo]),
        CONSTRAINT [FK_equipamento_tipo_equipamento] FOREIGN KEY ([id_tipo]) REFERENCES [dbo].[tipo_equipamento]([id])
    );
    PRINT '>> Tabela [equipamento] criada.';
END
GO

-- Atributos customizáveis do equipamento (chave-valor)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[equip_atributo]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[equip_atributo] (
        [id]              INT          IDENTITY(1,1) NOT NULL,
        [id_equipamento]  INT          NOT NULL,
        [atributo]        VARCHAR(80)  NOT NULL,
        [valor]           VARCHAR(200) NOT NULL,
        CONSTRAINT [PK_equip_atributo] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_equip_atributo_equip_attr] UNIQUE ([id_equipamento], [atributo]),
        CONSTRAINT [FK_equip_atributo_equipamento] FOREIGN KEY ([id_equipamento]) REFERENCES [dbo].[equipamento]([id])
    );
    PRINT '>> Tabela [equip_atributo] criada.';
END
GO

-- Turnos de trabalho
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[turno]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[turno] (
        [id]                SMALLINT      IDENTITY(1,1) NOT NULL,
        [codigo]            VARCHAR(20)   NOT NULL,
        [descricao]         VARCHAR(80)   NOT NULL,
        [hora_inicio]       TIME          NOT NULL,
        [hora_fim]          TIME          NOT NULL,
        [horas_disponiveis] DECIMAL(4,2)  NOT NULL,
        [ativo]             BIT           NOT NULL DEFAULT 1,
        CONSTRAINT [PK_turno] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_turno_codigo] UNIQUE ([codigo])
    );
    PRINT '>> Tabela [turno] criada.';
END
GO

-- Cadastro de operadores de produção
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[operador]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[operador] (
        [id]              INT           IDENTITY(1,1) NOT NULL,
        [matricula]       VARCHAR(30)   NOT NULL,
        [nome]            VARCHAR(150)  NOT NULL,
        [id_turno_padrao] SMALLINT      NULL,
        [funcao]          VARCHAR(80)   NULL,
        [ativo]           BIT           NOT NULL DEFAULT 1,
        [criado_em]       DATETIME2     NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_operador] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_operador_matricula] UNIQUE ([matricula]),
        CONSTRAINT [FK_operador_turno] FOREIGN KEY ([id_turno_padrao]) REFERENCES [dbo].[turno]([id])
    );
    PRINT '>> Tabela [operador] criada.';
END
GO

-- ============================================================
-- DOMÍNIO: ESTRUTURA DE PRODUÇÃO
-- ============================================================

-- Roteiro de produção (sequência de operações para fabricar um produto)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[roteiro_producao]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[roteiro_producao] (
        [id]             INT            IDENTITY(1,1) NOT NULL,
        [id_produto]     INT            NOT NULL,
        [versao]         SMALLINT       NOT NULL DEFAULT 1,
        [descricao]      VARCHAR(150)   NULL,
        [vigente]        BIT            NOT NULL DEFAULT 0,
        [data_vigencia]  DATE           NULL,
        [observacoes]    NVARCHAR(MAX)  NULL,
        [criado_por]     INT            NULL,
        [criado_em]      DATETIME2      NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_roteiro_producao] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_roteiro_producao_prod_versao] UNIQUE ([id_produto], [versao]),
        CONSTRAINT [FK_roteiro_producao_produto] FOREIGN KEY ([id_produto]) REFERENCES [dbo].[produto]([id]),
        CONSTRAINT [FK_roteiro_producao_usuario] FOREIGN KEY ([criado_por]) REFERENCES [dbo].[usuario]([id])
    );
    PRINT '>> Tabela [roteiro_producao] criada.';
END
GO

-- Operações dentro de um roteiro de produção (cada etapa do processo)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[operacao_roteiro]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[operacao_roteiro] (
        [id]               INT            IDENTITY(1,1) NOT NULL,
        [id_roteiro]       INT            NOT NULL,
        [sequencia]        SMALLINT       NOT NULL,
        [descricao]        VARCHAR(150)   NOT NULL,
        [id_tipo_equip]    SMALLINT       NULL,
        [tempo_setup_min]  DECIMAL(8,2)   NULL DEFAULT 0,
        [tempo_ciclo_min]  DECIMAL(8,4)   NOT NULL,
        [requer_operador]  BIT            NULL DEFAULT 1,
        [instrucoes]       NVARCHAR(MAX)  NULL,
        [ativo]            BIT            NOT NULL DEFAULT 1,
        CONSTRAINT [PK_operacao_roteiro] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_operacao_roteiro_rot_seq] UNIQUE ([id_roteiro], [sequencia]),
        CONSTRAINT [FK_operacao_roteiro_roteiro] FOREIGN KEY ([id_roteiro]) REFERENCES [dbo].[roteiro_producao]([id]),
        CONSTRAINT [FK_operacao_roteiro_tipo_equip] FOREIGN KEY ([id_tipo_equip]) REFERENCES [dbo].[tipo_equipamento]([id])
    );
    PRINT '>> Tabela [operacao_roteiro] criada.';
END
GO

-- Lista de materiais (BOM - Bill of Materials)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[lista_materiais]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[lista_materiais] (
        [id]               INT            IDENTITY(1,1) NOT NULL,
        [id_produto]       INT            NOT NULL,
        [versao]           SMALLINT       NOT NULL DEFAULT 1,
        [vigente]          BIT            NOT NULL DEFAULT 0,
        [quantidade_base]  DECIMAL(12,4)  NOT NULL DEFAULT 1,
        [observacoes]      NVARCHAR(MAX)  NULL,
        [criado_em]        DATETIME2      NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_lista_materiais] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_lista_materiais_prod_versao] UNIQUE ([id_produto], [versao]),
        CONSTRAINT [FK_lista_materiais_produto] FOREIGN KEY ([id_produto]) REFERENCES [dbo].[produto]([id])
    );
    PRINT '>> Tabela [lista_materiais] criada.';
END
GO

-- Itens da lista de materiais (insumos necessários por operação)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[lista_materiais_item]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[lista_materiais_item] (
        [id]               INT            IDENTITY(1,1) NOT NULL,
        [id_lista]         INT            NOT NULL,
        [id_insumo]        INT            NOT NULL,
        [quantidade]       DECIMAL(12,6)  NOT NULL,
        [percentual_perda] DECIMAL(5,2)   NULL DEFAULT 0,
        [id_operacao]      INT            NULL,
        [observacoes]      VARCHAR(200)   NULL,
        CONSTRAINT [PK_lista_materiais_item] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [FK_lista_materiais_item_lista] FOREIGN KEY ([id_lista]) REFERENCES [dbo].[lista_materiais]([id]),
        CONSTRAINT [FK_lista_materiais_item_insumo] FOREIGN KEY ([id_insumo]) REFERENCES [dbo].[insumo]([id]),
        CONSTRAINT [FK_lista_materiais_item_operacao] FOREIGN KEY ([id_operacao]) REFERENCES [dbo].[operacao_roteiro]([id])
    );
    PRINT '>> Tabela [lista_materiais_item] criada.';
END
GO

-- Parâmetros de qualidade por operação (especificações de controle)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[parametro_qualidade]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[parametro_qualidade] (
        [id]             INT            IDENTITY(1,1) NOT NULL,
        [id_operacao]    INT            NOT NULL,
        [descricao]      VARCHAR(150)   NOT NULL,
        [tipo_valor]     VARCHAR(20)    NOT NULL,
        [valor_minimo]   DECIMAL(14,4)  NULL,
        [valor_maximo]   DECIMAL(14,4)  NULL,
        [valor_nominal]  DECIMAL(14,4)  NULL,
        [unidade]        VARCHAR(20)    NULL,
        [opcoes_lista]   NVARCHAR(MAX)  NULL,
        [obrigatorio]    BIT            NOT NULL DEFAULT 1,
        [ativo]          BIT            NOT NULL DEFAULT 1,
        CONSTRAINT [PK_parametro_qualidade] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [FK_parametro_qualidade_operacao] FOREIGN KEY ([id_operacao]) REFERENCES [dbo].[operacao_roteiro]([id])
    );
    PRINT '>> Tabela [parametro_qualidade] criada.';
END
GO

-- Calendário de produção (feriados, manutenções programadas, paradas planejadas)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[calendario_producao]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[calendario_producao] (
        [id]              INT           IDENTITY(1,1) NOT NULL,
        [data]            DATE          NOT NULL,
        [tipo]            VARCHAR(20)   NOT NULL,
        [descricao]       VARCHAR(150)  NOT NULL,
        [id_equipamento]  INT           NULL,
        [hora_inicio]     TIME          NULL,
        [hora_fim]        TIME          NULL,
        [criado_por]      INT           NULL,
        [criado_em]       DATETIME2     NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_calendario_producao] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [FK_calendario_producao_equipamento] FOREIGN KEY ([id_equipamento]) REFERENCES [dbo].[equipamento]([id]),
        CONSTRAINT [FK_calendario_producao_usuario] FOREIGN KEY ([criado_por]) REFERENCES [dbo].[usuario]([id])
    );
    PRINT '>> Tabela [calendario_producao] criada.';
END
GO

-- ============================================================
-- DOMÍNIO: EXECUÇÃO
-- ============================================================

-- Ordens de venda (demanda do cliente)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[ordem_venda]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[ordem_venda] (
        [id]              INT            IDENTITY(1,1) NOT NULL,
        [numero]          VARCHAR(30)    NOT NULL,
        [id_produto]      INT            NOT NULL,
        [quantidade_kg]   DECIMAL(12,3)  NOT NULL,
        [cliente_nome]    VARCHAR(200)   NOT NULL,
        [cliente_cnpj]    VARCHAR(20)    NULL,
        [cliente_ref]     VARCHAR(80)    NULL,
        [data_emissao]    DATE           NOT NULL,
        [data_entrega]    DATE           NOT NULL,
        [status]          VARCHAR(20)    NOT NULL DEFAULT 'ABERTA',
        [observacoes]     NVARCHAR(MAX)  NULL,
        [criado_por]      INT            NULL,
        [criado_em]       DATETIME2      NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_ordem_venda] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_ordem_venda_numero] UNIQUE ([numero]),
        CONSTRAINT [FK_ordem_venda_produto] FOREIGN KEY ([id_produto]) REFERENCES [dbo].[produto]([id]),
        CONSTRAINT [FK_ordem_venda_usuario] FOREIGN KEY ([criado_por]) REFERENCES [dbo].[usuario]([id])
    );
    PRINT '>> Tabela [ordem_venda] criada.';
END
GO

-- Ordens de produção (planejamento e execução da fabricação)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[ordem_producao]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[ordem_producao] (
        [id]              INT            IDENTITY(1,1) NOT NULL,
        [numero]          VARCHAR(30)    NOT NULL,
        [id_ordem_venda]  INT            NULL,
        [id_produto]      INT            NOT NULL,
        [id_roteiro]      INT            NOT NULL,
        [id_lista_mat]    INT            NULL,
        [quantidade]      DECIMAL(12,4)  NOT NULL,
        [data_prevista]   DATE           NOT NULL,
        [data_inicio]     DATETIME2      NULL,
        [data_fim]        DATETIME2      NULL,
        [status]          VARCHAR(20)    NOT NULL DEFAULT 'PLANEJADA',
        [prioridade]      SMALLINT       NULL DEFAULT 5,
        [is_campaign]     BIT            NOT NULL DEFAULT 0,
        [campaign_id]     INT            NULL,
        [observacoes]     NVARCHAR(MAX)  NULL,
        [criado_por]      INT            NULL,
        [criado_em]       DATETIME2      NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_ordem_producao] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_ordem_producao_numero] UNIQUE ([numero]),
        CONSTRAINT [FK_ordem_producao_ordem_venda] FOREIGN KEY ([id_ordem_venda]) REFERENCES [dbo].[ordem_venda]([id]),
        CONSTRAINT [FK_ordem_producao_produto] FOREIGN KEY ([id_produto]) REFERENCES [dbo].[produto]([id]),
        CONSTRAINT [FK_ordem_producao_roteiro] FOREIGN KEY ([id_roteiro]) REFERENCES [dbo].[roteiro_producao]([id]),
        CONSTRAINT [FK_ordem_producao_lista_mat] FOREIGN KEY ([id_lista_mat]) REFERENCES [dbo].[lista_materiais]([id]),
        CONSTRAINT [FK_ordem_producao_usuario] FOREIGN KEY ([criado_por]) REFERENCES [dbo].[usuario]([id])
    );
    PRINT '>> Tabela [ordem_producao] criada.';
END
GO

-- Vínculo N:N entre Ordens de Produção e Ordens de Venda (alocação parcial)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[op_ordem_venda_link]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[op_ordem_venda_link] (
        [id]                    INT            IDENTITY(1,1) NOT NULL,
        [id_op]                 INT            NOT NULL,
        [id_ov]                 INT            NOT NULL,
        [quantidade_alocada_kg] DECIMAL(12,3)  NOT NULL,
        CONSTRAINT [PK_op_ordem_venda_link] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [UQ_op_ordem_venda_link_op_ov] UNIQUE ([id_op], [id_ov]),
        CONSTRAINT [FK_op_ordem_venda_link_op] FOREIGN KEY ([id_op]) REFERENCES [dbo].[ordem_producao]([id]),
        CONSTRAINT [FK_op_ordem_venda_link_ov] FOREIGN KEY ([id_ov]) REFERENCES [dbo].[ordem_venda]([id])
    );
    PRINT '>> Tabela [op_ordem_venda_link] criada.';
END
GO

-- Operações instanciadas de uma OP (cópia do roteiro para execução)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[op_operacao]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[op_operacao] (
        [id]                INT            IDENTITY(1,1) NOT NULL,
        [id_op]             INT            NOT NULL,
        [id_operacao_rot]   INT            NOT NULL,
        [sequencia]         SMALLINT       NOT NULL,
        [descricao]         VARCHAR(150)   NOT NULL,
        [id_equipamento]    INT            NULL,
        [tempo_setup_min]   DECIMAL(8,2)   NULL,
        [tempo_ciclo_min]   DECIMAL(8,4)   NULL,
        [status]            VARCHAR(20)    NOT NULL DEFAULT 'PENDENTE',
        [data_inicio]       DATETIME2      NULL,
        [data_fim]          DATETIME2      NULL,
        CONSTRAINT [PK_op_operacao] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [FK_op_operacao_ordem_producao] FOREIGN KEY ([id_op]) REFERENCES [dbo].[ordem_producao]([id]),
        CONSTRAINT [FK_op_operacao_operacao_roteiro] FOREIGN KEY ([id_operacao_rot]) REFERENCES [dbo].[operacao_roteiro]([id]),
        CONSTRAINT [FK_op_operacao_equipamento] FOREIGN KEY ([id_equipamento]) REFERENCES [dbo].[equipamento]([id])
    );
    PRINT '>> Tabela [op_operacao] criada.';
END
GO

-- Apontamentos de produção (registro de quantidade produzida, refugo, qualidade)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[apontamento]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[apontamento] (
        [id]                    INT            IDENTITY(1,1) NOT NULL,
        [id_op_operacao]        INT            NOT NULL,
        [id_operador]           INT            NULL,
        [id_equipamento]        INT            NULL,
        [id_turno]              SMALLINT       NULL,
        [data_apontamento]      DATE           NOT NULL,
        [hora_inicio]           DATETIME2      NOT NULL,
        [hora_fim]              DATETIME2      NULL,
        [qtde_produzida]        DECIMAL(12,4)  NOT NULL DEFAULT 0,
        [qtde_refugo]           DECIMAL(12,4)  NOT NULL DEFAULT 0,
        [qtde_retrabalho]       DECIMAL(12,4)  NOT NULL DEFAULT 0,
        [id_tipo_defeito]       SMALLINT       NULL,
        [resultado_qualidade]   NVARCHAR(MAX)  NULL,
        [observacoes]           NVARCHAR(MAX)  NULL,
        [criado_por]            INT            NULL,
        [criado_em]             DATETIME2      NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_apontamento] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [FK_apontamento_op_operacao] FOREIGN KEY ([id_op_operacao]) REFERENCES [dbo].[op_operacao]([id]),
        CONSTRAINT [FK_apontamento_operador] FOREIGN KEY ([id_operador]) REFERENCES [dbo].[operador]([id]),
        CONSTRAINT [FK_apontamento_equipamento] FOREIGN KEY ([id_equipamento]) REFERENCES [dbo].[equipamento]([id]),
        CONSTRAINT [FK_apontamento_turno] FOREIGN KEY ([id_turno]) REFERENCES [dbo].[turno]([id]),
        CONSTRAINT [FK_apontamento_tipo_defeito] FOREIGN KEY ([id_tipo_defeito]) REFERENCES [dbo].[tipo_defeito]([id]),
        CONSTRAINT [FK_apontamento_usuario] FOREIGN KEY ([criado_por]) REFERENCES [dbo].[usuario]([id])
    );
    PRINT '>> Tabela [apontamento] criada.';
END
GO

-- Paradas de produção (eventos que interrompem a operação)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[parada_producao]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[parada_producao] (
        [id]                INT            IDENTITY(1,1) NOT NULL,
        [id_op_operacao]    INT            NOT NULL,
        [id_equipamento]    INT            NULL,
        [id_motivo_parada]  SMALLINT       NOT NULL,
        [hora_inicio]       DATETIME2      NOT NULL,
        [hora_fim]          DATETIME2      NULL,
        [duracao_min]       DECIMAL(8,2)   NULL,
        [observacoes]       NVARCHAR(MAX)  NULL,
        [criado_por]        INT            NULL,
        [criado_em]         DATETIME2      NOT NULL DEFAULT GETDATE(),
        CONSTRAINT [PK_parada_producao] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [FK_parada_producao_op_operacao] FOREIGN KEY ([id_op_operacao]) REFERENCES [dbo].[op_operacao]([id]),
        CONSTRAINT [FK_parada_producao_equipamento] FOREIGN KEY ([id_equipamento]) REFERENCES [dbo].[equipamento]([id]),
        CONSTRAINT [FK_parada_producao_motivo] FOREIGN KEY ([id_motivo_parada]) REFERENCES [dbo].[motivo_parada]([id]),
        CONSTRAINT [FK_parada_producao_usuario] FOREIGN KEY ([criado_por]) REFERENCES [dbo].[usuario]([id])
    );
    PRINT '>> Tabela [parada_producao] criada.';
END
GO

-- Estoque de produção (movimentações de entrada/saída por lote)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[estoque_producao]') AND type = N'U')
BEGIN
    CREATE TABLE [dbo].[estoque_producao] (
        [id]              INT            IDENTITY(1,1) NOT NULL,
        [id_produto]      INT            NOT NULL,
        [id_op]           INT            NULL,
        [lote]            VARCHAR(40)    NULL,
        [quantidade]      DECIMAL(12,4)  NOT NULL,
        [tipo_movimento]  VARCHAR(20)    NOT NULL,
        [data_movimento]  DATETIME2      NOT NULL DEFAULT GETDATE(),
        [referencia_ov]   VARCHAR(30)    NULL,
        [observacoes]     VARCHAR(200)   NULL,
        [criado_por]      INT            NULL,
        CONSTRAINT [PK_estoque_producao] PRIMARY KEY CLUSTERED ([id]),
        CONSTRAINT [FK_estoque_producao_produto] FOREIGN KEY ([id_produto]) REFERENCES [dbo].[produto]([id]),
        CONSTRAINT [FK_estoque_producao_op] FOREIGN KEY ([id_op]) REFERENCES [dbo].[ordem_producao]([id]),
        CONSTRAINT [FK_estoque_producao_usuario] FOREIGN KEY ([criado_por]) REFERENCES [dbo].[usuario]([id])
    );
    PRINT '>> Tabela [estoque_producao] criada.';
END
GO

PRINT '============================================================';
PRINT '>> Todas as tabelas foram criadas com sucesso!';
PRINT '============================================================';
GO
