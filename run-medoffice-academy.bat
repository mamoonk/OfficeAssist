@echo off
setlocal

set "ROOT=%~dp0"
cd /d "%ROOT%"

echo ==========================================
echo   MedOffice Academy - Local Launcher
echo ==========================================
echo.

where python >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Python was not found on PATH.
  echo Install Python 3.12+ and try again.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm was not found on PATH.
  echo Install Node.js and try again.
  pause
  exit /b 1
)

if not exist "%ROOT%backend\.venv\Scripts\python.exe" (
  echo [Setup] Creating backend virtual environment...
  python -m venv "%ROOT%backend\.venv"
  if errorlevel 1 (
    echo [ERROR] Failed to create backend virtual environment.
    pause
    exit /b 1
  )
)

echo [Setup] Ensuring backend dependencies are installed...
"%ROOT%backend\.venv\Scripts\python.exe" -m pip install -r "%ROOT%backend\requirements.txt"
if errorlevel 1 (
  echo [ERROR] Failed to install backend dependencies.
  pause
  exit /b 1
)

if not exist "%ROOT%frontend\node_modules" (
  echo [Setup] Installing frontend dependencies...
  pushd "%ROOT%frontend"
  call npm install
  popd
)

echo.
echo [Start] Starting backend API on http://127.0.0.1:8000 ...
start "MedOffice Academy API" /D "%ROOT%backend" cmd /k ""%ROOT%backend\.venv\Scripts\python.exe" -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000"

echo [Start] Starting frontend on http://localhost:5173 ...
start "MedOffice Academy Web" /D "%ROOT%frontend" cmd /k "npm run dev"

echo.
echo Waiting for servers to start...
timeout /t 5 /nobreak >nul
start "" "http://localhost:5173"

echo.
echo MedOffice Academy is starting.
echo - API:      http://127.0.0.1:8000
echo - API docs: http://127.0.0.1:8000/docs
echo - Web app:  http://localhost:5173
echo.
echo Close the two server windows to stop the app.
echo.
pause
