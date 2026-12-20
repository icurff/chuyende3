$ErrorActionPreference='Stop'
$localPython=Join-Path $env:LOCALAPPDATA 'Programs\Python\Python313\python.exe'
if (Test-Path -LiteralPath $localPython) {
    & $localPython (Join-Path $PSScriptRoot 'serve.py')
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    & python (Join-Path $PSScriptRoot 'serve.py')
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    & py -3 (Join-Path $PSScriptRoot 'serve.py')
} else {
    throw 'Python 3 is required to open this local prototype.'
}