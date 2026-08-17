# FC Khukuri Auckland Desktop App PowerShell Launcher
$indexPath = Join-Path -Path $PSScriptRoot -ChildPath "index.html"
$fileUri = "file:///" + ($indexPath -replace "\\", "/")

Write-Host "==========================================================" -ForegroundColor Red
Write-Host "   FOOTBALL CLUB KHUKURI AUCKLAND - DESKTOP APPLICATION" -ForegroundColor Yellow
Write-Host "   Nepalese Football Club Auckland • NRF New Zealand" -ForegroundColor White
Write-Host "==========================================================" -ForegroundColor Red

$edgePath86 = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$edgePath = "${env:ProgramFiles}\Microsoft\Edge\Application\msedge.exe"
$chromePath = "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe"

if (Test-Path $edgePath) {
    Start-Process -FilePath $edgePath -ArgumentList "--app=$fileUri", "--window-size=1380,880"
} elseif (Test-Path $edgePath86) {
    Start-Process -FilePath $edgePath86 -ArgumentList "--app=$fileUri", "--window-size=1380,880"
} elseif (Test-Path $chromePath) {
    Start-Process -FilePath $chromePath -ArgumentList "--app=$fileUri", "--window-size=1380,880"
} else {
    Start-Process $indexPath
}
