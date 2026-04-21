-- =========================================================
-- MES Light - Seed Data para Testes
-- Gerado automaticamente - Massa de dados de siderurgia
-- =========================================================

-- LIMPAR DADOS EXISTENTES (ordem de dependência reversa)
DELETE FROM lista_materiais_item;
DELETE FROM lista_materiais;
DELETE FROM parametro_qualidade;
DELETE FROM estoque_producao;
DELETE FROM parada_producao;
DELETE FROM op_operacao;
DELETE FROM op_ordem_venda_link;
DELETE FROM ordem_producao;
DELETE FROM ordem_venda;
DELETE FROM calendario_producao;
DELETE FROM operacao_roteiro;
DELETE FROM roteiro_producao;
DELETE FROM produto_regra;
DELETE FROM equip_atributo;
DELETE FROM operador;
DELETE FROM equipamento;
DELETE FROM insumo;
DELETE FROM produto;
DELETE FROM familia_liga_compatibilidade;
DELETE FROM familia_liga;
DELETE FROM tipo_produto;
DELETE FROM tipo_equipamento;
DELETE FROM turno;
DELETE FROM tipo_defeito;
DELETE FROM motivo_parada;
DELETE FROM unidade_medida;
DELETE FROM usuario;
GO

-- RESET IDENTITY SEEDS
DBCC CHECKIDENT ('unidade_medida', RESEED, 0);
DBCC CHECKIDENT ('tipo_produto', RESEED, 0);
DBCC CHECKIDENT ('tipo_equipamento', RESEED, 0);
DBCC CHECKIDENT ('turno', RESEED, 0);
DBCC CHECKIDENT ('tipo_defeito', RESEED, 0);
DBCC CHECKIDENT ('motivo_parada', RESEED, 0);
DBCC CHECKIDENT ('familia_liga', RESEED, 0);
DBCC CHECKIDENT ('familia_liga_compatibilidade', RESEED, 0);
DBCC CHECKIDENT ('usuario', RESEED, 0);
DBCC CHECKIDENT ('produto', RESEED, 0);
DBCC CHECKIDENT ('insumo', RESEED, 0);
DBCC CHECKIDENT ('equipamento', RESEED, 0);
DBCC CHECKIDENT ('operador', RESEED, 0);
DBCC CHECKIDENT ('roteiro_producao', RESEED, 0);
DBCC CHECKIDENT ('operacao_roteiro', RESEED, 0);
DBCC CHECKIDENT ('lista_materiais', RESEED, 0);
DBCC CHECKIDENT ('lista_materiais_item', RESEED, 0);
DBCC CHECKIDENT ('parametro_qualidade', RESEED, 0);
DBCC CHECKIDENT ('produto_regra', RESEED, 0);
DBCC CHECKIDENT ('equip_atributo', RESEED, 0);
DBCC CHECKIDENT ('calendario_producao', RESEED, 0);
DBCC CHECKIDENT ('ordem_venda', RESEED, 0);
DBCC CHECKIDENT ('ordem_producao', RESEED, 0);
GO

-- =========================================================
-- 1. UNIDADE DE MEDIDA
-- =========================================================
SET IDENTITY_INSERT unidade_medida ON;
INSERT INTO unidade_medida (id, sigla, descricao, ativo) VALUES
(1, 'KG',  'Quilograma', 1),
(2, 'TON', 'Tonelada',   1),
(3, 'UN',  'Unidade',    1),
(4, 'M',   'Metro',      1),
(5, 'L',   'Litro',      1);
SET IDENTITY_INSERT unidade_medida OFF;
GO

