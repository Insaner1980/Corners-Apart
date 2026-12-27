[CmdletBinding()]
param([switch]$PlanOnly, [switch]$AllowExternalUpload)

$ErrorActionPreference = 'Stop'
$created = $false
$root = Split-Path $PSScriptRoot
Push-Location -LiteralPath $root
try {
    # This standalone release has no Git revision. Fingerprint the actual analysis inputs.
    $files = Get-Item 'Corners Apart.html', 'package*.json', 'sonar-project.properties', 'tools/*' | Sort-Object Name
    $inputs = ($files | Get-FileHash -Algorithm SHA256).Hash -join ''
    $revision = [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData([Text.Encoding]::UTF8.GetBytes($inputs))).ToLowerInvariant()
    if (!$PlanOnly) {
        New-Item -ItemType Directory -Force reports/web | Out-Null
        node tools/source.mjs reports/web/sonar-game.js
        if ($LASTEXITCODE) { throw 'Script extraction failed.' }
        $created = $true
    }
    & 'C:\Dev\Web-check\tools\Invoke-WebSonar.ps1' -Root $root -StandaloneBranch master -StandaloneRevision $revision @PSBoundParameters
    exit $LASTEXITCODE
} finally {
    if ($created) { Remove-Item -LiteralPath reports/web/sonar-game.js }
    Pop-Location
}
