#!/usr/bin/env bash
# ============================================================
# Windows 12 Concept — сборка нативного .exe лаунчера
# Требуется: python3 + zig (pip install ziglang ИЛИ zig из PATH)
# ============================================================
set -e
cd "$(dirname "$0")"

# 1. Встроить webroot в main.c
python3 tools/embed_webroot.py

# 2. Найти компилятор zig
mkdir -p build
if command -v zig >/dev/null 2>&1; then
  ZIG="zig"
elif python3 -m ziglang version >/dev/null 2>&1; then
  ZIG="python3 -m ziglang"
else
  echo "Ошибка: zig не найден. Установите: pip install ziglang"
  exit 1
fi

# 3. Сборка под Windows x64
$ZIG build-exe main.c -O ReleaseSmall -target x86_64-windows-gnu \
  -lc -lws2_32 -luser32 -lshell32 -lkernel32 -lgdi32 \
  -femit-bin=build/Windows12Concept.exe

echo ""
echo "Готово: build/Windows12Concept.exe ($(du -h build/Windows12Concept.exe | cut -f1))"