-- =========================================================
-- 2. TIPO DE PRODUTO
-- =========================================================
SET IDENTITY_INSERT tipo_produto ON;
INSERT INTO tipo_produto (id, codigo, descricao, ativo) VALUES
(1, 'ABO', 'Aço Bruto (lingote)',  1),
(2, 'LAQ', 'Laminado a Quente',    1),
(3, 'LAF', 'Laminado a Frio',      1),
(4, 'TRE', 'Trefilado',            1),
(5, 'FOR', 'Forjado',              1);
SET IDENTITY_INSERT tipo_produto OFF;
GO

-- =========================================================
-- 3. TIPO DE EQUIPAMENTO
-- =========================================================
SET IDENTITY_INSERT tipo_equipamento ON;
INSERT INTO tipo_equipamento (id, codigo, descricao, ativo) VALUES
(1, 'FEA', 'Forno Elétrico a Arco', 1),
(2, 'FPA', 'Forno Panela',          1),
(3, 'LIC', 'Lingotamento Contínuo', 1),
(4, 'LAM', 'Laminador',             1),
(5, 'TTR', 'Tratamento Térmico',    1);
SET IDENTITY_INSERT tipo_equipamento OFF;
GO

-- =========================================================
-- 4. TURNO
-- =========================================================
SET IDENTITY_INSERT turno ON;
INSERT INTO turno (id, codigo, descricao, hora_inicio, hora_fim, horas_disponiveis, ativo) VALUES
(1, 'MANHA', 'Turno Manhã',  '06:00:00', '14:00:00', 7.5, 1),
(2, 'TARDE', 'Turno Tarde',  '14:00:00', '22:00:00', 7.5, 1),
(3, 'NOITE', 'Turno Noite',  '22:00:00', '06:00:00', 7.0, 1);
SET IDENTITY_INSERT turno OFF;
GO

-- =========================================================
-- 5. TIPO DE DEFEITO
-- =========================================================
SET IDENTITY_INSERT tipo_defeito ON;
INSERT INTO tipo_defeito (id, codigo, descricao, classificacao, ativo) VALUES
(1, 'SEG', 'Segregação central',        'REFUGO',     1),
(2, 'TRI', 'Trinca superficial',        'REFUGO',     1),
(3, 'INC', 'Inclusão não-metálica',     'REFUGO',     1),
(4, 'QUI', 'Composição química fora',   'RETRABALHO', 1),
(5, 'DIM', 'Dimensional fora de spec',  'RETRABALHO', 1);
SET IDENTITY_INSERT tipo_defeito OFF;
GO

-- =========================================================
-- 6. MOTIVO DE PARADA
-- =========================================================
SET IDENTITY_INSERT motivo_parada ON;
INSERT INTO motivo_parada (id, codigo, descricao, categoria_oee, impacta_oee, ativo) VALUES
(1, 'MP01', 'Falha elétrica forno',      'DISPONIBILIDADE', 1, 1),
(2, 'MP02', 'Troca de eletrodo',         'DISPONIBILIDADE', 1, 1),
(3, 'MP03', 'Falta de sucata',           'DISPONIBILIDADE', 1, 1),
(4, 'MP04', 'Tap-to-tap alto',           'DESEMPENHO',      1, 1),
(5, 'MP05', 'Manutenção preventiva',     'PLANEJADA',       0, 1),
(6, 'MP06', 'Revestimento refratário',   'PLANEJADA',       0, 1),
(7, 'MP07', 'Refeição / Intervalo',      'PLANEJADA',       0, 1);
SET IDENTITY_INSERT motivo_parada OFF;
GO

-- =========================================================
-- 7. FAMÍLIA / LIGA
-- =========================================================
SET IDENTITY_INSERT familia_liga ON;
INSERT INTO familia_liga (id, codigo, descricao, setup_troca_min, permite_campaign, ordem_sequencia_pref, ativo) VALUES
(1, 'ACO_C', 'Aço Carbono',     30,  1, 1, 1),
(2, 'ACO_I', 'Aço Inoxidável', 240,  1, 2, 1),
(3, 'ACO_F', 'Aço Ferramenta', 180,  0, 3, 1),
(4, 'ACO_A', 'Aço Alta Liga',  300,  0, 4, 1);
SET IDENTITY_INSERT familia_liga OFF;
GO

