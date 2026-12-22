# One-time: saves the Gmail address + app password used for sync-failure emails, then sends a test.
# Stored OUTSIDE the repo in %LOCALAPPDATA%\eg-sync\mail.json (readable only by your Windows account).
# Create an app password at https://myaccount.google.com/apppasswords (2-Step Verification must be on).
# You can reuse the one autouploader uses.
$ErrorActionPreference = "Stop"
$dir = Join-Path $env:LOCALAPPDATA "eg-sync"
New-Item -ItemType Directory -Force $dir | Out-Null
$file = Join-Path $dir "mail.json"

$user = Read-Host "Gmail address to send FROM (and receive alerts at)"
$sec  = Read-Host "Gmail app password (16 characters, input hidden)" -AsSecureString
$pass = [System.Net.NetworkCredential]::new("", $sec).Password -replace "\s", ""
$to   = Read-Host "Send alerts to (press Enter to use $user)"
if (-not $to) { $to = $user }

@{ user = $user; pass = $pass; to = $to } | ConvertTo-Json | Set-Content -Path $file -Encoding UTF8
icacls $file /inheritance:r /grant:r "$($env:USERNAME):F" | Out-Null
Write-Host "Saved to $file"

$repo = Split-Path -Parent $PSScriptRoot
node (Join-Path $repo "scripts\notify.mjs") --test
