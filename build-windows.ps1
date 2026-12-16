# Compila o Frutas para Windows (x64) e deixa o resultado em dist/.
# 과일을 Windows(x64)용으로 빌드해 dist/에 둡니다.
# Builds Frutas for Windows (x64) into dist/.
#
# Precisa / 필요한 것 / Requires:
#   - HMJE 1.0.0-beta.3 em / 설치 위치 / installed at %LOCALAPPDATA%\hmje
#   - LLVM 22 (não o 23 / 23이 아니라 / not 23) em HMJE_WINDOWS_CLANG
#   - Visual Studio Build Tools (MSVC + Windows SDK)

$ErrorActionPreference = 'Stop'
$projeto = $PSScriptRoot
$hmjec = Join-Path $env:LOCALAPPDATA 'hmje\bin\hmjec.exe'

if (-not $env:HMJE_WINDOWS_CLANG) {
  $env:HMJE_WINDOWS_CLANG = [Environment]::GetEnvironmentVariable('HMJE_WINDOWS_CLANG', 'User')
}
if (-not $env:HMJE_WINDOWS_CLANG) {
  $env:HMJE_WINDOWS_CLANG = Join-Path $env:LOCALAPPDATA 'Programs\LLVM-22-HMJE\bin\clang.exe'
}
Write-Host "clang: $env:HMJE_WINDOWS_CLANG"

$saida = Join-Path $projeto 'dist'
New-Item -ItemType Directory -Force $saida | Out-Null
$inicio = Get-Date
& $hmjec --project $projeto --artifact Frutas --target windows-exe -o (Join-Path $saida 'Frutas.exe')
if ($LASTEXITCODE -ne 0) { throw "hmjec: $LASTEXITCODE" }
Write-Host ("OK {0:N0} s: dist\Frutas.exe" -f ((Get-Date) - $inicio).TotalSeconds)
