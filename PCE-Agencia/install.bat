@echo off
echo ========================================
echo PCE-Agencia: Sistema de Gestión
echo ========================================
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js no está instalado
    pause
    exit /b 1
)

echo ✓ Node.js detectado

REM Instalar dependencias del frontend
echo.
echo Instalando dependencias del frontend...
cd frontend
call npm install

REM Instalar dependencias del backend
echo.
echo Instalando dependencias del backend...
cd ../backend
call npm install

echo.
echo ========================================
echo Instalación completada!
echo ========================================
echo.
echo Para iniciar la aplicación:
echo.
echo Terminal 1 - Backend:
echo cd backend
echo npm run dev
echo.
echo Terminal 2 - Frontend:
echo cd frontend
echo npm run dev
echo.
pause
