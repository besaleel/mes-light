@echo off
REM ============================================================
REM  MES Light - Parar Todos os Servicos (Backend + Frontend)
REM ============================================================
setlocal

echo.
echo ============================================================
echo   MES Light - Parando Servicos
echo   %date% %time%
echo ============================================================
echo.

set FOUND=0

REM -- Parar Backend pelo titulo da janela
for /F "tokens=2" %%P in ('tasklist /V /FI "WINDOWTITLE eq MES Light API" /FO LIST 2^>NUL ^| find /I "PID:"') do (
    echo [INFO] Encerrando Backend (PID %%P) ...
    taskkill /PID %%P /F >NUL 2>&1
    set FOUND=1
)

REM -- Fallback: procurar por MesLight.Api.dll nos processos dotnet
for /F "tokens=2 delims=," %%P in ('wmic process where "CommandLine like '%%MesLight.Api.dll%%'" get ProcessId /format:csv 2^>NUL ^| find /I ","') do (
    echo [INFO] Encerrando dotnet MesLight.Api (PID %%P) ...
    taskkill /PID %%P /F >NUL 2>&1
    set FOUND=1
)

REM -- Parar Frontend pelo titulo da janela
for /F "tokens=2" %%P in ('tasklist /V /FI "WINDOWTITLE eq MES Light Frontend" /FO LIST 2^>NUL ^| find /I "PID:"') do (
    echo [INFO] Encerrando Frontend (PID %%P) ...
    taskkill /PID %%P /T /F >NUL 2>&1
    set FOUND=1
)

REM -- Fallback: matar ng serve na porta 4200
for /F "tokens=5" %%P in ('netstat -aon 2^>NUL ^| findstr ":4200.*LISTENING"') do (
    echo [INFO] Encerrando processo na porta 4200 (PID %%P) ...
    taskkill /PID %%P /T /F >NUL 2>&1
    set FOUND=1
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