-- =========================================================
-- 8. COMPATIBILIDADE ENTRE FAMÍLIAS
-- =========================================================
SET IDENTITY_INSERT familia_liga_compatibilidade ON;
INSERT INTO familia_liga_compatibilidade (id, id_familia_de, id_familia_para, setup_min, permitido) VALUES
(1,  1, 2, 240, 1), (2,  1, 3, 180, 1), (3,  1, 4, 300, 1),
(4,  2, 1, 240, 1), (5,  2, 3, 300, 1), (6,  2, 4, 360, 1),
(7,  3, 1, 180, 1), (8,  3, 2, 300, 1), (9,  3, 4, 120, 1),
(10, 4, 1, 300, 1), (11, 4, 2, 360, 0), (12, 4, 3, 120, 1);
SET IDENTITY_INSERT familia_liga_compatibilidade OFF;
GO

-- =========================================================
-- 9. USUÁRIO
-- =========================================================
SET IDENTITY_INSERT usuario ON;
INSERT INTO usuario (id, login_rede, nome_completo, email, perfil, ativo, criado_em) VALUES
(1, 'ACME\admin',        'Administrador Sistema', 'admin@acme.com.br',          'ADMIN',      1, GETDATE()),
(2, 'ACME\supervisor01', 'Roberto Mendes',        'roberto.mendes@acme.com.br',  'SUPERVISOR', 1, GETDATE()),
(3, 'ACME\operador01',   'Carlos Lima',           'carlos.lima@acme.com.br',     'OPERADOR',   1, GETDATE()),
(4, 'ACME\operador02',   'Maria Santos',          'maria.santos@acme.com.br',    'OPERADOR',   1, GETDATE());
SET IDENTITY_INSERT usuario OFF;
GO

-- =========================================================
-- 10. EQUIPAMENTO
-- =========================================================
SET IDENTITY_INSERT equipamento ON;
INSERT INTO equipamento (id, codigo, descricao, id_tipo, numero_serie, fabricante, modelo, ano_fabricacao, ativo) VALUES
(1, 'FEA-01', 'Forno Elétrico a Arco #1',    1, 'SN-FEA-2019-001', 'Tenova',      'Consteel EAF 80t', 2019, 1),
(2, 'FEA-02', 'Forno Elétrico a Arco #2',    1, 'SN-FEA-2021-002', 'Tenova',      'Consteel EAF 80t', 2021, 1),
(3, 'FPA-01', 'Forno Panela #1',             2, 'SN-FPA-2019-001', 'SMS Group',   'LF-60',            2019, 1),
(4, 'LIC-01', 'Lingotamento Contínuo #1',    3, 'SN-LIC-2020-001', 'Danieli',     'SpeedCaster 4L',   2020, 1),
(5, 'LAM-01', 'Laminador Desbastador',       4, 'SN-LAM-2018-001', 'Primetals',   'PSM 1250',         2018, 1),
(6, 'LAM-02', 'Laminador Acabador',          4, 'SN-LAM-2018-002', 'Primetals',   'FQM 850',          2018, 1),
(7, 'TTR-01', 'Forno Tratamento Térmico #1', 5, 'SN-TTR-2020-001', 'Aichelin',    'MONOQ-2000',       2020, 1);
SET IDENTITY_INSERT equipamento OFF;
GO

