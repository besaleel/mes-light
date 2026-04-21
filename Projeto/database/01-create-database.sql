-- ============================================================
-- MES Light - Sistema MES para Siderurgia
-- Script 01: Criação do Banco de Dados
-- Servidor: ACI-EST-DEV21 | Instância: MSSQLSERVER
-- ============================================================

-- Cria o banco de dados meslight caso não exista
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'meslight')
BEGIN
    CREATE DATABASE [meslight]
        COLLATE Latin1_General_CI_AI;
    PRINT '>> Banco de dados [meslight] criado com sucesso.';
END
ELSE
BEGIN
    PRINT '>> Banco de dados [meslight] já existe. Nenhuma ação necessária.';
END
GO

-- Alterna para o banco meslight
USE [meslight];
GO

PRINT '>> Contexto alterado para [meslight].';
GO
