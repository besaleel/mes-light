@echo off
REM ============================================================
REM  MES Light - Parar Todos os Servicos (Backend + Frontend)
REM ============================================================
setlocal EnableDelayedExpansion

echo.
echo ============================================================
echo   MES Light - Parando Servicos
echo   %date% %time%
echo ============================================================
echo.

set FOUND=0

REM -- Parar Backend na porta 5000
echo [INFO] Procurando processo na porta 5000 (Backend)...
for /F "tokens=5" %%P in ('netstat -aon 2^>NUL ^| findstr ":5000.*LISTENING"') do (
    if not "%%P"=="0" (
        echo [INFO] Encerrando Backend PID %%P ...
        taskkill /PID %%P /T /F >NUL 2>&1
        set FOUND=1
    )
)

REM -- Parar Frontend na porta 4200
echo [INFO] Procurando processo na porta 4200 (Frontend)...
for /F "tokens=5" %%P in ('netstat -aon 2^>NUL ^| findstr ":4200.*LISTENING"') do (
    if not "%%P"=="0" (
        echo [INFO] Encerrando Frontend PID %%P ...
        taskkill /PID %%P /T /F >NUL 2>&1
        set FOUND=1
    )
)

REM -- Fallback: matar qualquer processo dotnet com MesLight
echo [INFO] Verificando processos dotnet residuais...
for /F "tokens=2 delims=," %%P in ('tasklist /FI "IMAGENAME eq dotnet.exe" /FO CSV /NH 2^>NUL') do (
    set "PID=%%~P"
    wmic process where "ProcessId=!PID!" get CommandLine /format:list 2>NUL | findstr /I "MesLight" >NUL 2>&1
    if not errorlevel 1 (
        echo [INFO] Encerrando dotnet MesLight PID !PID! ...
        taskkill /PID !PID! /T /F >NUL 2>&1
        set FOUND=1
    )
)

if %FOUND% equ 0 (
    echo [INFO] Nenhum servico MES Light em execucao.
) else (
    echo.
    echo [OK] Todos os servicos MES Light foram encerrados.
)

echo.
endlocal
exit /b 0
