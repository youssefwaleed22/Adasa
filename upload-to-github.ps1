# Run this script after signing in to GitHub (see README steps below).
$ErrorActionPreference = "Stop"
$git = "C:\Program Files\Git\bin\git.exe"
$gh = "C:\Program Files\GitHub CLI\gh.exe"
Set-Location $PSScriptRoot

Write-Host "Checking GitHub login..."
& $gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Not logged in. Starting login (complete the steps in your browser)..."
    & $gh auth login -h github.com -p https -w
}

Write-Host ""
Write-Host "Creating repository and pushing to github.com/youssefwaleed22/Adasa ..."
& $gh repo create Adasa --public --source=. --remote=origin --push

if ($LASTEXITCODE -ne 0) {
    Write-Host "Repo may already exist. Trying push only..."
    & $git push -u origin main
}

Write-Host ""
Write-Host "Done. View your repo at: https://github.com/youssefwaleed22/Adasa"
