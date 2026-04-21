-- ============================================================
-- MES Light - Sistema MES para Siderurgia
-- Script 05: Execução Master (Run All)
-- Executa todos os scripts na ordem correta
-- 
-- MODO DE EXECUÇÃO:
--   Opção A (SQLCMD Mode - recomendado):
--     Habilite SQLCMD Mode no SSMS (Menu Query > SQLCMD Mode)
--     Depois execute este script normalmente.
--
--   Opção B (via linha de comando):
--     sqlcmd -S ACI-EST-DEV21 -U meslight -P admin@123 -i "05-run-all.sql"
--
-- ============================================================

-- Verificar se está rodando em modo SQLCMD
:on error exit

PRINT '============================================================';
PRINT ' MES LIGHT - Instalação Completa do Banco de Dados';
PRINT ' Servidor: ACI-EST-DEV21';
PRINT ' Banco...: meslight';
PRINT ' Inicio..: ' + CONVERT(VARCHAR(30), GETDATE(), 120);
PRINT '============================================================';
PRINT '';

-- Passo 1: Criar banco de dados
PRINT '>> [1/4] Criando banco de dados...';
:r .\01-create-database.sql
PRINT '';

-- Passo 2: Criar tabelas
PRINT '>> [2/4] Criando tabelas...';
:r .\02-create-tables.sql
PRINT '';

-- Passo 3: Criar índices
PRINT '>> [3/4] Criando indices de performance...';
:r .\03-create-indexes.sql
PRINT '';

-- Passo 4: Inserir dados iniciais
PRINT '>> [4/4] Inserindo dados iniciais (seed)...';
:r .\04-seed-data.sql
PRINT '';

PRINT '============================================================';
PRINT ' INSTALAÇÃO CONCLUÍDA COM SUCESSO!';
PRINT ' Fim: ' + CONVERT(VARCHAR(30), GETDATE(), 120);
PRINT '============================================================';
GO
