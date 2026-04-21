@echo off
REM ============================================================
REM  MES Light - Script de Deploy Local
REM  Compila backend (.NET 9) e frontend (Angular 20)
REM  Deploy/Backend  - API .NET 9
REM  Deploy/Frontend - Angular 20 (servido pelo backend)
REM ============================================================
setlocal enabledelayedexpansion

set ROOT_DIR=%~dp0
set DEPLOY_DIR=%ROOT_DIR%Deploy
set BACKEND_DIR=%ROOT_DIR%Projeto\backend
set FRONTEND_DIR=%ROOT_DIR%Projeto\frontend

echo.
echo ============================================================
echo   MES Light - Deploy Local
echo   %date% %time%
echo ============================================================
echo.

REM -- Parar servicos se estiverem rodando
if exist "%DEPLOY_DIR%\stop.bat" (
    echo [0/5] Parando servicos existentes...
    call "%DEPLOY_DIR%\stop.bat"
    echo.
)

REM -- Limpar subpastas do Deploy (preservar bat files na raiz)
echo [1/5] Limpando pasta Deploy...
if exist "%DEPLOY_DIR%\Backend" rd /s /q "%DEPLOY_DIR%\Backend" 2>nul
if exist "%DEPLOY_DIR%\Frontend" rd /s /q "%DEPLOY_DIR%\Frontend" 2>nul
if not exist "%DEPLOY_DIR%" mkdir "%DEPLOY_DIR%"
mkdir "%DEPLOY_DIR%\Backend"
mkdir "%DEPLOY_DIR%\Frontend"

REM -- Compilar Backend
echo.
echo [2/5] Compilando Backend (.NET 9)...
if not exist "%BACKEND_DIR%" (
    echo [ERRO] Pasta do backend nao encontrada: %BACKEND_DIR%
    goto :error
)
cd /d "%BACKEND_DIR%"
dotnet publish -c Release -o "%DEPLOY_DIR%\Backend" --no-self-contained
if %errorlevel% neq 0 (
    echo [ERRO] Falha na compilacao do backend.
    goto :error
)
echo [OK] Backend compilado com sucesso.

REM -- Compilar Frontend
echo.
echo [3/5] Compilando Frontend (Angular 20)...
if not exist "%FRONTEND_DIR%" (
    echo [ERRO] Pasta do frontend nao encontrada: %FRONTEND_DIR%
    goto :error
)
cd /d "%FRONTEND_DIR%"
call npm ci --silent 2>nul
if %errorlevel% neq 0 (
    echo [AVISO] npm ci falhou, tentando npm install...
    call npm install --silent
)
call npx ng build --configuration=production
if %errorlevel% neq 0 (
    echo [ERRO] Falha na compilacao do frontend.
    goto :error
)
echo [OK] Frontend compilado com sucesso.

REM -- Copiar frontend para Deploy\Frontend
echo.
echo [4/5] Copiando frontend para Deploy\Frontend...
set ANGULAR_DIST=%FRONTEND_DIR%\dist\frontend\browser
if exist "%ANGULAR_DIST%" (
    xcopy "%ANGULAR_DIST%\*.*" "%DEPLOY_DIR%\Frontend\" /e /i /q /y >nul 2>nul
) else (
    echo [ERRO] Build Angular nao encontrado em %ANGULAR_DIST%
    goto :error
)
echo [OK] Frontend copiado.

REM -- Verificar scripts
echo.
echo [5/5] Verificando scripts de servico...
if not exist "%DEPLOY_DIR%\start-all.bat" echo [AVISO] start-all.bat nao encontrado.
if not exist "%DEPLOY_DIR%\stop.bat" echo [AVISO] stop.bat nao encontrado.
echo [OK] Deploy finalizado.

REM -- Resumo
echo.
echo ============================================================
echo   Deploy concluido com sucesso!
echo.
echo   %DEPLOY_DIR%\
 echo     Backend\   - API .NET 9
 echo     Frontend\  - Angular 20
echo.
echo   Para iniciar:   Deploy\start-all.bat
echo   Para parar:     Deploy\stop.bat
echo   Para reiniciar: Deploy\restart.bat
echo.
echo   URL:     http://localhost:5000
echo   Swagger: http://localhost:5000/swagger
echo ============================================================
echo.

cd /d "%ROOT_DIR%"
goto :end

:error
echo.
echo ============================================================
echo   [DEPLOY FALHOU] Verifique os erros acima.
echo ============================================================
cd /d "%ROOT_DIR%"
exit /b 1

:end
endlocal
exit /b 0
