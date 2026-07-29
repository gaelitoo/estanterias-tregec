@echo off
setlocal enabledelayedexpansion
REM AGC: Script para iniciar Estanterias TreGec (Next.js dev) en pruebas locales
REM AGC: Accesible por IP para probar en el movil (misma red WiFi)
REM AGC: Usa puerto 3002. Mata procesos en ese puerto antes de iniciar.
cd /d "%~dp0"
echo Iniciando Estanterias TreGec...
echo.

REM AGC: Matar procesos que usan puerto 3002
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 3002 -ErrorAction SilentlyContinue | ForEach-Object { $p=Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue; if($p){ Write-Host 'Cerrando proceso en puerto 3002 (PID' $_.OwningProcess ')...'; Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue } }"
ping 127.0.0.1 -n 3 -w 1000 >nul
echo.

set _first=
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
  if not defined _first (
    set _first=%%a
    set _first=!_first: =!
  )
)
echo URL en este PC:     http://localhost:3002
if defined _first (
  echo En el movil WiFi:  http://!_first!:3002
) else (
  echo Para el movil:   usa la IP de este PC en la misma WiFi.
)
echo.

REM AGC: npm.cmd evita el error de ExecutionPolicy de PowerShell con npm.ps1
npm.cmd run dev -- --hostname 0.0.0.0
