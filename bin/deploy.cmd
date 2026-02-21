@echo off
REM ============================================
REM  College Connect - Full Deploy Script
REM  Runs build + start in sequence
REM  Usage: bin\deploy.cmd
REM ============================================

set ROOT_DIR=%~dp0..

echo.
echo ========================================
echo   College Connect - Full Deployment
echo ========================================
echo.

REM Step 1: Build
call "%ROOT_DIR%\bin\build.cmd"
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Build failed! Deployment aborted.
    exit /b 1
)

REM Step 2: Start
call "%ROOT_DIR%\bin\start.cmd"