-- =========================================================
-- 11. OPERADOR
-- =========================================================
SET IDENTITY_INSERT operador ON;
INSERT INTO operador (id, matricula, nome, id_turno_padrao, funcao, ativo, criado_em) VALUES
(1, 'OP-001', 'José Ferreira da Silva',   1, 'Fundidor',             1, GETDATE()),
(2, 'OP-002', 'Antônio Carlos Moreira',   1, 'Operador de Panela',   1, GETDATE()),
(3, 'OP-003', 'Marcos Paulo Oliveira',    2, 'Lingotador',           1, GETDATE()),
(4, 'OP-004', 'Ricardo Santos Costa',     2, 'Laminador',            1, GETDATE()),
(5, 'OP-005', 'Fernando Alves Pereira',   3, 'Fundidor',             1, GETDATE()),
(6, 'OP-006', 'Paulo Henrique Lima',      3, 'Operador de Panela',   1, GETDATE());
SET IDENTITY_INSERT operador OFF;
GO

-- =========================================================
-- 12. INSUMO
-- =========================================================
SET IDENTITY_INSERT insumo ON;
INSERT INTO insumo (id, codigo, descricao, tipo, id_unidade, estoque_minimo, ativo, criado_em) VALUES
(1, 'INS-SUC', 'Sucata de Aço',           'MATERIA_PRIMA', 2, 50,   1, GETDATE()),
(2, 'INS-FEL', 'Ferro Liga - FeSi',       'MATERIA_PRIMA', 1, 500,  1, GETDATE()),
(3, 'INS-FEM', 'Ferro Liga - FeMn',       'MATERIA_PRIMA', 1, 500,  1, GETDATE()),
(4, 'INS-CAL', 'Cal Calcítica',           'INSUMO',        1, 1000, 1, GETDATE()),
(5, 'INS-ELE', 'Eletrodo Grafite 600mm',  'INSUMO',        3, 10,   1, GETDATE()),
(6, 'INS-REF', 'Refratário Panela MgO',   'INSUMO',        1, 200,  1, GETDATE()),
(7, 'INS-CRO', 'FeCr Alto Carbono',       'MATERIA_PRIMA', 1, 300,  1, GETDATE()),
(8, 'INS-NI',  'Níquel Eletrolítico',     'MATERIA_PRIMA', 1, 100,  1, GETDATE());
SET IDENTITY_INSERT insumo OFF;
GO

-- =========================================================
-- 13. PRODUTO (4 produtos com famílias e tipos variados)
-- =========================================================
SET IDENTITY_INSERT produto ON;
INSERT INTO produto (id, codigo, descricao, descricao_curta, id_tipo_produto, id_familia_liga, id_unidade, lote_minimo_kg, lote_maximo_kg, lote_padrao_kg, politica_residuo, permite_campaign, lead_time_dias, ativo, criado_em) VALUES
(1, 'ACO-1020-LQ', 'Aço Carbono SAE 1020 - Laminado a Quente', 'SAE 1020 LQ', 2, 1, 1, 5000,  80000, 40000, 'NOVA_OP',  1, 5,  1, GETDATE()),
(2, 'ACO-4140-LQ', 'Aço Liga SAE 4140 - Laminado a Quente',    'SAE 4140 LQ', 2, 4, 1, 3000,  60000, 30000, 'NOVA_OP',  0, 7,  1, GETDATE()),
(3, 'INX-304-LF',  'Aço Inox AISI 304 - Laminado a Frio',      'AISI 304 LF', 3, 2, 1, 2000,  40000, 20000, 'ESTOQUE',  1, 10, 1, GETDATE()),
(4, 'ACO-D2-FOR',  'Aço Ferramenta AISI D2 - Forjado',          'AISI D2 FOR', 5, 3, 1, 1000,  20000, 10000, 'DESCARTE', 0, 14, 1, GETDATE());
SET IDENTITY_INSERT produto OFF;
GO

