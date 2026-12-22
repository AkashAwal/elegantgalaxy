# Registers the "EG Instagram Sync" scheduled task (run once; re-running updates it).
#   Triggers: daily 12:00 AM, and at every logon (catch-up after a night with the PC off).
#   StartWhenAvailable also runs a missed midnight job as soon as the PC wakes up.
# Remove with: Unregister-ScheduledTask -TaskName "EG Instagram Sync" -Confirm:$false
$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
$node = (Get-Command node).Source
$logDir = Join-Path $env:LOCALAPPDATA "eg-sync"
New-Item -ItemType Directory -Force $logDir | Out-Null
$log = Join-Path $logDir "sync.log"

$cmd = "& '$node' '$repo\scripts\sync-instagram.mjs' --push *>> '$log'"
$action = New-ScheduledTaskAction -Execute "powershell.exe" `
  -Argument "-NoProfile -WindowStyle Hidden -Command `"$cmd`"" -WorkingDirectory $repo
$triggers = @(
  (New-ScheduledTaskTrigger -Daily -At "12:00AM"),
  (New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME")
)
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries `
  -DontStopIfGoingOnBatteries -RunOnlyIfNetworkAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 20)

Register-ScheduledTask -TaskName "EG Instagram Sync" -Action $action -Trigger $triggers `
  -Settings $settings -Description "Copies new Instagram post images into the elegantgalaxy repo, commits and pushes." -Force | Out-Null
Write-Host "Registered. Log: $log"
