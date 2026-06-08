$ErrorActionPreference = "Continue"
$log = Join-Path $PSScriptRoot "setup-result.txt"
"" | Out-File $log
Add-Content $log "Started $(Get-Date)"

$conn = "postgresql://neondb_owner:npg_8MjHByWbmc3r@ep-wandering-boat-aqpkvm3g.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require"
$host = "ep-wandering-boat-aqpkvm3g.c-8.us-east-1.aws.neon.tech"

function Invoke-NeonSql($query) {
  $body = @{ query = $query } | ConvertTo-Json
  $headers = @{ "Neon-Connection-String" = $conn; "Content-Type" = "application/json" }
  return Invoke-RestMethod -Uri "https://$host/sql" -Method POST -Headers $headers -Body $body
}

try {
  $test = Invoke-NeonSql "SELECT 1 as ok"
  Add-Content $log "Connection OK: $($test | ConvertTo-Json -Compress)"
} catch {
  Add-Content $log "Connection FAIL: $_"
  exit 1
}

$sql = Get-Content (Join-Path $PSScriptRoot "drizzle\init.sql") -Raw
$stmts = $sql -split ";" | ForEach-Object { $_.Trim() } | Where-Object { $_ -and $_ -notmatch "^--" }
foreach ($s in $stmts) {
  try {
    Invoke-NeonSql $s | Out-Null
    Add-Content $log "OK: $($s.Substring(0, [Math]::Min(50, $s.Length)))"
  } catch {
    Add-Content $log "ERR: $_ | $($s.Substring(0, [Math]::Min(40, $s.Length)))"
  }
}

Add-Content $log "Trying npm install..."
Set-Location $PSScriptRoot
npm install 2>&1 | Add-Content $log
npm run db:seed 2>&1 | Add-Content $log
Add-Content $log "Finished $(Get-Date)"
