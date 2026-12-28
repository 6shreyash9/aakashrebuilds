$ErrorActionPreference = 'Stop'
Set-Location "$PSScriptRoot\.."
$bin = 'C:\Program Files\PostgreSQL\18\bin'
$pg = "$pwd\tmp\pg"
if (!(Test-Path $pg)) {
  if (Test-Path .env.local) { throw 'Existing .env.local found' }
  New-Item tmp -ItemType Directory -Force | Out-Null
  $pw = node -p "require('crypto').randomBytes(24).toString('hex')"
  Set-Content -Encoding Ascii tmp/pw $pw
  try {
    & "$bin\initdb.exe" -D $pg -U unsaid --pwfile=tmp/pw -A scram-sha-256 --encoding=UTF8 --locale=C
    if ($LASTEXITCODE) { throw 'initdb failed' }
  } finally { Remove-Item -LiteralPath "$pwd\tmp\pw" }
  (Get-Content .env.example) -replace '^DATABASE_URL=$',"DATABASE_URL=postgresql://unsaid:$pw@127.0.0.1:55439/postgres" -replace '^ADMIN_PASSWORD=$',"ADMIN_PASSWORD=$(node -p "require('crypto').randomBytes(24).toString('hex')")" | Set-Content -Encoding Ascii .env.local
}
& "$bin\pg_ctl.exe" status -D $pg
if ($LASTEXITCODE) {
  & "$bin\pg_ctl.exe" -D $pg -l "$pwd\tmp\postgres.log" -o "-p 55439 -h 127.0.0.1" start
}
