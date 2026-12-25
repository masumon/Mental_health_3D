@echo off
rem Double-click: runs every check on this PC with no coding agent and no tokens.
rem "auto-check.cmd quick" leaves out the long browser suites.
cd /d "%~dp0.."
call npm run check -- %*
echo.
echo ===== RESULT =====
findstr /b /c:"ok  " /c:"FAILED" test-results\check.txt
echo.
echo Full log: test-results\check.txt
pause