-- =========================================================
-- 14. ROTEIRO DE PRODUÇÃO (1 por produto)
-- =========================================================
SET IDENTITY_INSERT roteiro_producao ON;
INSERT INTO roteiro_producao (id, id_produto, versao, descricao, vigente, data_vigencia, criado_por, criado_em) VALUES
(1, 1, 1, 'Roteiro SAE 1020 LQ - Aciaria + Laminação',     1, '2025-01-01', 1, GETDATE()),
(2, 2, 1, 'Roteiro SAE 4140 LQ - Aciaria + Laminação',     1, '2025-01-01', 1, GETDATE()),
(3, 3, 1, 'Roteiro AISI 304 LF - Aciaria + Lam. Frio',     1, '2025-01-01', 1, GETDATE()),
(4, 4, 1, 'Roteiro AISI D2 FOR - Aciaria + TT + Forja',    1, '2025-01-01', 1, GETDATE());
SET IDENTITY_INSERT roteiro_producao OFF;
GO

-- =========================================================
-- 15. OPERAÇÕES DO ROTEIRO
-- =========================================================
SET IDENTITY_INSERT operacao_roteiro ON;
-- Roteiro 1: SAE 1020 LQ (FEA -> FPA -> LIC -> LAM)
INSERT INTO operacao_roteiro (id, id_roteiro, sequencia, descricao, id_tipo_equip, tempo_setup_min, tempo_ciclo_min, requer_operador, ativo) VALUES
(1,  1, 10, 'Fusão em Forno Elétrico',       1, 15, 65,  1, 1),
(2,  1, 20, 'Refino em Forno Panela',         2, 10, 40,  1, 1),
(3,  1, 30, 'Lingotamento Contínuo',          3,  5, 50,  1, 1),
(4,  1, 40, 'Laminação a Quente',             4, 20, 35,  1, 1);

-- Roteiro 2: SAE 4140 LQ (FEA -> FPA -> LIC -> LAM)
INSERT INTO operacao_roteiro (id, id_roteiro, sequencia, descricao, id_tipo_equip, tempo_setup_min, tempo_ciclo_min, requer_operador, ativo) VALUES
(5,  2, 10, 'Fusão em Forno Elétrico',       1, 15, 75,  1, 1),
(6,  2, 20, 'Refino em Forno Panela',         2, 10, 55,  1, 1),
(7,  2, 30, 'Lingotamento Contínuo',          3,  5, 50,  1, 1),
(8,  2, 40, 'Laminação a Quente',             4, 25, 40,  1, 1);

-- Roteiro 3: AISI 304 LF (FEA -> FPA -> LIC -> LAM -> LAM frio)
INSERT INTO operacao_roteiro (id, id_roteiro, sequencia, descricao, id_tipo_equip, tempo_setup_min, tempo_ciclo_min, requer_operador, ativo) VALUES
(9,  3, 10, 'Fusão em Forno Elétrico',       1, 20, 80,  1, 1),
(10, 3, 20, 'Refino em Forno Panela',         2, 15, 60,  1, 1),
(11, 3, 30, 'Lingotamento Contínuo',          3, 10, 55,  1, 1),
(12, 3, 40, 'Laminação a Quente (desbaste)',  4, 20, 40,  1, 1),
(13, 3, 50, 'Laminação a Frio (acabamento)',  4, 30, 50,  1, 1);

-- Roteiro 4: AISI D2 FOR (FEA -> FPA -> LIC -> TTR -> LAM forja)
INSERT INTO operacao_roteiro (id, id_roteiro, sequencia, descricao, id_tipo_equip, tempo_setup_min, tempo_ciclo_min, requer_operador, ativo) VALUES
(14, 4, 10, 'Fusão em Forno Elétrico',        1, 20, 90,  1, 1),
(15, 4, 20, 'Refino em Forno Panela',          2, 15, 70,  1, 1),
(16, 4, 30, 'Lingotamento Contínuo',           3, 10, 60,  1, 1),
(17, 4, 40, 'Tratamento Térmico (recozimento)',5, 30, 120, 1, 1),
(18, 4, 50, 'Forjamento',                      4, 25, 45,  1, 1);
SET IDENTITY_INSERT operacao_roteiro OFF;
GO

