@echo off
setlocal
cd /d "%~dp0"
title Luna Launcher - Windows
where node >nul 2>nul || goto :missing
where pnpm >nul 2>nul || goto :missing
where cargo >nul 2>nul || goto :missing
echo Luna Launcher 0.1.0
echo.
echo Enter your Microsoft Application (client) ID, or leave empty for local testing.
echo Do NOT enter a client secret or a password.
set /p "LUNA_MICROSOFT_CLIENT_ID=Client ID: "
set "REFRACT_UPDATER_ENABLED=false"
set "GA_API_SECRET="
set "LUNA_DISCORD_CLIENT_ID="
echo.
echo Installing the locked project dependencies...
call pnpm install --frozen-lockfile
if errorlevel 1 goto :failed
echo.
echo 1 - Start development window
echo 2 - Build Windows installer
choice /c 12 /n /m "Select 1 or 2: "
if errorlevel 2 goto :build
call pnpm dev
if errorlevel 1 goto :failed
goto :done
:build
call pnpm --filter @refract/tauri-poc exec tauri build --config src-tauri/tauri.local.conf.json --bundles nsis
if errorlevel 1 goto :failed
echo.
echo Installer files: apps\tauri\src-tauri\target\release\bundle\nsis
goto :done
:missing
echo Install Node.js 24, pnpm 11 and Rust. See LUNA-README-RU.md.
goto :failed
:failed
echo.
echo Build failed. Read the error above and send a screenshot of it.
pause
exit /b 1
:done
pause
exit /b 0
