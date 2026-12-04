#!/usr/bin/env python3
"""Генерирует main.c — нативный лаунчер Windows 12 со встроенным webroot.
Запуск: python3 tools/embed_webroot.py
Выход:  main.c (компилируется в Windows12Concept.exe через zig/mingw/msvc)
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# (путь в webroot, тип содержимого)
TEXT_FILES = [
    ("index.html", "text/html; charset=utf-8"),
    ("css/base.css", "text/css; charset=utf-8"),
    ("css/desktop.css", "text/css; charset=utf-8"),
    ("css/apps.css", "text/css; charset=utf-8"),
    ("js/registry.js", "application/javascript; charset=utf-8"),
    ("js/boot.js", "application/javascript; charset=utf-8"),
    ("js/lockscreen.js", "application/javascript; charset=utf-8"),
    ("js/windowmanager.js", "application/javascript; charset=utf-8"),
    ("js/taskbar.js", "application/javascript; charset=utf-8"),
    ("js/panels.js", "application/javascript; charset=utf-8"),
    ("js/contextmenu.js", "application/javascript; charset=utf-8"),
    ("js/desktop.js", "application/javascript; charset=utf-8"),
    ("js/startmenu.js", "application/javascript; charset=utf-8"),
    ("js/main.js", "application/javascript; charset=utf-8"),
    ("js/apps.js", "application/javascript; charset=utf-8"),
    ("js/apps/explorer.js", "application/javascript; charset=utf-8"),
    ("js/apps/browser.js", "application/javascript; charset=utf-8"),
    ("js/apps/settings.js", "application/javascript; charset=utf-8"),
    ("js/apps/notepad.js", "application/javascript; charset=utf-8"),
    ("js/apps/calc.js", "application/javascript; charset=utf-8"),
    ("js/apps/terminal.js", "application/javascript; charset=utf-8"),
    ("js/apps/photos.js", "application/javascript; charset=utf-8"),
    ("js/apps/music.js", "application/javascript; charset=utf-8"),
    ("js/apps/store.js", "application/javascript; charset=utf-8"),
    ("js/apps/minesweeper.js", "application/javascript; charset=utf-8"),
    ("js/apps/paint.js", "application/javascript; charset=utf-8"),
    ("js/apps/clock.js", "application/javascript; charset=utf-8"),
    ("js/apps/weather.js", "application/javascript; charset=utf-8"),
    ("js/apps/about.js", "application/javascript; charset=utf-8"),
    ("assets/icons/winlogo.svg", "image/svg+xml"),
    ("assets/icons/explorer.svg", "image/svg+xml"),
    ("assets/icons/browser.svg", "image/svg+xml"),
    ("assets/icons/settings.svg", "image/svg+xml"),
    ("assets/icons/notepad.svg", "image/svg+xml"),
    ("assets/icons/calc.svg", "image/svg+xml"),
    ("assets/icons/terminal.svg", "image/svg+xml"),
    ("assets/icons/photos.svg", "image/svg+xml"),
    ("assets/icons/music.svg", "image/svg+xml"),
    ("assets/icons/store.svg", "image/svg+xml"),
    ("assets/icons/minesweeper.svg", "image/svg+xml"),
    ("assets/icons/paint.svg", "image/svg+xml"),
    ("assets/icons/clock.svg", "image/svg+xml"),
    ("assets/icons/weather.svg", "image/svg+xml"),
    ("assets/icons/about.svg", "image/svg+xml"),
    ("assets/icons/folder.svg", "image/svg+xml"),
    ("assets/icons/file.svg", "image/svg+xml"),
    ("assets/icons/txt.svg", "image/svg+xml"),
    ("assets/icons/search.svg", "image/svg+xml"),
    ("assets/icons/taskview.svg", "image/svg+xml"),
]

BINARY_FILES = [
    ("assets/wall-win12.jpg", "image/jpeg", "WALL1"),
    ("assets/wall-aurora.jpg", "image/jpeg", "WALL2"),
    ("assets/wall-sunset.jpg", "image/jpeg", "WALL3"),
    ("assets/wall-light.jpg", "image/jpeg", "WALL4"),
]


def esc_tokens(data: bytes):
    """Разбивает байты на C-строчные токены. Не-ASCII → \\ooo (ровно 3 октала — безопасно)."""
    out = []
    for b in data:
        c = chr(b)
        if c == '\\':
            out.append('\\\\')
        elif c == '"':
            out.append('\\"')
        elif c == '\n':
            out.append('\\n')
        elif c == '\t':
            out.append('\\t')
        elif 32 <= b < 127:
            out.append(c)
        else:
            out.append('\\%03o' % b)
    return out


def c_string_literals(data: bytes, max_chunk=2000) -> str:
    """Возвращает многострочный C-литерал, разрезанный ТОЛЬКО по границам токенов."""
    toks = esc_tokens(data)
    lines, cur = [], []
    size = 0
    for t in toks:
        if size + len(t) > max_chunk and cur:
            lines.append('  "%s"' % ''.join(cur))
            cur, size = [], 0
        cur.append(t)
        size += len(t)
    if cur:
        lines.append('  "%s"' % ''.join(cur))
    return '\n'.join(lines)


def build():
    parts = []
    parts.append(HEADER)
    parts.append("/* ======================= ВСТРОЕННЫЕ ФАЙЛЫ ======================= */\n\n")

    var_names = []
    for i, (rel, ctype) in enumerate(TEXT_FILES):
        var = "F_%03d" % i
        var_names.append((rel, ctype, var, None))
        with open(os.path.join(ROOT, rel), "rb") as fh:
            data = fh.read()
        parts.append('static const char %s[] =\n%s;\n\n' % (var, c_string_literals(data)))

    bin_names = []
    for rel, ctype, var in BINARY_FILES:
        with open(os.path.join(ROOT, rel), "rb") as fh:
            data = fh.read()
        bin_names.append((rel, ctype, var, len(data)))
        rows = []
        for j in range(0, len(data), 16):
            rows.append('  ' + ','.join('0x%02x' % b for b in data[j:j + 16]) + ',')
        parts.append('static const unsigned char %s[] = {\n%s\n};\n\n' % (var, '\n'.join(rows)))

    # таблица файлов
    parts.append("static const FileEntry FILES[] = {\n")
    for rel, ctype, var, _ in var_names:
        parts.append('  { "%s", "%s", (const unsigned char*)%s, 0, 1 },\n' % (rel, ctype, var))
    for rel, ctype, var, ln in bin_names:
        parts.append('  { "%s", "%s", %s, %d, 0 },\n' % (rel, ctype, var, ln))
    parts.append("};\n\n")

    parts.append(BODY)
    with open(os.path.join(ROOT, "main.c"), "w", newline="\n") as fh:
        fh.write(''.join(parts))
    size = os.path.getsize(os.path.join(ROOT, "main.c"))
    print("main.c сгенерирован: %.1f КБ, файлов: %d" % (size / 1024, len(var_names) + len(bin_names)))


HEADER = r'''/* ============================================================
   Windows 12 Concept — нативный лаунчер (.exe)
   ============================================================
   Что делает:
     1) Распаковывает веб-приложение ОС во %LOCALAPPDATA%\Windows12Concept
     2) Поднимает локальный HTTP-сервер (127.0.0.1:5656) на Winsock
     3) Открывает ОС в браузере по умолчанию
     4) Показывает небольшое окно управления

   Сборка (см. build.sh / build.bat):
     zig build-exe main.c -O ReleaseSmall -target x86_64-windows-gnu
        -lc -lws2_32 -luser32 -lshell32 -lkernel32 -lgdi32

   Этот файл сгенерирован скриптом tools/embed_webroot.py — не редактируйте вручную.
   ============================================================ */

#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <shellapi.h>
#include <winsock2.h>
#include <ws2tcpip.h>
#include <stdio.h>
#include <string.h>

#define APP_PORT 5656
#define APP_URL  "http://127.0.0.1:5656/"

typedef struct {
  const char* path;
  const char* ctype;
  const unsigned char* data;
  unsigned int len;
  int is_text;
} FileEntry;

'''

BODY = r'''
/* ======================= РАСПАКОВКА ======================= */

static BOOL WriteFileBytes(const char* dir, const char* rel, const unsigned char* data, unsigned int len) {
  char full[MAX_PATH * 2];
  FILE* f;
  _snprintf(full, sizeof(full), "%s\\%s", dir, rel);
  f = fopen(full, "wb");
  if (!f) return FALSE;
  fwrite(data, 1, len, f);
  fclose(f);
  return TRUE;
}

static void MkDir(const char* base, const char* sub) {
  char p[MAX_PATH * 2];
  _snprintf(p, sizeof(p), "%s\\%s", base, sub);
  CreateDirectoryA(p, NULL);
}

static void ExtractWebRoot(const char* base) {
  int i;
  for (i = 0; i < (int)(sizeof(FILES) / sizeof(FILES[0])); ++i) {
    const FileEntry* e = &FILES[i];
    unsigned int len = e->len;
    char sub[MAX_PATH];
    char* slash;
    if (e->is_text) len = (unsigned int)strlen((const char*)e->data);
    /* создать родительские папки */
    _snprintf(sub, sizeof(sub), "%s", e->path);
    slash = strrchr(sub, '/');
    if (slash) { *slash = 0; MkDir(base, sub); }
    WriteFileBytes(base, e->path, e->data, len);
  }
}

/* ======================= HTTP-СЕРВЕР ======================= */

static void SendAll(SOCKET s, const char* buf, int len) {
  int off = 0;
  while (off < len) {
    int n = send(s, buf + off, len - off, 0);
    if (n <= 0) return;
    off += n;
  }
}

static void SendText(SOCKET s, const char* head) {
  char buf[2048];
  int n = _snprintf(buf, sizeof(buf), "%s", head);
  SendAll(s, buf, n);
}

static void HandleClient(SOCKET c) {
  char req[2048];
  char method[16], path[1024];
  int got = 0, n;
  const FileEntry* found = NULL;
  int i;
  char head[512];

  memset(req, 0, sizeof(req));
  while (got < (int)sizeof(req) - 1) {
    n = recv(c, req + got, sizeof(req) - 1 - got, 0);
    if (n <= 0) break;
    got += n;
    if (strstr(req, "\r\n\r\n")) break;
  }
  req[got] = 0;

  if (sscanf(req, "%15s %1023s", method, path) != 2) return;
  if (_stricmp(method, "GET") != 0 && _stricmp(method, "HEAD") != 0) return;

  /* убрать query */
  { char* q = strchr(path, '?'); if (q) *q = 0; }
  if (!strcmp(path, "/")) _snprintf(path, sizeof(path), "/index.html");
  if (!strcmp(path, "/favicon.ico")) _snprintf(path, sizeof(path), "/assets/icons/winlogo.svg");

  for (i = 0; i < (int)(sizeof(FILES) / sizeof(FILES[0])); ++i) {
    if (!strcmp(FILES[i].path, path + 1)) { found = &FILES[i]; break; }
  }

  if (found) {
    unsigned int len = found->len;
    if (found->is_text) len = (unsigned int)strlen((const char*)found->data);
    n = _snprintf(head, sizeof(head),
      "HTTP/1.1 200 OK\r\nContent-Type: %s\r\nContent-Length: %u\r\n"
      "Cache-Control: no-store\r\nConnection: close\r\n\r\n", found->ctype, len);
    SendAll(c, head, n);
    if (found->is_text) SendAll(c, (const char*)found->data, (int)len);
    else SendAll(c, (const char*)found->data, (int)found->len);
  } else {
    SendText(c, "HTTP/1.1 404 Not Found\r\nContent-Type: text/plain; charset=utf-8\r\n"
      "Content-Length: 16\r\nConnection: close\r\n\r\nWindows 12: 404\n");
  }
}

static DWORD WINAPI ServerThread(LPVOID arg) {
  WSADATA wsa;
  SOCKET s;
  struct sockaddr_in addr;
  int reuse = 1, tries = 0;
  (void)arg;

  if (WSAStartup(MAKEWORD(2, 2), &wsa) != 0) return 1;
  s = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
  if (s == INVALID_SOCKET) return 1;
  setsockopt(s, SOL_SOCKET, SO_REUSEADDR, (char*)&reuse, sizeof(reuse));

  memset(&addr, 0, sizeof(addr));
  addr.sin_family = AF_INET;
  addr.sin_port = htons(APP_PORT);
  addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);

  while (bind(s, (struct sockaddr*)&addr, sizeof(addr)) != 0) {
    if (++tries >= 25) return 1; /* порт занят — возможно, ОС уже запущена */
    Sleep(300);
  }
  listen(s, 16);
  for (;;) {
    SOCKET c = accept(s, NULL, NULL);
    if (c == INVALID_SOCKET) continue;
    HandleClient(c);
    closesocket(c);
  }
  return 0;
}

/* ======================= GUI ======================= */

static HFONT g_font;
static BOOL g_started = FALSE;

static void LaunchBrowser(void) {
  ShellExecuteA(NULL, "open", APP_URL, NULL, NULL, SW_SHOWNORMAL);
}

static LRESULT CALLBACK WndProc(HWND hwnd, UINT msg, WPARAM wp, LPARAM lp) {
  switch (msg) {
    case WM_CREATE: {
      g_font = CreateFontA(-15, 0, 0, 0, FW_NORMAL, 0, 0, 0, DEFAULT_CHARSET,
                           0, 0, CLEARTYPE_QUALITY, 0, "Segoe UI");
      {
        HWND st = CreateWindowA("STATIC",
          "Windows 12 Concept работает в браузере по адресу\n"
          "http://127.0.0.1:5656/\n\n"
          "Это окно можно свернуть — ОС продолжит работу.\n"
          "Закрытие окна останавливает локальный сервер.",
          WS_CHILD | WS_VISIBLE | SS_LEFT, 18, 16, 380, 110, hwnd, NULL, NULL, NULL);
        SendMessageA(st, WM_SETFONT, (WPARAM)g_font, TRUE);
      }
      {
        HWND b1 = CreateWindowA("BUTTON", "Открыть Windows 12",
          WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON, 18, 130, 180, 34, hwnd,
          (HMENU)1, NULL, NULL);
        HWND b2 = CreateWindowA("BUTTON", "Завершить",
          WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON, 210, 130, 150, 34, hwnd,
          (HMENU)2, NULL, NULL);
        SendMessageA(b1, WM_SETFONT, (WPARAM)g_font, TRUE);
        SendMessageA(b2, WM_SETFONT, (WPARAM)g_font, TRUE);
      }
      return 0;
    }
    case WM_COMMAND:
      if (LOWORD(wp) == 1) LaunchBrowser();
      if (LOWORD(wp) == 2) DestroyWindow(hwnd);
      return 0;
    case WM_CLOSE:
      DestroyWindow(hwnd);
      return 0;
    case WM_DESTROY:
      PostQuitMessage(0);
      return 0;
  }
  return DefWindowProcA(hwnd, msg, wp, lp);
}

int WINAPI WinMain(HINSTANCE hInst, HINSTANCE hPrev, LPSTR cmdLine, int nShow) {
  char base[MAX_PATH];
  WNDCLASSA wc;
  MSG msg;
  HWND hwnd;
  HANDLE thread;

  (void)hPrev; (void)cmdLine; (void)nShow;

  /* папка установки */
  if (!GetEnvironmentVariableA("LOCALAPPDATA", base, MAX_PATH)) {
    if (!GetTempPathA(MAX_PATH, base)) { strcpy(base, "."); }
  }
  if (base[strlen(base) - 1] == '\\') base[strlen(base) - 1] = 0;
  strcat(base, "\\Windows12Concept");
  CreateDirectoryA(base, NULL);

  ExtractWebRoot(base);

  thread = CreateThread(NULL, 0, ServerThread, NULL, 0, NULL);
  if (!thread) {
    MessageBoxA(NULL, "Не удалось запустить локальный сервер.", "Windows 12", MB_ICONERROR);
    return 1;
  }
  CloseHandle(thread);

  /* дождаться сервера и открыть браузер */
  {
    int i;
    for (i = 0; i < 25; ++i) {
      SOCKET t = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
      struct sockaddr_in a;
      int ok;
      memset(&a, 0, sizeof(a));
      a.sin_family = AF_INET;
      a.sin_port = htons(APP_PORT);
      a.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
      ok = (connect(t, (struct sockaddr*)&a, sizeof(a)) == 0);
      closesocket(t);
      if (ok) break;
      Sleep(200);
    }
    LaunchBrowser();
    g_started = TRUE;
  }

  /* окно управления */
  memset(&wc, 0, sizeof(wc));
  wc.lpfnWndProc = WndProc;
  wc.hInstance = hInst;
  wc.hCursor = LoadCursor(NULL, IDC_ARROW);
  wc.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);
  wc.lpszClassName = "Win12Concept";
  RegisterClassA(&wc);

  hwnd = CreateWindowExA(0, "Win12Concept", "Windows 12 Concept",
    WS_OVERLAPPED | WS_CAPTION | WS_SYSMENU | WS_MINIMIZEBOX,
    CW_USEDEFAULT, CW_USEDEFAULT, 420, 200, NULL, NULL, hInst, NULL);
  if (hwnd) {
    ShowWindow(hwnd, SW_SHOWNORMAL);
    UpdateWindow(hwnd);
  }

  while (GetMessageA(&msg, NULL, 0, 0) > 0) {
    TranslateMessage(&msg);
    DispatchMessageA(&msg);
  }
  WSACleanup();
  return 0;
}
'''

if __name__ == "__main__":
    build()