-- =========================================================
-- 16. LISTA DE MATERIAIS (BOM)
-- =========================================================
SET IDENTITY_INSERT lista_materiais ON;
INSERT INTO lista_materiais (id, id_produto, versao, vigente, quantidade_base, criado_em) VALUES
(1, 1, 1, 1, 1000, GETDATE()),
(2, 2, 1, 1, 1000, GETDATE()),
(3, 3, 1, 1, 1000, GETDATE()),
(4, 4, 1, 1, 1000, GETDATE());
SET IDENTITY_INSERT lista_materiais OFF;
GO

-- =========================================================
-- 17. ITENS DA LISTA DE MATERIAIS
-- =========================================================
SET IDENTITY_INSERT lista_materiais_item ON;
-- BOM Produto 1 (SAE 1020): sucata + FeSi + FeMn + cal + eletrodo
INSERT INTO lista_materiais_item (id, id_lista, id_insumo, quantidade, percentual_perda, id_operacao) VALUES
(1,  1, 1, 1100, 5.0, 1),   -- Sucata 1100 kg/ton, 5% perda, op Fusão
(2,  1, 2, 8,    2.0, 2),   -- FeSi 8 kg/ton, refino
(3,  1, 3, 12,   2.0, 2),   -- FeMn 12 kg/ton, refino
(4,  1, 4, 45,   0,   1),   -- Cal 45 kg/ton, fusão
(5,  1, 5, 0.05, 0,   1);   -- Eletrodo 0.05 un/ton, fusão

-- BOM Produto 2 (SAE 4140): sucata + FeSi + FeMn + FeCr + cal
INSERT INTO lista_materiais_item (id, id_lista, id_insumo, quantidade, percentual_perda, id_operacao) VALUES
(6,  2, 1, 1050, 5.0, 5),   -- Sucata
(7,  2, 2, 5,    2.0, 6),   -- FeSi
(8,  2, 3, 8,    2.0, 6),   -- FeMn
(9,  2, 7, 15,   3.0, 6),   -- FeCr
(10, 2, 4, 50,   0,   5);   -- Cal

-- BOM Produto 3 (AISI 304): sucata + FeCr + Ni + FeSi + cal
INSERT INTO lista_materiais_item (id, id_lista, id_insumo, quantidade, percentual_perda, id_operacao) VALUES
(11, 3, 1, 900,  5.0, 9),   -- Sucata
(12, 3, 7, 180,  3.0, 10),  -- FeCr
(13, 3, 8, 80,   2.0, 10),  -- Ni
(14, 3, 2, 5,    2.0, 10),  -- FeSi
(15, 3, 4, 55,   0,   9);   -- Cal

-- BOM Produto 4 (AISI D2): sucata + FeCr + FeMn + cal + refratário
INSERT INTO lista_materiais_item (id, id_lista, id_insumo, quantidade, percentual_perda, id_operacao) VALUES
(16, 4, 1, 950,  5.0, 14),  -- Sucata
(17, 4, 7, 120,  3.0, 15),  -- FeCr
(18, 4, 3, 5,    2.0, 15),  -- FeMn
(19, 4, 4, 60,   0,   14),  -- Cal
(20, 4, 6, 15,   0,   14);  -- Refratário
SET IDENTITY_INSERT lista_materiais_item OFF;
GO

