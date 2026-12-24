@echo off
setlocal
cd /d "%~dp0"
where dotnet >nul 2>&1
if errorlevel 1 goto fail
if not exist "%TEMP%\DenemeSiteBuild" mkdir "%TEMP%\DenemeSiteBuild"
set "OUT=%TEMP%\DenemeSiteBuild\%RANDOM%-%RANDOM%"
dotnet publish "%~dp0DenemeSite.csproj" -c Release -o "%OUT%" --self-contained false
if errorlevel 1 goto fail
powershell -NoProfile -Command "Compress-Archive -Path (Join-Path $env:OUT '*') -DestinationPath 'MonsterASP-Yukle.zip' -Force"
if errorlevel 1 goto fail
echo READY: MonsterASP-Yukle.zip
pause
exit /b 0
:fail
echo Publish failed. Check .NET 10 SDK and error messages.
pause
exit /b 1
