/*
 * ============================================================
 * WINDOWS 12 — WEB EDITION · LAUNCHER
 * ============================================================
 * Лаунчер Windows 12: открывает index.html в браузере
 * по умолчанию. Собирается в Windows12.exe.
 *
 * Сборка (Zig):
 *   python3 -m ziglang cc -target x86_64-windows \
 *     -o Windows12.exe launcher/launcher.c -lshell32
 *
 * Сборка (MinGW):
 *   x86_64-w64-mingw32-gcc -o Windows12.exe \
 *     launcher/launcher.c -lshell32
 *
 * Использование:
 *   1. Распакуйте архив OS-Windows-12.zip
 *   2. Запустите Windows12.exe двойным щелчком
 *   3. Система откроется в браузере по умолчанию
 * ============================================================
 */

#include <windows.h>
#include <shellapi.h>
#include <stdio.h>
#include <string.h>

/* ------------------------------------------------------------
 * Константы
 * ------------------------------------------------------------ */
#define APP_TITLE        "Windows 12 — Web Edition"
#define APP_VERSION      "26H1 · Сборка 26000.1"
#define HTML_FILENAME    "index.html"
#define MAX_PATH_LEN     1024

/* ------------------------------------------------------------
 * Получить каталог, в котором находится .exe
 * ------------------------------------------------------------ */
static void GetExeDirectory(char *out, size_t outSize)
{
    char exePath[MAX_PATH_LEN];
    DWORD len;

    len = GetModuleFileNameA(NULL, exePath, sizeof(exePath));
    if (len == 0 || len >= sizeof(exePath))
    {
        strncpy(out, ".", outSize - 1);
        out[outSize - 1] = '\0';
        return;
    }

    /* Отрезать имя файла, оставить каталог */
    char *slash = strrchr(exePath, '\\');
    if (slash == NULL)
    {
        slash = strrchr(exePath, '/');
    }
    if (slash != NULL)
    {
        *slash = '\0';
        strncpy(out, exePath, outSize - 1);
        out[outSize - 1] = '\0';
    }
    else
    {
        strncpy(out, ".", outSize - 1);
        out[outSize - 1] = '\0';
    }
}

/* ------------------------------------------------------------
 * Проверить существование файла
 * ------------------------------------------------------------ */
static int FileExists(const char *path)
{
    DWORD attrs = GetFileAttributesA(path);
    return (attrs != INVALID_FILE_ATTRIBUTES) &&
           ((attrs & FILE_ATTRIBUTE_DIRECTORY) == 0);
}

/* ------------------------------------------------------------
 * Открыть index.html в браузере по умолчанию
 * ------------------------------------------------------------ */
static int OpenInBrowser(const char *htmlPath)
{
    HINSTANCE result;

    result = ShellExecuteA(
        NULL,          /* Родительское окно */
        "open",        /* Действие: открыть */
        htmlPath,      /* Файл index.html */
        NULL,          /* Параметры */
        NULL,          /* Каталог */
        SW_SHOWNORMAL  /* Показать окно */
    );

    /* ShellExecute возвращает значение > 32 при успехе */
    return ((INT_PTR)result > 32);
}

/* ------------------------------------------------------------
 * Показать приветствие
 * ------------------------------------------------------------ */
static void ShowWelcome(void)
{
    char msg[512];

    snprintf(
        msg,
        sizeof(msg),
        "Добро пожаловать в Windows 12!\n\n"
        "Версия: %s\n\n"
        "Сейчас система откроется в браузере по умолчанию.\n\n"
        "Вход: клик по экрану блокировки, затем любой пароль.\n\n"
        "Приятной работы!",
        APP_VERSION
    );

    MessageBoxA(
        NULL,
        msg,
        APP_TITLE,
        MB_OK | MB_ICONINFORMATION
    );
}

/* ------------------------------------------------------------
 * Показать ошибку: index.html не найден
 * ------------------------------------------------------------ */
static void ShowNotFoundError(const char *exeDir)
{
    char msg[1024];

    snprintf(
        msg,
        sizeof(msg),
        "Файл %s не найден!\n\n"
        "Лаунчер ищет систему в каталоге:\n%s\n\n"
        "Убедитесь, что Windows12.exe находится рядом с index.html\n"
        "(распакуйте весь архив OS-Windows-12.zip).\n\n"
        "Или откройте index.html вручную двойным щелчком.",
        HTML_FILENAME,
        exeDir
    );

    MessageBoxA(
        NULL,
        msg,
        APP_TITLE,
        MB_OK | MB_ICONERROR
    );
}

/* ------------------------------------------------------------
 * Точка входа
 * ------------------------------------------------------------ */
int WINAPI WinMain(
    HINSTANCE hInstance,
    HINSTANCE hPrevInstance,
    LPSTR     lpCmdLine,
    int       nCmdShow)
{
    char exeDir[MAX_PATH_LEN];
    char htmlPath[MAX_PATH_LEN];
    int  opened;

    (void)hInstance;
    (void)hPrevInstance;
    (void)lpCmdLine;
    (void)nCmdShow;

    /* 1. Определить каталог .exe */
    GetExeDirectory(exeDir, sizeof(exeDir));

    /* 2. Сформировать путь к index.html */
    snprintf(htmlPath, sizeof(htmlPath), "%s\\%s", exeDir, HTML_FILENAME);

    /* 3. Проверить наличие файла */
    if (!FileExists(htmlPath))
    {
        ShowNotFoundError(exeDir);
        return 1;
    }

    /* 4. Приветствие */
    ShowWelcome();

    /* 5. Открыть в браузере */
    opened = OpenInBrowser(htmlPath);
    if (!opened)
    {
        MessageBoxA(
            NULL,
            "Не удалось открыть браузер.\n\n"
            "Откройте index.html вручную двойным щелчком.",
            APP_TITLE,
            MB_OK | MB_ICONWARNING
        );
        return 1;
    }

    return 0;
}

/* ------------------------------------------------------------
 * Конец лаунчера Windows 12
 * ------------------------------------------------------------ */
