@echo off
rem Double-click: the work goes on by itself, one fresh Claude session after another. Close the window to stop.
chcp 65001 >nul
title Mon o Mostishko - auto work
cd /d "%~dp0.."
node tools\auto-work.mjs %*
echo.
pause
