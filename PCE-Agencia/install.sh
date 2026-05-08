#!/bin/bash

echo "========================================"
echo "PCE-Agencia: Sistema de Gestión"
echo "========================================"
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "Error: Node.js no está instalado"
    exit 1
fi

echo "✓ Node.js detectado"

# Instalar dependencias del frontend
echo ""
echo "Instalando dependencias del frontend..."
cd frontend
npm install

# Instalar dependencias del backend
echo ""
echo "Instalando dependencias del backend..."
cd ../backend
npm install

echo ""
echo "========================================"
echo "Instalación completada!"
echo "========================================"
echo ""
echo "Para iniciar la aplicación:"
echo ""
echo "Terminal 1 - Backend:"
echo "cd backend"
echo "npm run dev"
echo ""
echo "Terminal 2 - Frontend:"
echo "cd frontend"
echo "npm run dev"
echo ""
