<#
setup-and-run.ps1
Automates Node install (via winget), npm install, and starts the mock API + Vite dev server.
Run as Administrator for automatic Node install. If winget is not available the script will exit and ask for manual Node installation.
#>

param()

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "Project root: $root`n"

function CmdExists($cmd){ return (Get-Command $cmd -ErrorAction SilentlyContinue) -ne $null }

if (-not (CmdExists node)) {
  Write-Host "Node.js not found on PATH. Attempting to install Node.js LTS via winget...`n"
  if (CmdExists winget) {
    Write-Host "Running: winget install OpenJS.NodeJS.LTS -e"
    winget install OpenJS.NodeJS.LTS -e --silent
    Start-Sleep -Seconds 5
  } else {
    Write-Host "winget is not available. Please install Node.js LTS manually from https://nodejs.org and then re-run this script."
    exit 1
  }
}

if (-not (CmdExists node)) {
  Write-Host "Node still not found after attempted install. Please restart your terminal (or reboot) and run this script again."
  exit 1
}

Write-Host "Node version: $(node -v)"
Write-Host "npm version: $(npm -v)`n"

Set-Location $root

Write-Host "Installing project dependencies (npm install)...`n"
npm install

Write-Host "Starting local mock API in a new PowerShell window..."
Start-Process powershell -ArgumentList "-NoExit","-Command","cd `"$root`"; npm run start:api" -WindowStyle Normal

Start-Sleep -Seconds 2

Write-Host "Starting Vite dev server in a new PowerShell window..."
Start-Process powershell -ArgumentList "-NoExit","-Command","cd `"$root`"; npm run dev" -WindowStyle Normal

Write-Host "`nAll done. Open http://localhost:5173 (or the URL printed by Vite) to test the app.`n"
Write-Host "Login credentials: RRN=250051601115, DOB=21/07/2007"