-- =========================================================
-- 18. ORDENS DE VENDA (7 OVs para testes)
-- =========================================================
SET IDENTITY_INSERT ordem_venda ON;
INSERT INTO ordem_venda (id, numero, id_produto, quantidade_kg, cliente_nome, cliente_cnpj, cliente_ref, data_emissao, data_entrega, status, observacoes, criado_por, criado_em) VALUES
(1, 'OV-2025-001', 1, 40000, 'Gerdau Aços Longos S.A.',         '07.358.761/0001-69', 'PED-G-45221',  '2025-06-01', '2025-07-15', 'ABERTA',  'Barras redondas SAE 1020 Ø25mm',            1, GETDATE()),
(2, 'OV-2025-002', 1, 60000, 'Usiminas - Usinas Siderúrgicas',  '60.894.730/0001-05', 'OC-USI-88412', '2025-06-03', '2025-07-20', 'ABERTA',  'Bobina SAE 1020 esp 6mm x 1200mm',         1, GETDATE()),
(3, 'OV-2025-003', 2, 30000, 'Villares Metals S.A.',            '61.535.286/0001-43', 'PC-VM-12098',  '2025-06-05', '2025-07-25', 'ABERTA',  'Barras chatas SAE 4140 tratadas',           2, GETDATE()),
(4, 'OV-2025-004', 3, 20000, 'Aperam South America',            '33.227.332/0001-03', 'OV-APA-7745',  '2025-06-07', '2025-08-10', 'ABERTA',  'Chapa fina AISI 304 esp 2mm x 1000mm',     1, GETDATE()),
(5, 'OV-2025-005', 3, 15000, 'ThyssenKrupp CSA',                '08.677.971/0001-20', 'REQ-TK-30091', '2025-06-10', '2025-08-15', 'ABERTA',  'Bobina AISI 304 esp 1.5mm x 1250mm',       2, GETDATE()),
(6, 'OV-2025-006', 4, 10000, 'Villares Metals S.A.',            '61.535.286/0001-43', 'PC-VM-12105',  '2025-06-12', '2025-08-30', 'ABERTA',  'Blocos forjados AISI D2 Ø200mm',           1, GETDATE()),
(7, 'OV-2025-007', 2, 25000, 'ArcelorMittal Brasil',            '17.469.701/0001-77', 'OC-AM-55320',  '2025-06-15', '2025-08-05', 'ABERTA',  'Barras redondas SAE 4140 Ø50mm p/ usinagem', 2, GETDATE());
SET IDENTITY_INSERT ordem_venda OFF;
GO

-- =========================================================
-- 19. PARÂMETROS DE QUALIDADE (vinculados a operações)
-- =========================================================
SET IDENTITY_INSERT parametro_qualidade ON;
INSERT INTO parametro_qualidade (id, id_operacao, descricao, tipo_valor, valor_minimo, valor_maximo, valor_nominal, unidade, obrigatorio, ativo) VALUES
-- SAE 1020: Fusão
(1, 1,  'Temperatura de Vazamento',  'NUMERICO', 1580, 1620, 1600, '°C', 1, 1),
(2, 1,  'Teor de Carbono',          'NUMERICO', 0.18, 0.23, 0.20, '%',  1, 1),
-- SAE 1020: Refino
(3, 2,  'Teor de Manganês',         'NUMERICO', 0.30, 0.60, 0.45, '%',  1, 1),
(4, 2,  'Teor de Silício',          'NUMERICO', 0.15, 0.35, 0.25, '%',  1, 1),
-- SAE 4140: Fusão
(5, 5,  'Temperatura de Vazamento',  'NUMERICO', 1560, 1600, 1580, '°C', 1, 1),
-- AISI 304: Refino
(6, 10, 'Teor de Cromo',            'NUMERICO', 18.0, 20.0, 19.0, '%',  1, 1),
(7, 10, 'Teor de Níquel',           'NUMERICO', 8.0,  10.5, 9.0,  '%',  1, 1),
-- AISI D2: TT
(8, 17, 'Temperatura de Recozimento','NUMERICO', 850,  870,  860,  '°C', 1, 1);
SET IDENTITY_INSERT parametro_qualidade OFF;
GO

