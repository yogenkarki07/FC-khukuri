@echo off
title FC Khukuri Auckland Desktop Application
echo ====================================================================
echo        FOOTBALL CLUB KHUKURI AUCKLAND - DESKTOP APPLICATION
echo             Nepalese Football Club Auckland • NRF Affiliated
echo ====================================================================
echo.
echo Launching FC Khukuri Desktop Window...
echo.

set "INDEX_PATH=%~dp0index.html"

:: Try launching with Microsoft Edge in App Mode (Dedicated desktop window)
if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
    start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app="file:///%INDEX_PATH%" --window-size=1380,880
    exit
)

if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
    start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --app="file:///%INDEX_PATH%" --window-size=1380,880
    exit
)

:: Fallback to Chrome in App Mode
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
    start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app="file:///%INDEX_PATH%" --window-size=1380,880
    exit
)

:: Fallback to Default Web Browser
start "" "%INDEX_PATH%"
exit
