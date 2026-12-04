#!/usr/bin/env python3
"""Верификатор встроенных файлов main.c — сверяет каждый файл байт-в-байт.
Запуск: python3 tools/verify_embed.py
"""
import re
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from embed_webroot import TEXT_FILES, BINARY_FILES

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def decode_c_literal(lit: str) -> bytes:
    out = bytearray()
    i = 0
    while i < len(lit):
        c = lit[i]
        if c == '\\':
            n = lit[i + 1]
            if n == 'n':
                out.append(10); i += 2
            elif n == 't':
                out.append(9); i += 2
            elif n == '\\':
                out.append(92); i += 2
            elif n == '"':
                out.append(34); i += 2
            elif n in '01234567':
                out.append(int(lit[i + 1:i + 4], 8)); i += 4
            else:
                raise ValueError('неизвестный эскейп: ' + n)
        else:
            out.append(ord(c) & 0xFF)
            i += 1
    return bytes(out)


def extract_text_var(src: str, name: str):
    start = src.find('static const char %s[] =' % name)
    if start < 0:
        return None
    start = src.index('\n', start) + 1
    end = src.find(';\n\n', start)
    lit = src[start:end]
    lit = ''.join(re.findall(r'"((?:[^"\\]|\\.)*)"', lit))
    return decode_c_literal(lit)


def extract_bin_var(src: str, name: str):
    start = src.find('static const unsigned char %s[] = {' % name)
    if start < 0:
        return None
    end = src.find('};', start)
    body = src[start:end]
    return bytes(int(x, 16) for x in re.findall(r'0x([0-9a-fA-F]{2})', body))


def main():
    src = open(os.path.join(ROOT, 'main.c'), 'r', newline='').read()
    ok = True
    count = 0

    for i, (rel, _ctype) in enumerate(TEXT_FILES):
        var = 'F_%03d' % i
        got = extract_text_var(src, var)
        want = open(os.path.join(ROOT, rel), 'rb').read()
        if got != want:
            ok = False
            print('ОШИБКА:', rel, len(got or b''), '!=', len(want))
        else:
            count += 1

    for rel, _ctype, var in BINARY_FILES:
        got = extract_bin_var(src, var)
        want = open(os.path.join(ROOT, rel), 'rb').read()
        if got != want:
            ok = False
            print('ОШИБКА:', rel, len(got or b''), '!=', len(want))
        else:
            count += 1

    total = len(TEXT_FILES) + len(BINARY_FILES)
    print(f'Верификация: {count}/{total} файлов байт-в-байт', 'OK' if ok else 'ПРОВАЛ')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
