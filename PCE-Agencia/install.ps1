# PCE-Agencia Installation Script para PowerShell

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "PCE-Agencia: Sistema de Gestión" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar si Node.js está instalado
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error: Node.js no está instalado" -ForegroundColor Red
    Write-Host "Descarga Node.js en: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ Node.js detectado: $nodeVersion" -ForegroundColor Green
Write-Host ""

# Instalar dependencias del frontend
Write-Host "Instalando dependencias del frontend..." -ForegroundColor Cyan
Set-Location frontend
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error en frontend" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Frontend instalado" -ForegroundColor Green
Write-Host ""

# Instalar dependencias del backend
Write-Host "Instalando dependencias del backend..." -ForegroundColor Cyan
Set-Location ../backend
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error en backend" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Backend instalado" -ForegroundColor Green
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ Instalación completada!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Para iniciar la aplicación:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Terminal 1 - Backend:" -ForegroundColor Cyan
Write-Host "  cd backend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Terminal 2 - Frontend:" -ForegroundColor Cyan
Write-Host "  cd frontend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "La aplicación estará en: http://localhost:5173" -ForegroundColor Green
Write-Host ""