-- =========================================================
-- 20. ATRIBUTOS DE EQUIPAMENTO
-- =========================================================
SET IDENTITY_INSERT equip_atributo ON;
INSERT INTO equip_atributo (id, id_equipamento, atributo, valor) VALUES
(1, 1, 'Capacidade',     '80 ton/corrida'),
(2, 1, 'Potência',       '85 MVA'),
(3, 2, 'Capacidade',     '80 ton/corrida'),
(4, 2, 'Potência',       '85 MVA'),
(5, 3, 'Capacidade',     '60 ton/corrida'),
(6, 4, 'Num Veios',      '4'),
(7, 4, 'Vel Lingotamento','1.8 m/min'),
(8, 5, 'Abertura Máx',   '1250 mm'),
(9, 6, 'Abertura Máx',   '850 mm'),
(10, 7, 'Temperatura Máx','1200 °C');
SET IDENTITY_INSERT equip_atributo OFF;
GO

-- =========================================================
-- 21. REGRAS DE PRODUTO
-- =========================================================
SET IDENTITY_INSERT produto_regra ON;
INSERT INTO produto_regra (id, id_produto, tipo_regra, parametro, valor_min, valor_max, valor_nominal, unidade, aplicar_em, acao_violacao, mensagem, ativo) VALUES
(1, 1, 'LOTE',        'Peso mínimo corrida',   30000, NULL,  40000, 'KG', 'EXPLOSAO', 'ALERTAR',  'Lote abaixo do mínimo econômico', 1),
(2, 2, 'LOTE',        'Peso mínimo corrida',   20000, NULL,  30000, 'KG', 'EXPLOSAO', 'ALERTAR',  'Lote abaixo do mínimo econômico', 1),
(3, 3, 'COMPOSICAO',  'Cr mín',                18.0,  20.0,  19.0,  '%',  'QUALIDADE','BLOQUEAR', 'Cromo fora da faixa - AISI 304',  1),
(4, 4, 'TRATAMENTO',  'Temp recozimento',      850,   870,   860,   '°C', 'QUALIDADE','ALERTAR',  'Temperatura de TT fora para D2',  1);
SET IDENTITY_INSERT produto_regra OFF;
GO

-- =========================================================
-- 22. CALENDÁRIO DE PRODUÇÃO (próximas 2 semanas úteis)
-- =========================================================
SET IDENTITY_INSERT calendario_producao ON;
INSERT INTO calendario_producao (id, data, tipo, descricao, id_equipamento, hora_inicio, hora_fim, criado_por, criado_em) VALUES
(1, '2025-07-14', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(2, '2025-07-15', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(3, '2025-07-16', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(4, '2025-07-17', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(5, '2025-07-18', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(6, '2025-07-19', 'MANUTENCAO','Manutenção preventiva FEA-01', 1, '06:00', '14:00', 2, GETDATE()),
(7, '2025-07-21', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(8, '2025-07-22', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(9, '2025-07-23', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(10,'2025-07-24', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE()),
(11,'2025-07-25', 'PRODUCAO', 'Produção normal', NULL, '06:00', '06:00', 1, GETDATE());
SET IDENTITY_INSERT calendario_producao OFF;
GO

PRINT '=== SEED DATA INSERIDO COM SUCESSO ===';
PRINT 'Resumo:';
PRINT '  5 Unidades de Medida';
PRINT '  5 Tipos de Produto';
PRINT '  5 Tipos de Equipamento';
PRINT '  3 Turnos';
PRINT '  5 Tipos de Defeito';
PRINT '  7 Motivos de Parada';
PRINT '  4 Familias/Ligas + 12 Compatibilidades';
PRINT '  4 Usuarios';
PRINT '  7 Equipamentos + 10 Atributos';
PRINT '  6 Operadores';
PRINT '  8 Insumos';
PRINT '  4 Produtos + 4 Regras';
PRINT '  4 Roteiros + 18 Operacoes';
PRINT '  4 Listas de Materiais + 20 Itens';
PRINT '  7 Ordens de Venda';
PRINT '  8 Parametros de Qualidade';
PRINT '  11 Dias de Calendario';
