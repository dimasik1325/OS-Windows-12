@echo off
rem ============================================================
rem Windows 12 Concept — сборка .exe (на Windows)
rem Требуется zig: winget install zig.zig  (или pip install ziglang)
rem ============================================================
cd /d "%~dp0"

python tools\embed_webroot.py || python3 tools\embed_webroot.py
if errorlevel 1 goto :err

where zig >nul 2>nul
if %errorlevel%==0 (
  zig build-exe main.c -O ReleaseSmall -target x86_64-windows-gnu -lc -lws2_32 -luser32 -lshell32 -lkernel32 -lgdi32 -femit-bin=build\Windows12Concept.exe
  goto :done
)

python -m ziglang build-exe main.c -O ReleaseSmall -target x86_64-windows-gnu -lc -lws2_32 -luser32 -lshell32 -lkernel32 -lgdi32 -femit-bin=build\Windows12Concept.exe
if errorlevel 1 goto :err

:done
echo.
echo Готово: build\Windows12Concept.exe
exit /b 0

:err
echo Ошибка сборки. Установите zig: winget install zig.zig
exit /b 1
