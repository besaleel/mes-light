@echo off
REM ============================================================
REM  MES Light - Iniciar Backend e Frontend
REM  Backend:  .NET 9 na porta 5000
REM  Frontend: Angular 20 na porta 4200
REM ============================================================
setlocal

set DEPLOY_DIR=%~dp0
set ROOT_DIR=%DEPLOY_DIR%..
set BACKEND_DIR=%DEPLOY_DIR%Backend
set FRONTEND_DIR=%ROOT_DIR%\Projeto\frontend
set BACKEND_PORT=5000
set FRONTEND_PORT=4200

echo.
echo ============================================================
echo   MES Light - Iniciando Servicos
echo   %date% %time%
echo ============================================================
echo.

REM ---- BACKEND ----
echo [1/2] Iniciando Backend (.NET 9) na porta %BACKEND_PORT%...

if not exist "%BACKEND_DIR%\MesLight.Api.dll" (
    echo [ERRO] MesLight.Api.dll nao encontrado em %BACKEND_DIR%
    echo        Execute o deploy.bat primeiro.
    goto :error
)

start "MES Light API" /D "%BACKEND_DIR%" dotnet MesLight.Api.dll --urls "http://0.0.0.0:%BACKEND_PORT%"
echo [OK] Backend iniciado.

REM ---- FRONTEND ----
echo.
echo [2/2] Iniciando Frontend (Angular 20) na porta %FRONTEND_PORT%...

if not exist "%FRONTEND_DIR%\angular.json" (
    echo [ERRO] Projeto Angular nao encontrado em %FRONTEND_DIR%
    echo        Verifique a pasta Projeto\frontend.
    goto :error
)

start "MES Light Frontend" /D "%FRONTEND_DIR%" cmd /c "npx ng serve --port %FRONTEND_PORT% --open"
echo [OK] Frontend iniciado.

echo.
echo ============================================================
echo.
echo   FRONTEND:  http://localhost:%FRONTEND_PORT%
echo   API:       http://localhost:%BACKEND_PORT%/api
echo   SWAGGER:   http://localhost:%BACKEND_PORT%/swagger
echo.
echo   Para parar:     stop.bat
echo   Para reiniciar: restart.bat
echo ============================================================
echo.
goto :end

:error
echo.
echo [FALHA] Nao foi possivel iniciar o MES Light.
exit /b 1

:end
endlocal
exit /b 0
