# Compila o Frutas para Windows (x64) e deixa o resultado em dist/.
# 과일을 Windows(x64)용으로 빌드해 dist/에 둡니다.
# Builds Frutas for Windows (x64) into dist/.
#
# Precisa / 필요한 것 / Requires:
#   - HMJE 1.0.0-beta.3 em / 설치 위치 / installed at %LOCALAPPDATA%\hmje
#   - LLVM 22 (não o 23 / 23이 아니라 / not 23) em HMJE_WINDOWS_CLANG
#   - Visual Studio Build Tools (MSVC + Windows SDK)
#
# -Out <pasta>: outra pasta de saida / 다른 출력 폴더 / another output folder (padrao / 기본 / default: dist)
# -Artifact FrutasTest: a conferencia das regras, sem janela / 규칙의 시험(창 없음) / the rules test, no window

param(
  [string]$Out = (Join-Path $PSScriptRoot 'dist'),
  [ValidateSet('Frutas', 'FrutasTest')][string]$Artifact = 'Frutas'
)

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

$saida = $Out
New-Item -ItemType Directory -Force $saida | Out-Null
$inicio = Get-Date
$exe = Join-Path $saida "$Artifact.exe"
& $hmjec --project $projeto --artifact $Artifact --target windows-exe -o $exe
if ($LASTEXITCODE -ne 0) { throw "hmjec: $LASTEXITCODE" }
Write-Host ("OK {0:N0} s: {1}" -f ((Get-Date) - $inicio).TotalSeconds, $exe)
