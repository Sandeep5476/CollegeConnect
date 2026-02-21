@echo off
REM ============================================
REM  College Connect - Production Build Script
REM  Usage: bin\build.cmd
REM ============================================

echo.
echo ========================================
echo   College Connect - Production Build
echo ========================================
echo.

REM Store root directory
set ROOT_DIR=%~dp0..

REM ----------------------------
REM  Step 1: Install server dependencies
REM ----------------------------
echo [1/4] Installing server dependencies...
cd /d "%ROOT_DIR%\server"
call npm ci --production
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Server dependency installation failed!
    exit /b 1
)
echo       Server dependencies installed successfully.
echo.

REM ----------------------------
REM  Step 2: Install client dependencies
REM ----------------------------
echo [2/4] Installing client dependencies...
cd /d "%ROOT_DIR%\client"
call npm ci
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Client dependency installation failed!
    exit /b 1
)
echo       Client dependencies installed successfully.
echo.

REM ----------------------------
REM  Step 3: Build the React client
REM ----------------------------
echo [3/4] Building React client for production...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Client build failed!
    exit /b 1
)
echo       Client built successfully.
echo.

REM ----------------------------
REM  Step 4: Done
REM ----------------------------
echo [4/4] Build complete!
echo.
echo ========================================
echo   Build artifacts:
echo     Client:  client\dist\
echo     Server:  Ready to run
echo.
echo   Start production server:
echo     bin\start.cmd
echo ========================================
echo.

cd /d "%ROOT_DIR%"
