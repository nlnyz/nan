@echo off
cd /d "%~dp0"
set "DONGYUAN_NODE=node.exe"
where node.exe >nul 2>nul
if errorlevel 1 (
  if exist "%USERPROFILE%\.codearts\runtimes\node\node.exe" (
    set "DONGYUAN_NODE=%USERPROFILE%\.codearts\runtimes\node\node.exe"
  ) else (
    echo Node.js 22 or later is required to launch the local editor.
    pause
    exit /b 1
  )
)
"%DONGYUAN_NODE%" serve.mjs "%~dp0editor" --open
if errorlevel 1 pause
