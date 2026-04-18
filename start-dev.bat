@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
set PORTS=%~1
if "%PORTS%"=="" set PORTS=5173 3000 4200 8080
set HOME_PATH=%~2
if "%HOME_PATH%"=="" set HOME_PATH=/
set PM_CMD=
if exist "pnpm-lock.yaml" set PM_CMD=pnpm run dev
if not defined PM_CMD if exist "yarn.lock" set PM_CMD=yarn dev
if not defined PM_CMD if exist "bun.lockb" set PM_CMD=bun dev
if not defined PM_CMD if exist "package-lock.json" set PM_CMD=npm run dev
if not defined PM_CMD if exist "package.json" set PM_CMD=npm run dev
if not defined PM_CMD (
  echo 未找到可用的项目启动方式
  exit /b 1
)
start "dev-server" cmd /c "%PM_CMD%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ports = '%PORTS%'.Split(' '); $path = '%HOME_PATH%'; $base = 'http://localhost:'; $ok = $false; foreach ($p in $ports) { for ($i=0; $i -lt 120; $i++) { try { Invoke-WebRequest -Uri ($base + $p + '/') -TimeoutSec 1 | Out-Null; Start-Process ($base + $p + $path); $ok = $true; break } catch {} Start-Sleep -Milliseconds 500 } if ($ok) { break } } if (-not $ok) { Start-Process ($base + $ports[0] + $path) }"
exit /b 0
