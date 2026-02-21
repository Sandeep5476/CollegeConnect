@echo off
REM ============================================
REM  College Connect - Production Start Script
REM  Usage: bin\start.cmd
REM ============================================

set ROOT_DIR=%~dp0..
set NODE_ENV=production

echo.
echo  Starting College Connect in PRODUCTION mode...
echo.

node "%ROOT_DIR%\bin\www"
