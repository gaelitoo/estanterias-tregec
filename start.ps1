# AGC: Script para iniciar Estanterias TreGec (Next.js dev) en pruebas locales
# AGC: Ejecutar: .\start.ps1
# AGC: Si falla npm por ExecutionPolicy, usa npm.cmd

Write-Host "Iniciando Estanterias TreGec..." -ForegroundColor Cyan
Write-Host "URL: http://localhost:3002" -ForegroundColor Green
Write-Host ""

# AGC: Liberar puerto 3002 si esta en uso
Get-NetTCPConnection -LocalPort 3002 -ErrorAction SilentlyContinue |
  ForEach-Object {
    $p = Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue
    if ($p) {
      Write-Host "Cerrando proceso en puerto 3002 (PID $($_.OwningProcess))..."
      Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue
    }
  }

npm.cmd run dev -- --hostname 0.0.0.0
