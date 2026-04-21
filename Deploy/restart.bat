@echo off
REM ============================================================
REM  MES Light - Reiniciar Todos os Servicos
REM ============================================================
setlocal

echo.
echo ============================================================
echo   MES Light - Reiniciando Servicos
echo   %date% %time%
echo ============================================================
echo.

REM -- Parar servicos
echo [1/2] Parando servicos...
call "%~dp0stop.bat"

REM -- Aguardar encerramento
echo.
echo [INFO] Aguardando encerramento dos processos...
ping -n 3 127.0.0.1 >NUL

REM -- Iniciar servicos
echo [2/2] Iniciando servicos...
call "%~dp0start-all.bat"

endlocal
exit /b 0
