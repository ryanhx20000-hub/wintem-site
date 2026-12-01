@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PORT=8080

where python >nul 2>nul
if %errorlevel%==0 set "PY=python"
if not defined PY (
  where py >nul 2>nul
  if %errorlevel%==0 set "PY=py -3"
)

if not defined PY (
  echo.
  echo 没有找到 Python。请先安装 Python 3：
  echo https://www.python.org/downloads/
  echo 安装时勾选 "Add python.exe to PATH"，然后重新双击本文件。
  echo.
  echo 也可以右键 index.html 选择 "Open with Live Server"（需安装 VS Code 插件）。
  echo.
  pause
  exit /b 1
)

echo 正在启动本地预览：http://127.0.0.1:%PORT%/
echo 关闭弹出的服务器窗口即可停止。
start "WINTEAM 本地预览" cmd /c "%PY% -m http.server %PORT%"
timeout /t 2 >nul
start "" "http://127.0.0.1:%PORT%/"
exit /b 0
