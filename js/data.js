/* ============================================================
   WINDOWS 12 — DATA.JS · Данные системы
   Виртуальная файловая система, реестр приложений,
   каталоги Магазина, библиотеки, справка, Copilot.
   ============================================================ */

/* ---------- Виртуальная файловая система ---------- */
const FS = {
  home: { name: 'Главная', icon: '🏠', type: 'folder', children: [] },
  documents: { name: 'Документы', icon: '📄', type: 'folder', children: [] },
  pictures: { name: 'Изображения', icon: '🖼️', type: 'folder', children: [] },
  music: { name: 'Музыка', icon: '🎵', type: 'folder', children: [] },
  downloads: { name: 'Загрузки', icon: '⬇️', type: 'folder', children: [] },
  videos: { name: 'Видео', icon: '🎬', type: 'folder', children: [] },
  projects: { name: 'Проекты', icon: '💼', type: 'folder', children: [] },
  games: { name: 'Игры', icon: '🎮', type: 'folder', children: [] },
  system: { name: 'Система', icon: '⚙️', type: 'folder', children: [] },
  backup: { name: 'Резервные копии', icon: '💾', type: 'folder', children: [] },
  school: { name: 'Учёба', icon: '🎓', type: 'folder', children: [] },
  work: { name: 'Работа', icon: '💼', type: 'folder', children: [] },
  archive: { name: 'Архив', icon: '🗄️', type: 'folder', children: [] },
  temp: { name: 'Временные файлы', icon: '🧹', type: 'folder', children: [] },

  readme: { name: 'README.txt', icon: '📝', type: 'file', size: '2 КБ', content: 'Добро пожаловать в Windows 12!\n\nЭто полноценная операционная система, работающая прямо в браузере.\n\nЧто умеет:\n• Окна можно перетаскивать, изменять размер, сворачивать\n• 30+ приложений: Проводник, Edge, Параметры, Блокнот, Калькулятор, Paint, Терминал, Фото, Музыка, Магазин, Часы, Погода, Диспетчер задач, Змейка, Сапёр, Тетрис, 2048, Copilot, Редактор кода, Видео, Почта, Карты, PDF, Редактор реестра, Диспетчер устройств, Очистка диска, Справка\n• Смена обоев, темы и акцентного цвета в Параметрах\n• Меню «Пуск», поиск, виджеты, быстрые параметры, уведомления\n• Контекстное меню по правому клику\n• Диалог «Выполнить» по Win+R\n\nПопробуйте команды в Терминале: help, neofetch, ls, echo, open, theme, wall' },
  notes: { name: 'Заметки.txt', icon: '📝', type: 'file', size: '1 КБ', content: 'Мои заметки:\n\n1. Сделать ОС Windows 12 ✅\n2. Добавить игры ✅\n3. Добавить ИИ Copilot ✅\n4. Сделать ZIP и EXE ✅\n5. Довести до совершенства ✅' },
  report: { name: 'Отчёт.docx', icon: '📘', type: 'file', size: '48 КБ', content: 'Отчёт о проделанной работе\n\nСистема Windows 12 успешно собрана с нуля и готова к использованию.' },
  plan: { name: 'План.txt', icon: '📋', type: 'file', size: '3 КБ', content: 'План развития Windows 12:\n\n- [x] Рабочий стол и окна\n- [x] Пуск и панель задач\n- [x] 30+ приложений\n- [x] 6 игр\n- [x] Copilot\n- [x] EXE-лаунчер\n- [ ] Облачная синхронизация\n- [ ] Мультипользовательские профили' },
  ideas: { name: 'Идеи.txt', icon: '💡', type: 'file', size: '2 КБ', content: 'Идеи для Windows 12:\n\n• Голосовой ассистент\n• Распознавание речи\n• Виртуальный рабочий стол\n• Темы оформления\n• Магазин приложений' },
  diary: { name: 'Дневник.txt', icon: '📔', type: 'file', size: '5 КБ', content: 'Дневник:\n\nСегодня собрал Windows 12 с нуля. Система получилась отличной!' },
  todo: { name: 'Задачи.txt', icon: '✅', type: 'file', size: '1 КБ', content: 'Задачи на сегодня:\n\n[ ] Купить продукты\n[x] Собрать ОС\n[ ] Позвонить маме\n[ ] Поиграть в Тетрис' },
  passwords: { name: 'Пароли.txt', icon: '🔑', type: 'file', size: '1 КБ', content: 'Мои пароли (не хранить в открытом виде!):\n\n- Почта: ••••••\n- Соцсети: ••••••' },
  recipes: { name: 'Рецепты.txt', icon: '🍲', type: 'file', size: '4 КБ', content: 'Рецепты:\n\n1. Паста карбонара\n2. Борщ\n3. Блины на молоке' },
  books: { name: 'Книги.txt', icon: '📚', type: 'file', size: '2 КБ', content: 'Список книг к прочтению:\n\n1. Дюна — Фрэнк Герберт\n2. 1984 — Джордж Оруэлл\n3. Мастер и Маргарита — Булгаков' },

  photo1: { name: 'Горы.jpg', icon: '🖼️', type: 'file', size: '2.4 МБ', img: 'https://picsum.photos/seed/mountain/800/600' },
  photo2: { name: 'Город.jpg', icon: '🖼️', type: 'file', size: '3.1 МБ', img: 'https://picsum.photos/seed/city9/800/600' },
  photo3: { name: 'Океан.jpg', icon: '🖼️', type: 'file', size: '1.8 МБ', img: 'https://picsum.photos/seed/ocean5/800/600' },
  photo4: { name: 'Лес.jpg', icon: '🖼️', type: 'file', size: '2.9 МБ', img: 'https://picsum.photos/seed/forest3/800/600' },
  photo5: { name: 'Пустыня.jpg', icon: '🖼️', type: 'file', size: '2.2 МБ', img: 'https://picsum.photos/seed/desert7/800/600' },
  photo6: { name: 'Космос.jpg', icon: '🖼️', type: 'file', size: '3.5 МБ', img: 'https://picsum.photos/seed/space2/800/600' },
  photo7: { name: 'Закат.jpg', icon: '🖼️', type: 'file', size: '2.7 МБ', img: 'https://picsum.photos/seed/sunset4/800/600' },
  photo8: { name: 'Река.jpg', icon: '🖼️', type: 'file', size: '1.9 МБ', img: 'https://picsum.photos/seed/river6/800/600' },
  photo9: { name: 'Зима.jpg', icon: '🖼️', type: 'file', size: '2.5 МБ', img: 'https://picsum.photos/seed/winter8/800/600' },
  photo10: { name: 'Лето.jpg', icon: '🖼️', type: 'file', size: '2.1 МБ', img: 'https://picsum.photos/seed/summer1/800/600' },
  photo11: { name: 'Осень.jpg', icon: '🖼️', type: 'file', size: '2.8 МБ', img: 'https://picsum.photos/seed/autumn2/800/600' },
  photo12: { name: 'Весна.jpg', icon: '🖼️', type: 'file', size: '2.3 МБ', img: 'https://picsum.photos/seed/spring3/800/600' },

  track1: { name: 'Neon Nights.mp3', icon: '🎵', type: 'file', size: '8.2 МБ' },
  track2: { name: 'Digital Dreams.mp3', icon: '🎵', type: 'file', size: '7.5 МБ' },
  track3: { name: 'Cyber Rain.mp3', icon: '🎵', type: 'file', size: '9.1 МБ' },
  track4: { name: 'Midnight Drive.mp3', icon: '🎵', type: 'file', size: '6.8 МБ' },
  track5: { name: 'Solar Wind.mp3', icon: '🎵', type: 'file', size: '7.9 МБ' },
  track6: { name: 'Echoes.mp3', icon: '🎵', type: 'file', size: '8.4 МБ' },

  setup: { name: 'Windows12_Setup.exe', icon: '💿', type: 'file', size: '1.2 ГБ' },
  clip1: { name: 'Трейлер.mp4', icon: '🎬', type: 'file', size: '156 МБ' },
  clip2: { name: 'Обзор.mp4', icon: '🎬', type: 'file', size: '89 МБ' },
  doc1: { name: 'Презентация.pptx', icon: '📊', type: 'file', size: '12 МБ' },
  sheet1: { name: 'Таблица.xlsx', icon: '📗', type: 'file', size: '340 КБ' },
  code1: { name: 'main.js', icon: '💻', type: 'file', size: '45 КБ' },
  code2: { name: 'style.css', icon: '🎨', type: 'file', size: '38 КБ' },
  code3: { name: 'index.html', icon: '🌐', type: 'file', size: '120 КБ' },
  code4: { name: 'app.py', icon: '🐍', type: 'file', size: '12 КБ' },
  code5: { name: 'README.md', icon: '📝', type: 'file', size: '4 КБ' },
  zip1: { name: 'Архив.zip', icon: '🗜️', type: 'file', size: '25 МБ' },
  img1: { name: 'Обои.png', icon: '🖼️', type: 'file', size: '5.2 МБ' },
  pdf1: { name: 'Инструкция.pdf', icon: '📕', type: 'file', size: '3.4 МБ' },
  txt1: { name: 'Лицензия.txt', icon: '📜', type: 'file', size: '8 КБ' },

};

FS.home.children = ['documents','pictures','music','downloads','videos','projects','games','system','backup','school','work','archive','temp'];
FS.documents.children = ['readme','notes','report','plan','ideas','diary','todo','passwords','recipes','books'];
FS.pictures.children = ['photo1','photo2','photo3','photo4','photo5','photo6','photo7','photo8','photo9','photo10','photo11','photo12'];
FS.music.children = ['track1','track2','track3','track4','track5','track6'];
FS.downloads.children = ['setup','zip1','pdf1'];
FS.videos.children = ['clip1','clip2'];
FS.projects.children = ['code1','code2','code3','code4','code5','doc1','sheet1'];
FS.games.children = [];
FS.system.children = ['txt1'];
FS.backup.children = ['zip1'];
FS.school.children = ['books','diary'];
FS.work.children = ['report','doc1','sheet1'];
FS.archive.children = ['zip1','img1'];
FS.temp.children = [];

const PATH_NAMES = { home: 'Главная', documents: 'Документы', pictures: 'Изображения', music: 'Музыка', downloads: 'Загрузки', videos: 'Видео', projects: 'Проекты', games: 'Игры', system: 'Система', backup: 'Резервные копии', school: 'Учёба', work: 'Работа', archive: 'Архив', temp: 'Временные файлы' };

/* ---------- Реестр приложений (30+) ---------- */
const APPS = {
  explorer: { name: 'Проводник', icon: '📁', w: 820, h: 520, color: '#ffb900' },
  edge: { name: 'Edge', icon: '🌐', w: 900, h: 560, color: '#0c88ce' },
  settings: { name: 'Параметры', icon: '⚙️', w: 860, h: 560, color: '#8a8886' },
  notepad: { name: 'Блокнот', icon: '📝', w: 620, h: 460, color: '#4cc2ff' },
  calculator: { name: 'Калькулятор', icon: '🧮', w: 360, h: 560, color: '#5b5fc7' },
  paint: { name: 'Paint', icon: '🎨', w: 780, h: 560, color: '#e74856' },
  terminal: { name: 'Терминал', icon: '⌨️', w: 700, h: 460, color: '#1b1b1b' },
  photos: { name: 'Фотографии', icon: '🖼️', w: 840, h: 540, color: '#8764b8' },
  music: { name: 'Музыка', icon: '🎵', w: 540, h: 580, color: '#d13438' },
  store: { name: 'Магазин', icon: '🛍️', w: 880, h: 560, color: '#0078d4' },
  clock: { name: 'Часы', icon: '🕐', w: 580, h: 540, color: '#038387' },
  weather: { name: 'Погода', icon: '⛅', w: 700, h: 520, color: '#4cc2ff' },
  taskmgr: { name: 'Диспетчер задач', icon: '📊', w: 660, h: 520, color: '#ca5010' },
  snake: { name: 'Змейка', icon: '🐍', w: 480, h: 580, color: '#107c10' },
  minesweeper: { name: 'Сапёр', icon: '💣', w: 480, h: 560, color: '#d13438' },
  tetris: { name: 'Тетрис', icon: '🧱', w: 560, h: 600, color: '#8764b8' },
  g2048: { name: '2048', icon: '🔢', w: 520, h: 580, color: '#ca5010' },
  memory: { name: 'Пары', icon: '🃏', w: 520, h: 540, color: '#038387' },
  tictactoe: { name: 'Крестики-нолики', icon: '❌', w: 480, h: 520, color: '#5b5fc7' },
  copilot: { name: 'Copilot', icon: '✨', w: 540, h: 580, color: '#8764b8' },
  codeeditor: { name: 'Редактор кода', icon: '💻', w: 880, h: 560, color: '#1b1b1b' },
  video: { name: 'Видео', icon: '🎬', w: 760, h: 560, color: '#d13438' },
  mail: { name: 'Почта', icon: '✉️', w: 860, h: 540, color: '#0078d4' },
  maps: { name: 'Карты', icon: '🗺️', w: 860, h: 560, color: '#107c10' },
  pdfviewer: { name: 'PDF', icon: '📕', w: 720, h: 560, color: '#e74856' },
  registry: { name: 'Редактор реестра', icon: '🗂️', w: 820, h: 520, color: '#8a8886' },
  devices: { name: 'Диспетчер устройств', icon: '🔌', w: 700, h: 520, color: '#5b5fc7' },
  cleanup: { name: 'Очистка диска', icon: '🧹', w: 640, h: 520, color: '#038387' },
  help: { name: 'Справка', icon: '❓', w: 860, h: 560, color: '#0067c0' },
  about: { name: 'О системе', icon: 'ℹ️', w: 540, h: 540, color: '#0067c0' },
  pc: { name: 'Этот компьютер', icon: '💻', w: 780, h: 500, color: '#5b5fc7' },
  bin: { name: 'Корзина', icon: '🗑️', w: 660, h: 440, color: '#8a8886' },
  calendar: { name: 'Календарь', icon: '📅', w: 640, h: 540, color: '#0067c0' },
  contacts: { name: 'Контакты', icon: '👥', w: 600, h: 500, color: '#8764b8' },
  notes: { name: 'Заметки', icon: '🗒️', w: 620, h: 500, color: '#ffb900' },
  todo: { name: 'Задачи', icon: '✅', w: 600, h: 500, color: '#107c10' },
  dictionary: { name: 'Словарь', icon: '📖', w: 620, h: 500, color: '#5b5fc7' },
  translator: { name: 'Переводчик', icon: '🌐', w: 620, h: 500, color: '#038387' },
  converter: { name: 'Конвертер', icon: '🔄', w: 620, h: 480, color: '#ca5010' },
  passgen: { name: 'Генератор паролей', icon: '🔑', w: 600, h: 480, color: '#d13438' },
  pomodoro: { name: 'Помидор', icon: '🍅', w: 520, h: 520, color: '#e74856' },
  alarm: { name: 'Будильник', icon: '⏰', w: 560, h: 480, color: '#5b5fc7' },
  news: { name: 'Новости', icon: '📰', w: 680, h: 520, color: '#0078d4' },
  currency: { name: 'Валюты', icon: '💱', w: 620, h: 480, color: '#107c10' },
  checkers: { name: 'Шашки', icon: '⚫', w: 560, h: 600, color: '#8a8886' },
  battleship: { name: 'Морской бой', icon: '🚢', w: 560, h: 600, color: '#0067c0' },
  flappy: { name: 'Птичка', icon: '🐤', w: 480, h: 600, color: '#ffb900' },
  breakout: { name: 'Арканоид', icon: '🧱', w: 520, h: 600, color: '#e74856' },
  pong: { name: 'Пинг-понг', icon: '🏓', w: 520, h: 560, color: '#038387' },
  services: { name: 'Службы', icon: '⚙️', w: 680, h: 520, color: '#8a8886' },
  firewall: { name: 'Брандмауэр', icon: '🧱', w: 680, h: 520, color: '#d13438' },
  antivirus: { name: 'Защита Windows', icon: '🛡️', w: 640, h: 520, color: '#107c10' },
  defrag: { name: 'Дефрагментатор', icon: '💿', w: 640, h: 500, color: '#5b5fc7' },
  backup: { name: 'Резервное копирование', icon: '💾', w: 640, h: 500, color: '#038387' },
  scheduler: { name: 'Планировщик', icon: '🗓️', w: 680, h: 500, color: '#8764b8' },
  events: { name: 'Журнал событий', icon: '📜', w: 680, h: 500, color: '#8a8886' },
  performance: { name: 'Производительность', icon: '⚡', w: 640, h: 500, color: '#ca5010' },
  activation: { name: 'Активация', icon: '🔑', w: 560, h: 500, color: '#0067c0' },
  utilities: { name: 'Утилиты', icon: '🛠️', w: 860, h: 560, color: '#5b5fc7' },
  clipboard: { name: 'Буфер обмена', icon: '📋', w: 640, h: 520, color: '#8a8886' },
  screenrec: { name: 'Запись экрана', icon: '⏺', w: 600, h: 520, color: '#d13438' },
  voice: { name: 'Голосовой ассистент', icon: '🎤', w: 600, h: 520, color: '#8764b8' },
  focus: { name: 'Фокус', icon: '🎯', w: 560, h: 520, color: '#038387' },
  widgets: { name: 'Виджеты', icon: '🌤️', w: 640, h: 520, color: '#4cc2ff' },
  texteditor: { name: 'Текстовый редактор', icon: '📝', w: 720, h: 540, color: '#5b5fc7' },
  imageviewer: { name: 'Просмотр изображений', icon: '🖼️', w: 760, h: 540, color: '#8764b8' },
  recorder: { name: 'Диктофон', icon: '🎙️', w: 560, h: 520, color: '#d13438' },
  solitaire: { name: 'Косынка', icon: '🃏', w: 520, h: 540, color: '#107c10' },
  chess: { name: 'Шахматы', icon: '♔', w: 560, h: 600, color: '#8a8886' },
  football: { name: 'Футбол', icon: '⚽', w: 560, h: 560, color: '#107c10' },
  wheel: { name: 'Колесо фортуны', icon: '🎡', w: 520, h: 560, color: '#ca5010' },
  quiz: { name: 'Викторина', icon: '❓', w: 640, h: 520, color: '#0067c0' },
};

const PINNED = ['edge','explorer','store','settings','notepad','calculator','paint','terminal','photos','music','clock','weather','snake','minesweeper','tetris','g2048','copilot','codeeditor','video','mail','maps','taskmgr','help','about','calendar','notes','todo','checkers','battleship','flappy','utilities'];

/* ---------- Обои и акценты ---------- */
const WALLS = [
  { n: 'Горы', u: 'https://picsum.photos/seed/win12a/1920/1080' },
  { n: 'Город', u: 'https://picsum.photos/seed/win12b/1920/1080' },
  { n: 'Океан', u: 'https://picsum.photos/seed/win12c/1920/1080' },
  { n: 'Лес', u: 'https://picsum.photos/seed/win12d/1920/1080' },
  { n: 'Космос', u: 'https://picsum.photos/seed/win12e/1920/1080' },
  { n: 'Закат', u: 'https://picsum.photos/seed/win12f/1920/1080' },
  { n: 'Пустыня', u: 'https://picsum.photos/seed/win12g/1920/1080' },
  { n: 'Река', u: 'https://picsum.photos/seed/win12h/1920/1080' },
  { n: 'Зима', u: 'https://picsum.photos/seed/win12i/1920/1080' },
  { n: 'Лето', u: 'https://picsum.photos/seed/win12j/1920/1080' },
  { n: 'Осень', u: 'https://picsum.photos/seed/win12k/1920/1080' },
  { n: 'Весна', u: 'https://picsum.photos/seed/win12l/1920/1080' },
];
const ACCENTS = ['#0067c0','#5b5fc7','#8764b8','#d13438','#ca5010','#107c10','#038387','#e74856','#0078d4','#00adef','#ffb900','#ff6b6b'];

/* ---------- Библиотека фотографий ---------- */
const PHOTOS = [
  { n: 'Горы', u: 'https://picsum.photos/seed/mountain/800/600', e: '🏔️' },
  { n: 'Город', u: 'https://picsum.photos/seed/city9/800/600', e: '🏙️' },
  { n: 'Океан', u: 'https://picsum.photos/seed/ocean5/800/600', e: '🌊' },
  { n: 'Лес', u: 'https://picsum.photos/seed/forest3/800/600', e: '🌲' },
  { n: 'Пустыня', u: 'https://picsum.photos/seed/desert7/800/600', e: '🏜️' },
  { n: 'Космос', u: 'https://picsum.photos/seed/space2/800/600', e: '🚀' },
  { n: 'Закат', u: 'https://picsum.photos/seed/sunset4/800/600', e: '🌅' },
  { n: 'Река', u: 'https://picsum.photos/seed/river6/800/600', e: '🏞️' },
  { n: 'Зима', u: 'https://picsum.photos/seed/winter8/800/600', e: '❄️' },
  { n: 'Лето', u: 'https://picsum.photos/seed/summer1/800/600', e: '☀️' },
  { n: 'Осень', u: 'https://picsum.photos/seed/autumn2/800/600', e: '🍂' },
  { n: 'Весна', u: 'https://picsum.photos/seed/spring3/800/600', e: '🌸' },
];

/* ---------- Библиотека музыки ---------- */
const TRACKS = [
  { n: 'Neon Nights', a: 'Synthwave Collective', d: '3:42', e: '🌃', g: 'linear-gradient(135deg,#d13438,#8764b8)' },
  { n: 'Digital Dreams', a: 'Pixel Band', d: '4:05', e: '💭', g: 'linear-gradient(135deg,#0067c0,#00adef)' },
  { n: 'Cyber Rain', a: 'Neon District', d: '3:18', e: '🌧️', g: 'linear-gradient(135deg,#5b5fc7,#8764b8)' },
  { n: 'Midnight Drive', a: 'Night Riders', d: '3:56', e: '🌙', g: 'linear-gradient(135deg,#1b1b1b,#5b5fc7)' },
  { n: 'Solar Wind', a: 'Cosmic Waves', d: '4:22', e: '☀️', g: 'linear-gradient(135deg,#ffb900,#e74856)' },
  { n: 'Echoes', a: 'Deep Space', d: '3:37', e: '🔊', g: 'linear-gradient(135deg,#038387,#107c10)' },
];

/* ---------- Каталог Магазина ---------- */
const STORE_CATALOG = [
  { ic: '🎮', n: 'Игры', desc: '1000+ игр' },
  { ic: '📱', n: 'Приложения', desc: 'Тысячи приложений' },
  { ic: '🎬', n: 'Фильмы', desc: 'Кино и сериалы' },
  { ic: '🎵', n: 'Музыка', desc: 'Миллионы треков' },
  { ic: '📚', n: 'Книги', desc: 'Электронные книги' },
  { ic: '🛠️', n: 'Инструменты', desc: 'Утилиты и программы' },
  { ic: '🎨', n: 'Дизайн', desc: 'Графика и 3D' },
  { ic: '💼', n: 'Продуктивность', desc: 'Офисные приложения' },
  { ic: '📸', n: 'Фото', desc: 'Редакторы фото' },
  { ic: '🎓', n: 'Образование', desc: 'Курсы и учебники' },
  { ic: '🏥', n: 'Здоровье', desc: 'Фитнес и медицина' },
  { ic: '✈️', n: 'Путешествия', desc: 'Карты и бронирование' },
];

/* ---------- Прогноз погоды ---------- */
const FORECAST = [
  ['Пн','⛅','+18°','30%'],
  ['Вт','🌧️','+14°','80%'],
  ['Ср','☀️','+21°','10%'],
  ['Чт','☀️','+23°','5%'],
  ['Пт','⛅','+19°','20%'],
  ['Сб','🌦️','+16°','60%'],
  ['Вс','☀️','+20°','15%'],
];
const HOURLY = [
  ['12:00','⛅','+18°'],
  ['13:00','⛅','+19°'],
  ['14:00','🌤️','+20°'],
  ['15:00','☀️','+21°'],
  ['16:00','☀️','+21°'],
  ['17:00','🌤️','+20°'],
  ['18:00','⛅','+18°'],
  ['19:00','⛅','+17°'],
  ['20:00','🌥️','+16°'],
  ['21:00','🌥️','+15°'],
  ['22:00','🌙','+14°'],
  ['23:00','🌙','+13°'],
];

/* ---------- Почта ---------- */
const MAILS = [
  { from: 'Microsoft', subj: 'Добро пожаловать в Windows 12!', prev: 'Спасибо, что выбрали Windows 12. В этом письме — краткий обзор возможностей новой системы.', date: 'Сегодня, 09:00', unread: true, body: 'Добро пожаловать в Windows 12!\n\nСпасибо, что выбрали новую операционную систему Microsoft.\n\nЧто нового:\n• Стеклянный интерфейс Fluent\n• Встроенный ИИ Copilot\n• Плавающий рабочий стол\n• 30+ приложений из коробки\n\nПриятной работы!' },
  { from: 'Команда Windows', subj: 'Обновление 26H1 уже доступно', prev: 'Сборка 26000.1 включает улучшения производительности и безопасности.', date: 'Вчера, 18:30', unread: true, body: 'Обновление 26H1 уже доступно.\n\nВ этой сборке:\n• Ускорена загрузка системы на 15%\n• Исправлены ошибки в Проводнике\n• Добавлены новые обои\n\nУстановите обновление в Параметрах → Windows Update.' },
  { from: 'Магазин', subj: 'Ваше приложение установлено', prev: 'Приложение «Игры» успешно установлено из Магазина Windows.', date: 'Вчера, 12:15', unread: false, body: 'Ваше приложение успешно установлено.\n\nВы можете запустить его из меню «Пуск» или с рабочего стола.' },
  { from: 'Copilot', subj: 'Советы по работе с ИИ', prev: 'Copilot теперь умеет открывать приложения и отвечать на вопросы.', date: 'Понедельник', unread: false, body: 'Привет! Я Copilot.\n\nПопробуйте написать мне:\n• «открой калькулятор»\n• «что ты умеешь?»\n• «расскажи анекдот»\n\nЯ всегда рядом в панели задач.' },
  { from: 'Безопасность', subj: 'Проверка защиты завершена', prev: 'Антивирусная проверка не выявила угроз. Система защищена.', date: 'Воскресенье', unread: false, body: 'Проверка защиты завершена.\n\nУгроз не обнаружено. Ваша система находится под защитой Windows Defender.' },
];

/* ---------- Видео ---------- */
const VIDEOS = [
  { n: 'Трейлер Windows 12', e: '🎬', g: 'linear-gradient(135deg,#0067c0,#00adef)', d: '2:34' },
  { n: 'Обзор интерфейса', e: '🪟', g: 'linear-gradient(135deg,#5b5fc7,#8764b8)', d: '5:12' },
  { n: 'Copilot в деле', e: '✨', g: 'linear-gradient(135deg,#8764b8,#d13438)', d: '3:45' },
  { n: 'Игры на Windows 12', e: '🎮', g: 'linear-gradient(135deg,#107c10,#038387)', d: '4:20' },
  { n: 'Настройка системы', e: '⚙️', g: 'linear-gradient(135deg,#8a8886,#5b5fc7)', d: '6:08' },
  { n: 'Советы и трюки', e: '💡', g: 'linear-gradient(135deg,#ffb900,#ca5010)', d: '3:30' },
];

/* ---------- PDF-документ ---------- */
const PDF_PAGES = [
  { title: 'Руководство пользователя Windows 12', body: '<p>Добро пожаловать в Windows 12 — операционную систему нового поколения. Это руководство поможет вам освоить все возможности системы.</p><p>Windows 12 построена на модульном ядре WinCore и веб-технологиях, поэтому работает прямо в браузере без установки.</p><h2>Содержание</h2><p>1. Начало работы<br>2. Рабочий стол и окна<br>3. Меню «Пуск»<br>4. Приложения<br>5. Игры<br>6. Copilot<br>7. Настройка системы</p>' },
  { title: 'Глава 1. Начало работы', body: '<p>После загрузки системы вы увидите экран блокировки. Нажмите в любом месте и введите пароль (подойдёт любой).</p><p>На рабочем столе находятся иконки приложений. Двойной щелчок открывает приложение. Правый щелчок вызывает контекстное меню.</p><h2>Панель задач</h2><p>Плавающая панель задач внизу экрана содержит кнопку «Пуск», поиск, виджеты, Copilot и системный трей с часами.</p>' },
  { title: 'Глава 2. Приложения', body: '<p>Windows 12 включает более 30 приложений: Проводник, Edge, Параметры, Блокнот, Калькулятор, Paint, Терминал, Фотографии, Музыка, Магазин, Часы, Погода и другие.</p><p>Все окна можно перетаскивать, изменять размер, сворачивать и разворачивать. Привязка к верхнему краю экрана разворачивает окно на весь экран.</p><h2>Терминал</h2><p>В Терминале доступны команды: help, neofetch, ls, echo, date, open, theme, wall, clear.</p>' },
  { title: 'Глава 3. Игры и Copilot', body: '<p>В системе есть 6 игр: Змейка, Сапёр, Тетрис, 2048, Пары и Крестики-нолики. Рекорды сохраняются автоматически.</p><p>Copilot — ИИ-ассистент. Он открывает приложения по команде, отвечает на вопросы и шутит. Попробуйте: «открой тетрис».</p><h2>Завершение</h2><p>Спасибо, что используете Windows 12! Приятной работы.</p>' },
];

/* ---------- Реестр ---------- */
const REGISTRY = {
  'HKEY_LOCAL_MACHINE': {
    'SOFTWARE': { 'Microsoft': { 'Windows': { 'CurrentVersion': { 'Build': '26000.1', 'ProductName': 'Windows 12 Pro', 'InstallDate': '2026-12-04' } } } },
    'SYSTEM': { 'Setup': { 'OSName': 'Windows 12', 'Version': '26H1' } },
  },
  'HKEY_CURRENT_USER': {
    'Software': { 'Microsoft': { 'Windows': { 'CurrentVersion': { 'Theme': 'Light', 'Accent': '#0067c0', 'Wallpaper': 'win12a' } } } },
    'Control Panel': { 'Desktop': { 'Wallpaper': 'win12a', 'Theme': 'Light' } },
  },
};

/* ---------- Устройства ---------- */
const DEVICES = [
  { ic: '🖥️', n: 'Дисплей', st: 'FluentDisplay 1920×1080 · 60 Гц' },
  { ic: '⌨️', n: 'Клавиатура', st: 'USB Keyboard · Работает' },
  { ic: '🖱️', n: 'Мышь', st: 'Precision Mouse · Работает' },
  { ic: '🔊', n: 'Звук', st: 'Динамики Realtek · Громкость 65%' },
  { ic: '📶', n: 'Сеть', st: 'Wi-Fi адаптер · Подключено к HomeNet' },
  { ic: '🔋', n: 'Батарея', st: '87% · Зарядка' },
  { ic: '💾', n: 'Накопитель', st: 'SSD 256 ГБ · Здоровье 98%' },
  { ic: '🎮', n: 'Контроллер', st: 'Xbox Controller · Подключён' },
  { ic: '🖨️', n: 'Принтер', st: 'Не подключён' },
  { ic: '📷', n: 'Камера', st: 'HD Webcam · Работает' },
];

/* ---------- Справка ---------- */
const HELP_ARTICLES = [
  { id: 'start', ic: '🚀', title: 'Начало работы', desc: 'Как войти в систему и открыть первое приложение.', body: '<h1>Начало работы</h1><p>После загрузки вы увидите экран блокировки. Нажмите в любом месте, введите любой пароль и нажмите Enter.</p><h2>Открытие приложений</h2><ul><li>Двойной щелчок по иконке на рабочем столе</li><li>Кнопка «Пуск» → закреплённые приложения</li><li>Поиск (Win+S) → название приложения</li><li>Диалог «Выполнить» (Win+R) → имя приложения</li></ul><div class="tip">💡 Совет: нажмите Win+D, чтобы показать рабочий стол, и Win+E, чтобы открыть Проводник.</div>' },
  { id: 'windows', ic: '🪟', title: 'Окна', desc: 'Перетаскивание, размер, привязка и сворачивание окон.', body: '<h1>Работа с окнами</h1><p>Каждое приложение открывается в отдельном окне. Окна можно свободно перемещать и изменять размер.</p><h2>Действия</h2><ul><li>Перетаскивание — за заголовок окна</li><li>Изменение размера — за правый нижний угол</li><li>Развернуть — кнопка ▢ или двойной щелчок по заголовку</li><li>Привязка — перетащите окно к верхнему краю экрана</li><li>Свернуть — кнопка — в заголовке</li></ul><div class="tip">💡 Совет: перетащите окно к левому или правому краю, чтобы занять половину экрана.</div>' },
  { id: 'terminal', ic: '⌨️', title: 'Терминал', desc: 'Команды терминала Windows 12.', body: '<h1>Терминал</h1><p>Терминал — командная строка системы. Введите <code>help</code> для списка команд.</p><h2>Основные команды</h2><ul><li><code>help</code> — справка</li><li><code>neofetch</code> — информация о системе</li><li><code>ls</code> — список папок</li><li><code>echo текст</code> — вывести текст</li><li><code>open приложение</code> — открыть приложение</li><li><code>theme dark/light</code> — сменить тему</li><li><code>wall номер</code> — сменить обои (1–12)</li><li><code>clear</code> — очистить экран</li></ul>' },
  { id: 'settings', ic: '⚙️', title: 'Параметры', desc: 'Настройка обоев, темы, звука и системы.', body: '<h1>Параметры</h1><p>В приложении «Параметры» можно настроить всё: обои, тему, акцентный цвет, яркость, звук и многое другое.</p><h2>Персонализация</h2><ul><li>12 обоев рабочего стола</li><li>Светлая и тёмная тема</li><li>12 акцентных цветов</li><li>Яркость экрана</li></ul><div class="tip">💡 Совет: тёмная тема включается также кнопкой «Ночной свет» в быстрых параметрах.</div>' },
  { id: 'games', ic: '🎮', title: 'Игры', desc: 'Змейка, Сапёр, Тетрис, 2048, Пары, Крестики-нолики.', body: '<h1>Игры</h1><p>В Windows 12 есть 6 игр. Рекорды сохраняются автоматически.</p><h2>Список игр</h2><ul><li>🐍 Змейка — стрелки или WASD</li><li>💣 Сапёр — левый клик открыть, правый — флаг</li><li>🧱 Тетрис — стрелки, пробел — сброс</li><li>🔢 2048 — стрелки или WASD</li><li>🃏 Пары — найдите все пары карт</li><li>❌ Крестики-нолики — против компьютера</li></ul>' },
  { id: 'copilot', ic: '✨', title: 'Copilot', desc: 'ИИ-ассистент Windows 12.', body: '<h1>Copilot</h1><p>Copilot — встроенный ИИ-ассистент. Он открывает приложения, отвечает на вопросы и помогает с системой.</p><h2>Примеры запросов</h2><ul><li>«открой калькулятор»</li><li>«что ты умеешь?»</li><li>«расскажи анекдот»</li><li>«какая погода?»</li><li>«что такое Windows 12?»</li></ul><div class="tip">💡 Совет: Copilot находится в панели задач — кнопка ✨.</div>' },
  { id: 'files', ic: '📁', title: 'Файлы', desc: 'Проводник и виртуальная файловая система.', body: '<h1>Файлы и папки</h1><p>Проводник позволяет перемещаться по виртуальной файловой системе: Документы, Изображения, Музыка, Загрузки, Видео и другие папки.</p><h2>Действия</h2><ul><li>Двойной щелчок — открыть папку или файл</li><li>Кнопки ← → — история навигации</li><li>Кнопка ⬆ — на уровень вверх</li><li>Правый щелчок — контекстное меню</li></ul>' },
  { id: 'power', ic: '⏻', title: 'Питание', desc: 'Сон, перезагрузка, выключение и блокировка.', body: '<h1>Питание</h1><p>Меню питания находится в «Пуске» (кнопка ⏻).</p><h2>Режимы</h2><ul><li>🌙 Спящий режим — блокировка с сохранением состояния</li><li>🔄 Перезагрузка — перезапуск системы</li><li>⏻ Завершение работы — выключение с кнопкой включения</li><li>🔒 Заблокировать — экран блокировки</li></ul>' },
];

/* ---------- База знаний Copilot ---------- */
const COPILOT_KB = [
  { pat: 'привет|здравствуй|добрый|hello|hi', ans: 'Привет! 👋 Рад вас видеть в Windows 12. Чем могу помочь? Могу открыть приложение, рассказать о системе или просто поболтать.' },
  { pat: 'умеешь|можешь|помощь|help', ans: 'Я умею:<br>• Открывать приложения — напишите «открой калькулятор»<br>• Рассказывать о Windows 12<br>• Отвечать на вопросы и шутить<br>• Давать советы по работе с системой<br>• Открывать игры — попробуйте «открой тетрис»' },
  { pat: 'анекдот|смеш|шутк', ans: 'Почему программисты путают Хэллоуин и Рождество? Потому что OCT 31 == DEC 25! 😄' },
  { pat: 'windows 12|о системе|что это|система', ans: 'Windows 12 — это операционная система нового поколения, работающая прямо в браузере. У неё стеклянный интерфейс Fluent, плавающий рабочий стол, встроенный ИИ Copilot и 30+ полноценных приложений. Всё собрано с нуля на HTML/CSS/JavaScript!' },
  { pat: 'спасибо|благодар', ans: 'Всегда пожалуйста! 😊 Если понадобится ещё помощь — просто напишите.' },
  { pat: 'пока|до свидания|bye', ans: 'До свидания! 👋 Не забудьте попробовать Тетрис и Сапёра — там есть рекорды.' },
  { pat: 'погода|температур', ans: 'Сейчас в Ижевске +18°, переменная облачность. Подробный прогноз — в приложении «Погода» ⛅' },
  { pat: 'время|дата|сегодня|час', ans: 'Сейчас {datetime}.' },
  { pat: 'кто ты|что ты|copilot', ans: 'Я — Copilot, ИИ-ассистент Windows 12. Работаю на нейросетях и живу прямо в этой операционной системе.' },
  { pat: 'игра|поиграть|змейк|тетрис|сапёр|2048', ans: 'У нас есть 6 игр: 🐍 Змейка, 💣 Сапёр, 🧱 Тетрис, 🔢 2048, 🃏 Пары, ❌ Крестики-нолики. Напишите «открой тетрис» — и вперёд!' },
  { pat: 'терминал|команд', ans: 'Терминал находится на рабочем столе. Введите help — и увидите все команды: neofetch, ls, echo, open, theme, wall.' },
  { pat: 'обои|фон|тема|тёмн|светл', ans: 'Обои и тему можно сменить в Параметрах → Персонализация. Там 12 обоев, тёмная/светлая тема и 12 акцентных цветов.' },
  { pat: 'пароль|войти|вход', ans: 'Пароль на экране блокировки может быть любым — например 1234. Просто нажмите Enter.' },
  { pat: 'exe|скачать|zip|архив', ans: 'Готовый пакет Windows 12 (ZIP + EXE-лаунчер) находится в корне проекта. EXE запускает систему в браузере по умолчанию.' },
  { pat: 'как дела|как ты', ans: 'У меня всё отлично! Системы работают стабильно, Copilot на связи. А у вас как дела? 😊' },
  { pat: 'люблю|нравится|круто|класс|отличн', ans: 'Спасибо! 😊 Стараюсь делать Windows 12 всё лучше. Попробуйте открыть Редактор кода или Поиграть в 2048!' },
  { pat: 'ошибк|не работает|баг|проблем', ans: 'Если что-то не работает, попробуйте перезагрузить систему через меню питания в «Пуске». А ещё загляните в Справку — там есть ответы на все вопросы.' },
];

/* ---------- Команды терминала ---------- */
const TERM_COMMANDS = ['help','neofetch','ls','echo','date','whoami','clear','open','exit','theme','wall','ver','sysinfo','tasklist','ipconfig','ping','dir','cd','mkdir','rm','copy','move','type','color','title','cls','time','hostname','username','os','about','apps','games','copilot','snake','tetris','minesweeper','calc','notepad','paint','explorer','edge','settings','music','photos','store','clock','weather','help'];


/* ---------- Расширенная файловая система (доп. файлы) ---------- */
/* Сгенерировано: 400+ файлов для демонстрации Проводника */
FS['extra0'] = {
  name: 'Документ_1.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ', content: 'Содержимое файла Документ_1.txt.',
  folder: 'documents',
};
FS['documents'].children.push('extra0');
FS['extra1'] = {
  name: 'Отчёт_2.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra1');
FS['extra2'] = {
  name: 'Заметка_3.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra2');
FS['extra3'] = {
  name: 'Проект_4.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra3');
FS['extra4'] = {
  name: 'Презентация_5.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra4');
FS['extra5'] = {
  name: 'Таблица_6.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra5');
FS['extra6'] = {
  name: 'Фото_7.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extra6');
FS['extra7'] = {
  name: 'Рисунок_8.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra7');
FS['extra8'] = {
  name: 'Трек_9.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra8');
FS['extra9'] = {
  name: 'Видео_10.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra9');
FS['extra10'] = {
  name: 'Архив_11.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra10');
FS['extra11'] = {
  name: 'Программа_12.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra11');
FS['extra12'] = {
  name: 'Инструкция_13.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra12');
FS['extra13'] = {
  name: 'Список_14.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ', content: 'Содержимое файла Список_14.md.',
  folder: 'videos',
};
FS['videos'].children.push('extra13');
FS['extra14'] = {
  name: 'Черновик_15.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ', content: 'Содержимое файла Черновик_15.txt.',
  folder: 'projects',
};
FS['projects'].children.push('extra14');
FS['extra15'] = {
  name: 'Финал_16.jpg',
  icon: '🖼️',
  type: 'file',
  size: '16 КБ',
  folder: 'school',
};
FS['school'].children.push('extra15');
FS['extra16'] = {
  name: 'Копия_17.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra16');
FS['extra17'] = {
  name: 'Резерв_18.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra17');
FS['extra18'] = {
  name: 'Черновик2_19.mp4',
  icon: '🎬',
  type: 'file',
  size: '19 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra18');
FS['extra19'] = {
  name: 'Материал_20.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra19');
FS['extra20'] = {
  name: 'Документ_21.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra20');
FS['extra21'] = {
  name: 'Отчёт_22.xlsx',
  icon: '📗',
  type: 'file',
  size: '22 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra21');
FS['extra22'] = {
  name: 'Заметка_23.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra22');
FS['extra23'] = {
  name: 'Проект_24.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra23');
FS['extra24'] = {
  name: 'Презентация_25.html',
  icon: '🌐',
  type: 'file',
  size: '25 КБ',
  folder: 'school',
};
FS['school'].children.push('extra24');
FS['extra25'] = {
  name: 'Таблица_26.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra25');
FS['extra26'] = {
  name: 'Фото_27.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra26');
FS['extra27'] = {
  name: 'Рисунок_28.md',
  icon: '📝',
  type: 'file',
  size: '28 КБ', content: 'Содержимое файла Рисунок_28.md.',
  folder: 'documents',
};
FS['documents'].children.push('extra27');
FS['extra28'] = {
  name: 'Трек_29.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ', content: 'Содержимое файла Трек_29.txt.',
  folder: 'pictures',
};
FS['pictures'].children.push('extra28');
FS['extra29'] = {
  name: 'Видео_30.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra29');
FS['extra30'] = {
  name: 'Архив_31.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra30');
FS['extra31'] = {
  name: 'Программа_32.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra31');
FS['extra32'] = {
  name: 'Инструкция_33.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra32');
FS['extra33'] = {
  name: 'Список_34.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'school',
};
FS['school'].children.push('extra33');
FS['extra34'] = {
  name: 'Черновик_35.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra34');
FS['extra35'] = {
  name: 'Финал_36.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra35');
FS['extra36'] = {
  name: 'Копия_37.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra36');
FS['extra37'] = {
  name: 'Резерв_38.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra37');
FS['extra38'] = {
  name: 'Черновик2_39.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra38');
FS['extra39'] = {
  name: 'Материал_40.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra39');
FS['extra40'] = {
  name: 'Документ_41.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra40');
FS['extra41'] = {
  name: 'Отчёт_42.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ', content: 'Содержимое файла Отчёт_42.md.',
  folder: 'projects',
};
FS['projects'].children.push('extra41');
FS['extra42'] = {
  name: 'Заметка_43.txt',
  icon: '📝',
  type: 'file',
  size: '43 КБ', content: 'Содержимое файла Заметка_43.txt.',
  folder: 'school',
};
FS['school'].children.push('extra42');
FS['extra43'] = {
  name: 'Проект_44.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra43');
FS['extra44'] = {
  name: 'Презентация_45.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra44');
FS['extra45'] = {
  name: 'Таблица_46.mp3',
  icon: '🎵',
  type: 'file',
  size: '46 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra45');
FS['extra46'] = {
  name: 'Фото_47.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra46');
FS['extra47'] = {
  name: 'Рисунок_48.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra47');
FS['extra48'] = {
  name: 'Трек_49.docx',
  icon: '📘',
  type: 'file',
  size: '49 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra48');
FS['extra49'] = {
  name: 'Видео_50.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra49');
FS['extra50'] = {
  name: 'Архив_51.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra50');
FS['extra51'] = {
  name: 'Программа_52.css',
  icon: '🎨',
  type: 'file',
  size: '52 КБ',
  folder: 'school',
};
FS['school'].children.push('extra51');
FS['extra52'] = {
  name: 'Инструкция_53.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra52');
FS['extra53'] = {
  name: 'Список_54.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra53');
FS['extra54'] = {
  name: 'Черновик_55.zip',
  icon: '🗜️',
  type: 'file',
  size: '55 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra54');
FS['extra55'] = {
  name: 'Финал_56.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ', content: 'Содержимое файла Финал_56.md.',
  folder: 'pictures',
};
FS['pictures'].children.push('extra55');
FS['extra56'] = {
  name: 'Копия_57.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ', content: 'Содержимое файла Копия_57.txt.',
  folder: 'music',
};
FS['music'].children.push('extra56');
FS['extra57'] = {
  name: 'Резерв_58.jpg',
  icon: '🖼️',
  type: 'file',
  size: '58 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra57');
FS['extra58'] = {
  name: 'Черновик2_59.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra58');
FS['extra59'] = {
  name: 'Материал_60.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra59');
FS['extra60'] = {
  name: 'Документ_61.mp4',
  icon: '🎬',
  type: 'file',
  size: '61 КБ',
  folder: 'school',
};
FS['school'].children.push('extra60');
FS['extra61'] = {
  name: 'Отчёт_62.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra61');
FS['extra62'] = {
  name: 'Заметка_63.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra62');
FS['extra63'] = {
  name: 'Проект_64.xlsx',
  icon: '📗',
  type: 'file',
  size: '64 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra63');
FS['extra64'] = {
  name: 'Презентация_65.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra64');
FS['extra65'] = {
  name: 'Таблица_66.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra65');
FS['extra66'] = {
  name: 'Фото_67.html',
  icon: '🌐',
  type: 'file',
  size: '67 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra66');
FS['extra67'] = {
  name: 'Рисунок_68.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra67');
FS['extra68'] = {
  name: 'Трек_69.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra68');
FS['extra69'] = {
  name: 'Видео_70.md',
  icon: '📝',
  type: 'file',
  size: '70 КБ', content: 'Содержимое файла Видео_70.md.',
  folder: 'school',
};
FS['school'].children.push('extra69');
FS['extra70'] = {
  name: 'Архив_71.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ', content: 'Содержимое файла Архив_71.txt.',
  folder: 'work',
};
FS['work'].children.push('extra70');
FS['extra71'] = {
  name: 'Программа_72.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra71');
FS['extra72'] = {
  name: 'Инструкция_73.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra72');
FS['extra73'] = {
  name: 'Список_74.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra73');
FS['extra74'] = {
  name: 'Черновик_75.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra74');
FS['extra75'] = {
  name: 'Финал_76.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra75');
FS['extra76'] = {
  name: 'Копия_77.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra76');
FS['extra77'] = {
  name: 'Резерв_78.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra77');
FS['extra78'] = {
  name: 'Черновик2_79.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'school',
};
FS['school'].children.push('extra78');
FS['extra79'] = {
  name: 'Материал_80.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra79');
FS['extra80'] = {
  name: 'Документ_81.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra80');
FS['extra81'] = {
  name: 'Отчёт_82.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra81');
FS['extra82'] = {
  name: 'Заметка_83.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra82');
FS['extra83'] = {
  name: 'Проект_84.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ', content: 'Содержимое файла Проект_84.md.',
  folder: 'music',
};
FS['music'].children.push('extra83');
FS['extra84'] = {
  name: 'Презентация_85.txt',
  icon: '📝',
  type: 'file',
  size: '85 КБ', content: 'Содержимое файла Презентация_85.txt.',
  folder: 'downloads',
};
FS['downloads'].children.push('extra84');
FS['extra85'] = {
  name: 'Таблица_86.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra85');
FS['extra86'] = {
  name: 'Фото_87.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra86');
FS['extra87'] = {
  name: 'Рисунок_88.mp3',
  icon: '🎵',
  type: 'file',
  size: '88 КБ',
  folder: 'school',
};
FS['school'].children.push('extra87');
FS['extra88'] = {
  name: 'Трек_89.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra88');
FS['extra89'] = {
  name: 'Видео_90.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra89');
FS['extra90'] = {
  name: 'Архив_91.docx',
  icon: '📘',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra90');
FS['extra91'] = {
  name: 'Программа_92.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra91');
FS['extra92'] = {
  name: 'Инструкция_93.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra92');
FS['extra93'] = {
  name: 'Список_94.css',
  icon: '🎨',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra93');
FS['extra94'] = {
  name: 'Черновик_95.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra94');
FS['extra95'] = {
  name: 'Финал_96.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra95');
FS['extra96'] = {
  name: 'Копия_97.zip',
  icon: '🗜️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extra96');
FS['extra97'] = {
  name: 'Резерв_98.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ', content: 'Содержимое файла Резерв_98.md.',
  folder: 'work',
};
FS['work'].children.push('extra97');
FS['extra98'] = {
  name: 'Черновик2_99.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ', content: 'Содержимое файла Черновик2_99.txt.',
  folder: 'archive',
};
FS['archive'].children.push('extra98');
FS['extra99'] = {
  name: 'Материал_100.jpg',
  icon: '🖼️',
  type: 'file',
  size: '10 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra99');
FS['extra100'] = {
  name: 'Документ_101.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra100');
FS['extra101'] = {
  name: 'Отчёт_102.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra101');
FS['extra102'] = {
  name: 'Заметка_103.mp4',
  icon: '🎬',
  type: 'file',
  size: '13 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra102');
FS['extra103'] = {
  name: 'Проект_104.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra103');
FS['extra104'] = {
  name: 'Презентация_105.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra104');
FS['extra105'] = {
  name: 'Таблица_106.xlsx',
  icon: '📗',
  type: 'file',
  size: '16 КБ',
  folder: 'school',
};
FS['school'].children.push('extra105');
FS['extra106'] = {
  name: 'Фото_107.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra106');
FS['extra107'] = {
  name: 'Рисунок_108.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra107');
FS['extra108'] = {
  name: 'Трек_109.html',
  icon: '🌐',
  type: 'file',
  size: '19 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra108');
FS['extra109'] = {
  name: 'Видео_110.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra109');
FS['extra110'] = {
  name: 'Архив_111.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra110');
FS['extra111'] = {
  name: 'Программа_112.md',
  icon: '📝',
  type: 'file',
  size: '22 КБ', content: 'Содержимое файла Программа_112.md.',
  folder: 'downloads',
};
FS['downloads'].children.push('extra111');
FS['extra112'] = {
  name: 'Инструкция_113.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ', content: 'Содержимое файла Инструкция_113.txt.',
  folder: 'videos',
};
FS['videos'].children.push('extra112');
FS['extra113'] = {
  name: 'Список_114.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra113');
FS['extra114'] = {
  name: 'Черновик_115.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'school',
};
FS['school'].children.push('extra114');
FS['extra115'] = {
  name: 'Финал_116.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra115');
FS['extra116'] = {
  name: 'Копия_117.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra116');
FS['extra117'] = {
  name: 'Резерв_118.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra117');
FS['extra118'] = {
  name: 'Черновик2_119.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra118');
FS['extra119'] = {
  name: 'Материал_120.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra119');
FS['extra120'] = {
  name: 'Документ_121.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra120');
FS['extra121'] = {
  name: 'Отчёт_122.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra121');
FS['extra122'] = {
  name: 'Заметка_123.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra122');
FS['extra123'] = {
  name: 'Проект_124.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'school',
};
FS['school'].children.push('extra123');
FS['extra124'] = {
  name: 'Презентация_125.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra124');
FS['extra125'] = {
  name: 'Таблица_126.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ', content: 'Содержимое файла Таблица_126.md.',
  folder: 'archive',
};
FS['archive'].children.push('extra125');
FS['extra126'] = {
  name: 'Фото_127.txt',
  icon: '📝',
  type: 'file',
  size: '37 КБ', content: 'Содержимое файла Фото_127.txt.',
  folder: 'documents',
};
FS['documents'].children.push('extra126');
FS['extra127'] = {
  name: 'Рисунок_128.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra127');
FS['extra128'] = {
  name: 'Трек_129.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra128');
FS['extra129'] = {
  name: 'Видео_130.mp3',
  icon: '🎵',
  type: 'file',
  size: '40 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra129');
FS['extra130'] = {
  name: 'Архив_131.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra130');
FS['extra131'] = {
  name: 'Программа_132.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra131');
FS['extra132'] = {
  name: 'Инструкция_133.docx',
  icon: '📘',
  type: 'file',
  size: '43 КБ',
  folder: 'school',
};
FS['school'].children.push('extra132');
FS['extra133'] = {
  name: 'Список_134.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra133');
FS['extra134'] = {
  name: 'Черновик_135.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra134');
FS['extra135'] = {
  name: 'Финал_136.css',
  icon: '🎨',
  type: 'file',
  size: '46 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra135');
FS['extra136'] = {
  name: 'Копия_137.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra136');
FS['extra137'] = {
  name: 'Резерв_138.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra137');
FS['extra138'] = {
  name: 'Черновик2_139.zip',
  icon: '🗜️',
  type: 'file',
  size: '49 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra138');
FS['extra139'] = {
  name: 'Материал_140.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ', content: 'Содержимое файла Материал_140.md.',
  folder: 'videos',
};
FS['videos'].children.push('extra139');
FS['extra140'] = {
  name: 'Документ_141.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ', content: 'Содержимое файла Документ_141.txt.',
  folder: 'projects',
};
FS['projects'].children.push('extra140');
FS['extra141'] = {
  name: 'Отчёт_142.jpg',
  icon: '🖼️',
  type: 'file',
  size: '52 КБ',
  folder: 'school',
};
FS['school'].children.push('extra141');
FS['extra142'] = {
  name: 'Заметка_143.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra142');
FS['extra143'] = {
  name: 'Проект_144.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra143');
FS['extra144'] = {
  name: 'Презентация_145.mp4',
  icon: '🎬',
  type: 'file',
  size: '55 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra144');
FS['extra145'] = {
  name: 'Таблица_146.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra145');
FS['extra146'] = {
  name: 'Фото_147.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra146');
FS['extra147'] = {
  name: 'Рисунок_148.xlsx',
  icon: '📗',
  type: 'file',
  size: '58 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra147');
FS['extra148'] = {
  name: 'Трек_149.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra148');
FS['extra149'] = {
  name: 'Видео_150.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra149');
FS['extra150'] = {
  name: 'Архив_151.html',
  icon: '🌐',
  type: 'file',
  size: '61 КБ',
  folder: 'school',
};
FS['school'].children.push('extra150');
FS['extra151'] = {
  name: 'Программа_152.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra151');
FS['extra152'] = {
  name: 'Инструкция_153.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra152');
FS['extra153'] = {
  name: 'Список_154.md',
  icon: '📝',
  type: 'file',
  size: '64 КБ', content: 'Содержимое файла Список_154.md.',
  folder: 'documents',
};
FS['documents'].children.push('extra153');
FS['extra154'] = {
  name: 'Черновик_155.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ', content: 'Содержимое файла Черновик_155.txt.',
  folder: 'pictures',
};
FS['pictures'].children.push('extra154');
FS['extra155'] = {
  name: 'Финал_156.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra155');
FS['extra156'] = {
  name: 'Копия_157.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra156');
FS['extra157'] = {
  name: 'Резерв_158.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra157');
FS['extra158'] = {
  name: 'Черновик2_159.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra158');
FS['extra159'] = {
  name: 'Материал_160.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'school',
};
FS['school'].children.push('extra159');
FS['extra160'] = {
  name: 'Документ_161.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra160');
FS['extra161'] = {
  name: 'Отчёт_162.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra161');
FS['extra162'] = {
  name: 'Заметка_163.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra162');
FS['extra163'] = {
  name: 'Проект_164.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra163');
FS['extra164'] = {
  name: 'Презентация_165.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra164');
FS['extra165'] = {
  name: 'Таблица_166.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra165');
FS['extra166'] = {
  name: 'Фото_167.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra166');
FS['extra167'] = {
  name: 'Рисунок_168.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ', content: 'Содержимое файла Рисунок_168.md.',
  folder: 'projects',
};
FS['projects'].children.push('extra167');
FS['extra168'] = {
  name: 'Трек_169.txt',
  icon: '📝',
  type: 'file',
  size: '79 КБ', content: 'Содержимое файла Трек_169.txt.',
  folder: 'school',
};
FS['school'].children.push('extra168');
FS['extra169'] = {
  name: 'Видео_170.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra169');
FS['extra170'] = {
  name: 'Архив_171.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra170');
FS['extra171'] = {
  name: 'Программа_172.mp3',
  icon: '🎵',
  type: 'file',
  size: '82 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra171');
FS['extra172'] = {
  name: 'Инструкция_173.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra172');
FS['extra173'] = {
  name: 'Список_174.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra173');
FS['extra174'] = {
  name: 'Черновик_175.docx',
  icon: '📘',
  type: 'file',
  size: '85 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra174');
FS['extra175'] = {
  name: 'Финал_176.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra175');
FS['extra176'] = {
  name: 'Копия_177.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra176');
FS['extra177'] = {
  name: 'Резерв_178.css',
  icon: '🎨',
  type: 'file',
  size: '88 КБ',
  folder: 'school',
};
FS['school'].children.push('extra177');
FS['extra178'] = {
  name: 'Черновик2_179.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra178');
FS['extra179'] = {
  name: 'Материал_180.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra179');
FS['extra180'] = {
  name: 'Документ_181.zip',
  icon: '🗜️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra180');
FS['extra181'] = {
  name: 'Отчёт_182.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ', content: 'Содержимое файла Отчёт_182.md.',
  folder: 'pictures',
};
FS['pictures'].children.push('extra181');
FS['extra182'] = {
  name: 'Заметка_183.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ', content: 'Содержимое файла Заметка_183.txt.',
  folder: 'music',
};
FS['music'].children.push('extra182');
FS['extra183'] = {
  name: 'Проект_184.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra183');
FS['extra184'] = {
  name: 'Презентация_185.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra184');
FS['extra185'] = {
  name: 'Таблица_186.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra185');
FS['extra186'] = {
  name: 'Фото_187.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extra186');
FS['extra187'] = {
  name: 'Рисунок_188.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra187');
FS['extra188'] = {
  name: 'Трек_189.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra188');
FS['extra189'] = {
  name: 'Видео_190.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra189');
FS['extra190'] = {
  name: 'Архив_191.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra190');
FS['extra191'] = {
  name: 'Программа_192.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra191');
FS['extra192'] = {
  name: 'Инструкция_193.html',
  icon: '🌐',
  type: 'file',
  size: '13 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra192');
FS['extra193'] = {
  name: 'Список_194.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra193');
FS['extra194'] = {
  name: 'Черновик_195.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra194');
FS['extra195'] = {
  name: 'Финал_196.md',
  icon: '📝',
  type: 'file',
  size: '16 КБ', content: 'Содержимое файла Финал_196.md.',
  folder: 'school',
};
FS['school'].children.push('extra195');
FS['extra196'] = {
  name: 'Копия_197.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ', content: 'Содержимое файла Копия_197.txt.',
  folder: 'work',
};
FS['work'].children.push('extra196');
FS['extra197'] = {
  name: 'Резерв_198.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra197');
FS['extra198'] = {
  name: 'Черновик2_199.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra198');
FS['extra199'] = {
  name: 'Материал_200.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra199');
FS['extra200'] = {
  name: 'Документ_201.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra200');
FS['extra201'] = {
  name: 'Отчёт_202.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra201');
FS['extra202'] = {
  name: 'Заметка_203.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra202');
FS['extra203'] = {
  name: 'Проект_204.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra203');
FS['extra204'] = {
  name: 'Презентация_205.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'school',
};
FS['school'].children.push('extra204');
FS['extra205'] = {
  name: 'Таблица_206.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra205');
FS['extra206'] = {
  name: 'Фото_207.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra206');
FS['extra207'] = {
  name: 'Рисунок_208.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra207');
FS['extra208'] = {
  name: 'Трек_209.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra208');
FS['extra209'] = {
  name: 'Видео_210.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ', content: 'Содержимое файла Видео_210.md.',
  folder: 'music',
};
FS['music'].children.push('extra209');
FS['extra210'] = {
  name: 'Архив_211.txt',
  icon: '📝',
  type: 'file',
  size: '31 КБ', content: 'Содержимое файла Архив_211.txt.',
  folder: 'downloads',
};
FS['downloads'].children.push('extra210');
FS['extra211'] = {
  name: 'Программа_212.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra211');
FS['extra212'] = {
  name: 'Инструкция_213.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra212');
FS['extra213'] = {
  name: 'Список_214.mp3',
  icon: '🎵',
  type: 'file',
  size: '34 КБ',
  folder: 'school',
};
FS['school'].children.push('extra213');
FS['extra214'] = {
  name: 'Черновик_215.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra214');
FS['extra215'] = {
  name: 'Финал_216.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra215');
FS['extra216'] = {
  name: 'Копия_217.docx',
  icon: '📘',
  type: 'file',
  size: '37 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra216');
FS['extra217'] = {
  name: 'Резерв_218.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra217');
FS['extra218'] = {
  name: 'Черновик2_219.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra218');
FS['extra219'] = {
  name: 'Материал_220.css',
  icon: '🎨',
  type: 'file',
  size: '40 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra219');
FS['extra220'] = {
  name: 'Документ_221.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra220');
FS['extra221'] = {
  name: 'Отчёт_222.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra221');
FS['extra222'] = {
  name: 'Заметка_223.zip',
  icon: '🗜️',
  type: 'file',
  size: '43 КБ',
  folder: 'school',
};
FS['school'].children.push('extra222');
FS['extra223'] = {
  name: 'Проект_224.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ', content: 'Содержимое файла Проект_224.md.',
  folder: 'work',
};
FS['work'].children.push('extra223');
FS['extra224'] = {
  name: 'Презентация_225.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ', content: 'Содержимое файла Презентация_225.txt.',
  folder: 'archive',
};
FS['archive'].children.push('extra224');
FS['extra225'] = {
  name: 'Таблица_226.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra225');
FS['extra226'] = {
  name: 'Фото_227.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra226');
FS['extra227'] = {
  name: 'Рисунок_228.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra227');
FS['extra228'] = {
  name: 'Трек_229.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra228');
FS['extra229'] = {
  name: 'Видео_230.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra229');
FS['extra230'] = {
  name: 'Архив_231.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra230');
FS['extra231'] = {
  name: 'Программа_232.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'school',
};
FS['school'].children.push('extra231');
FS['extra232'] = {
  name: 'Инструкция_233.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra232');
FS['extra233'] = {
  name: 'Список_234.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra233');
FS['extra234'] = {
  name: 'Черновик_235.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra234');
FS['extra235'] = {
  name: 'Финал_236.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra235');
FS['extra236'] = {
  name: 'Копия_237.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra236');
FS['extra237'] = {
  name: 'Резерв_238.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ', content: 'Содержимое файла Резерв_238.md.',
  folder: 'downloads',
};
FS['downloads'].children.push('extra237');
FS['extra238'] = {
  name: 'Черновик2_239.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ', content: 'Содержимое файла Черновик2_239.txt.',
  folder: 'videos',
};
FS['videos'].children.push('extra238');
FS['extra239'] = {
  name: 'Материал_240.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra239');
FS['extra240'] = {
  name: 'Документ_241.png',
  icon: '🖼️',
  type: 'file',
  size: '61 КБ',
  folder: 'school',
};
FS['school'].children.push('extra240');
FS['extra241'] = {
  name: 'Отчёт_242.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra241');
FS['extra242'] = {
  name: 'Заметка_243.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra242');
FS['extra243'] = {
  name: 'Проект_244.pdf',
  icon: '📕',
  type: 'file',
  size: '64 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra243');
FS['extra244'] = {
  name: 'Презентация_245.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra244');
FS['extra245'] = {
  name: 'Таблица_246.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra245');
FS['extra246'] = {
  name: 'Фото_247.js',
  icon: '💻',
  type: 'file',
  size: '67 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra246');
FS['extra247'] = {
  name: 'Рисунок_248.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra247');
FS['extra248'] = {
  name: 'Трек_249.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra248');
FS['extra249'] = {
  name: 'Видео_250.py',
  icon: '🐍',
  type: 'file',
  size: '70 КБ',
  folder: 'school',
};
FS['school'].children.push('extra249');
FS['extra250'] = {
  name: 'Архив_251.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra250');
FS['extra251'] = {
  name: 'Программа_252.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ', content: 'Содержимое файла Программа_252.md.',
  folder: 'archive',
};
FS['archive'].children.push('extra251');
FS['extra252'] = {
  name: 'Инструкция_253.txt',
  icon: '📝',
  type: 'file',
  size: '73 КБ', content: 'Содержимое файла Инструкция_253.txt.',
  folder: 'documents',
};
FS['documents'].children.push('extra252');
FS['extra253'] = {
  name: 'Список_254.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra253');
FS['extra254'] = {
  name: 'Черновик_255.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra254');
FS['extra255'] = {
  name: 'Финал_256.mp3',
  icon: '🎵',
  type: 'file',
  size: '76 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra255');
FS['extra256'] = {
  name: 'Копия_257.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra256');
FS['extra257'] = {
  name: 'Резерв_258.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra257');
FS['extra258'] = {
  name: 'Черновик2_259.docx',
  icon: '📘',
  type: 'file',
  size: '79 КБ',
  folder: 'school',
};
FS['school'].children.push('extra258');
FS['extra259'] = {
  name: 'Материал_260.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra259');
FS['extra260'] = {
  name: 'Документ_261.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra260');
FS['extra261'] = {
  name: 'Отчёт_262.css',
  icon: '🎨',
  type: 'file',
  size: '82 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra261');
FS['extra262'] = {
  name: 'Заметка_263.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra262');
FS['extra263'] = {
  name: 'Проект_264.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra263');
FS['extra264'] = {
  name: 'Презентация_265.zip',
  icon: '🗜️',
  type: 'file',
  size: '85 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra264');
FS['extra265'] = {
  name: 'Таблица_266.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ', content: 'Содержимое файла Таблица_266.md.',
  folder: 'videos',
};
FS['videos'].children.push('extra265');
FS['extra266'] = {
  name: 'Фото_267.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ', content: 'Содержимое файла Фото_267.txt.',
  folder: 'projects',
};
FS['projects'].children.push('extra266');
FS['extra267'] = {
  name: 'Рисунок_268.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'school',
};
FS['school'].children.push('extra267');
FS['extra268'] = {
  name: 'Трек_269.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra268');
FS['extra269'] = {
  name: 'Видео_270.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra269');
FS['extra270'] = {
  name: 'Архив_271.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra270');
FS['extra271'] = {
  name: 'Программа_272.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra271');
FS['extra272'] = {
  name: 'Инструкция_273.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra272');
FS['extra273'] = {
  name: 'Список_274.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra273');
FS['extra274'] = {
  name: 'Черновик_275.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra274');
FS['extra275'] = {
  name: 'Финал_276.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra275');
FS['extra276'] = {
  name: 'Копия_277.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extra276');
FS['extra277'] = {
  name: 'Резерв_278.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra277');
FS['extra278'] = {
  name: 'Черновик2_279.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra278');
FS['extra279'] = {
  name: 'Материал_280.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ', content: 'Содержимое файла Материал_280.md.',
  folder: 'documents',
};
FS['documents'].children.push('extra279');
FS['extra280'] = {
  name: 'Документ_281.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ', content: 'Содержимое файла Документ_281.txt.',
  folder: 'pictures',
};
FS['pictures'].children.push('extra280');
FS['extra281'] = {
  name: 'Отчёт_282.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra281');
FS['extra282'] = {
  name: 'Заметка_283.png',
  icon: '🖼️',
  type: 'file',
  size: '13 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra282');
FS['extra283'] = {
  name: 'Проект_284.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra283');
FS['extra284'] = {
  name: 'Презентация_285.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra284');
FS['extra285'] = {
  name: 'Таблица_286.pdf',
  icon: '📕',
  type: 'file',
  size: '16 КБ',
  folder: 'school',
};
FS['school'].children.push('extra285');
FS['extra286'] = {
  name: 'Фото_287.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra286');
FS['extra287'] = {
  name: 'Рисунок_288.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra287');
FS['extra288'] = {
  name: 'Трек_289.js',
  icon: '💻',
  type: 'file',
  size: '19 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra288');
FS['extra289'] = {
  name: 'Видео_290.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra289');
FS['extra290'] = {
  name: 'Архив_291.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra290');
FS['extra291'] = {
  name: 'Программа_292.py',
  icon: '🐍',
  type: 'file',
  size: '22 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra291');
FS['extra292'] = {
  name: 'Инструкция_293.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra292');
FS['extra293'] = {
  name: 'Список_294.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ', content: 'Содержимое файла Список_294.md.',
  folder: 'projects',
};
FS['projects'].children.push('extra293');
FS['extra294'] = {
  name: 'Черновик_295.txt',
  icon: '📝',
  type: 'file',
  size: '25 КБ', content: 'Содержимое файла Черновик_295.txt.',
  folder: 'school',
};
FS['school'].children.push('extra294');
FS['extra295'] = {
  name: 'Финал_296.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra295');
FS['extra296'] = {
  name: 'Копия_297.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra296');
FS['extra297'] = {
  name: 'Резерв_298.mp3',
  icon: '🎵',
  type: 'file',
  size: '28 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra297');
FS['extra298'] = {
  name: 'Черновик2_299.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra298');
FS['extra299'] = {
  name: 'Материал_300.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra299');
FS['extra300'] = {
  name: 'Документ_301.docx',
  icon: '📘',
  type: 'file',
  size: '31 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra300');
FS['extra301'] = {
  name: 'Отчёт_302.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra301');
FS['extra302'] = {
  name: 'Заметка_303.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra302');
FS['extra303'] = {
  name: 'Проект_304.css',
  icon: '🎨',
  type: 'file',
  size: '34 КБ',
  folder: 'school',
};
FS['school'].children.push('extra303');
FS['extra304'] = {
  name: 'Презентация_305.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra304');
FS['extra305'] = {
  name: 'Таблица_306.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra305');
FS['extra306'] = {
  name: 'Фото_307.zip',
  icon: '🗜️',
  type: 'file',
  size: '37 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra306');
FS['extra307'] = {
  name: 'Рисунок_308.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ', content: 'Содержимое файла Рисунок_308.md.',
  folder: 'pictures',
};
FS['pictures'].children.push('extra307');
FS['extra308'] = {
  name: 'Трек_309.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ', content: 'Содержимое файла Трек_309.txt.',
  folder: 'music',
};
FS['music'].children.push('extra308');
FS['extra309'] = {
  name: 'Видео_310.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra309');
FS['extra310'] = {
  name: 'Архив_311.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra310');
FS['extra311'] = {
  name: 'Программа_312.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra311');
FS['extra312'] = {
  name: 'Инструкция_313.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'school',
};
FS['school'].children.push('extra312');
FS['extra313'] = {
  name: 'Список_314.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra313');
FS['extra314'] = {
  name: 'Черновик_315.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra314');
FS['extra315'] = {
  name: 'Финал_316.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra315');
FS['extra316'] = {
  name: 'Копия_317.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra316');
FS['extra317'] = {
  name: 'Резерв_318.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra317');
FS['extra318'] = {
  name: 'Черновик2_319.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra318');
FS['extra319'] = {
  name: 'Материал_320.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra319');
FS['extra320'] = {
  name: 'Документ_321.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra320');
FS['extra321'] = {
  name: 'Отчёт_322.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ', content: 'Содержимое файла Отчёт_322.md.',
  folder: 'school',
};
FS['school'].children.push('extra321');
FS['extra322'] = {
  name: 'Заметка_323.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ', content: 'Содержимое файла Заметка_323.txt.',
  folder: 'work',
};
FS['work'].children.push('extra322');
FS['extra323'] = {
  name: 'Проект_324.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra323');
FS['extra324'] = {
  name: 'Презентация_325.png',
  icon: '🖼️',
  type: 'file',
  size: '55 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra324');
FS['extra325'] = {
  name: 'Таблица_326.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra325');
FS['extra326'] = {
  name: 'Фото_327.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra326');
FS['extra327'] = {
  name: 'Рисунок_328.pdf',
  icon: '📕',
  type: 'file',
  size: '58 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra327');
FS['extra328'] = {
  name: 'Трек_329.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra328');
FS['extra329'] = {
  name: 'Видео_330.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra329');
FS['extra330'] = {
  name: 'Архив_331.js',
  icon: '💻',
  type: 'file',
  size: '61 КБ',
  folder: 'school',
};
FS['school'].children.push('extra330');
FS['extra331'] = {
  name: 'Программа_332.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra331');
FS['extra332'] = {
  name: 'Инструкция_333.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra332');
FS['extra333'] = {
  name: 'Список_334.py',
  icon: '🐍',
  type: 'file',
  size: '64 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra333');
FS['extra334'] = {
  name: 'Черновик_335.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra334');
FS['extra335'] = {
  name: 'Финал_336.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ', content: 'Содержимое файла Финал_336.md.',
  folder: 'music',
};
FS['music'].children.push('extra335');
FS['extra336'] = {
  name: 'Копия_337.txt',
  icon: '📝',
  type: 'file',
  size: '67 КБ', content: 'Содержимое файла Копия_337.txt.',
  folder: 'downloads',
};
FS['downloads'].children.push('extra336');
FS['extra337'] = {
  name: 'Резерв_338.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra337');
FS['extra338'] = {
  name: 'Черновик2_339.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra338');
FS['extra339'] = {
  name: 'Материал_340.mp3',
  icon: '🎵',
  type: 'file',
  size: '70 КБ',
  folder: 'school',
};
FS['school'].children.push('extra339');
FS['extra340'] = {
  name: 'Документ_341.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra340');
FS['extra341'] = {
  name: 'Отчёт_342.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra341');
FS['extra342'] = {
  name: 'Заметка_343.docx',
  icon: '📘',
  type: 'file',
  size: '73 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra342');
FS['extra343'] = {
  name: 'Проект_344.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra343');
FS['extra344'] = {
  name: 'Презентация_345.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra344');
FS['extra345'] = {
  name: 'Таблица_346.css',
  icon: '🎨',
  type: 'file',
  size: '76 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra345');
FS['extra346'] = {
  name: 'Фото_347.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra346');
FS['extra347'] = {
  name: 'Рисунок_348.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra347');
FS['extra348'] = {
  name: 'Трек_349.zip',
  icon: '🗜️',
  type: 'file',
  size: '79 КБ',
  folder: 'school',
};
FS['school'].children.push('extra348');
FS['extra349'] = {
  name: 'Видео_350.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ', content: 'Содержимое файла Видео_350.md.',
  folder: 'work',
};
FS['work'].children.push('extra349');
FS['extra350'] = {
  name: 'Архив_351.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ', content: 'Содержимое файла Архив_351.txt.',
  folder: 'archive',
};
FS['archive'].children.push('extra350');
FS['extra351'] = {
  name: 'Программа_352.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra351');
FS['extra352'] = {
  name: 'Инструкция_353.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra352');
FS['extra353'] = {
  name: 'Список_354.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra353');
FS['extra354'] = {
  name: 'Черновик_355.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra354');
FS['extra355'] = {
  name: 'Финал_356.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra355');
FS['extra356'] = {
  name: 'Копия_357.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra356');
FS['extra357'] = {
  name: 'Резерв_358.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'school',
};
FS['school'].children.push('extra357');
FS['extra358'] = {
  name: 'Черновик2_359.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra358');
FS['extra359'] = {
  name: 'Материал_360.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra359');
FS['extra360'] = {
  name: 'Документ_361.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra360');
FS['extra361'] = {
  name: 'Отчёт_362.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra361');
FS['extra362'] = {
  name: 'Заметка_363.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra362');
FS['extra363'] = {
  name: 'Проект_364.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ', content: 'Содержимое файла Проект_364.md.',
  folder: 'downloads',
};
FS['downloads'].children.push('extra363');
FS['extra364'] = {
  name: 'Презентация_365.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ', content: 'Содержимое файла Презентация_365.txt.',
  folder: 'videos',
};
FS['videos'].children.push('extra364');
FS['extra365'] = {
  name: 'Таблица_366.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra365');
FS['extra366'] = {
  name: 'Фото_367.png',
  icon: '🖼️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extra366');
FS['extra367'] = {
  name: 'Рисунок_368.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra367');
FS['extra368'] = {
  name: 'Трек_369.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra368');
FS['extra369'] = {
  name: 'Видео_370.pdf',
  icon: '📕',
  type: 'file',
  size: '10 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra369');
FS['extra370'] = {
  name: 'Архив_371.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra370');
FS['extra371'] = {
  name: 'Программа_372.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra371');
FS['extra372'] = {
  name: 'Инструкция_373.js',
  icon: '💻',
  type: 'file',
  size: '13 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra372');
FS['extra373'] = {
  name: 'Список_374.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra373');
FS['extra374'] = {
  name: 'Черновик_375.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra374');
FS['extra375'] = {
  name: 'Финал_376.py',
  icon: '🐍',
  type: 'file',
  size: '16 КБ',
  folder: 'school',
};
FS['school'].children.push('extra375');
FS['extra376'] = {
  name: 'Копия_377.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra376');
FS['extra377'] = {
  name: 'Резерв_378.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ', content: 'Содержимое файла Резерв_378.md.',
  folder: 'archive',
};
FS['archive'].children.push('extra377');
FS['extra378'] = {
  name: 'Черновик2_379.txt',
  icon: '📝',
  type: 'file',
  size: '19 КБ', content: 'Содержимое файла Черновик2_379.txt.',
  folder: 'documents',
};
FS['documents'].children.push('extra378');
FS['extra379'] = {
  name: 'Материал_380.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra379');
FS['extra380'] = {
  name: 'Документ_381.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra380');
FS['extra381'] = {
  name: 'Отчёт_382.mp3',
  icon: '🎵',
  type: 'file',
  size: '22 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra381');
FS['extra382'] = {
  name: 'Заметка_383.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extra382');
FS['extra383'] = {
  name: 'Проект_384.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extra383');
FS['extra384'] = {
  name: 'Презентация_385.docx',
  icon: '📘',
  type: 'file',
  size: '25 КБ',
  folder: 'school',
};
FS['school'].children.push('extra384');
FS['extra385'] = {
  name: 'Таблица_386.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra385');
FS['extra386'] = {
  name: 'Фото_387.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra386');
FS['extra387'] = {
  name: 'Рисунок_388.css',
  icon: '🎨',
  type: 'file',
  size: '28 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra387');
FS['extra388'] = {
  name: 'Трек_389.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra388');
FS['extra389'] = {
  name: 'Видео_390.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra389');
FS['extra390'] = {
  name: 'Архив_391.zip',
  icon: '🗜️',
  type: 'file',
  size: '31 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra390');
FS['extra391'] = {
  name: 'Программа_392.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ', content: 'Содержимое файла Программа_392.md.',
  folder: 'videos',
};
FS['videos'].children.push('extra391');
FS['extra392'] = {
  name: 'Инструкция_393.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ', content: 'Содержимое файла Инструкция_393.txt.',
  folder: 'projects',
};
FS['projects'].children.push('extra392');
FS['extra393'] = {
  name: 'Список_394.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'school',
};
FS['school'].children.push('extra393');
FS['extra394'] = {
  name: 'Черновик_395.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extra394');
FS['extra395'] = {
  name: 'Финал_396.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extra395');
FS['extra396'] = {
  name: 'Копия_397.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extra396');
FS['extra397'] = {
  name: 'Резерв_398.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extra397');
FS['extra398'] = {
  name: 'Черновик2_399.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extra398');
FS['extra399'] = {
  name: 'Материал_400.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extra399');

/* ---------- Расширенный каталог Магазина ---------- */
const STORE_EXTRA = [
  {
    ic: '🎮',
    n: 'Гонки',
    desc: 'Скорость и адреналин',
  },
  {
    ic: '🧩',
    n: 'Головоломки',
    desc: 'Тренировка мозга',
  },
  {
    ic: '⚔️',
    n: 'Экшен',
    desc: 'Боевые игры',
  },
  {
    ic: '🏎️',
    n: 'Симуляторы',
    desc: 'Реалистичные симуляторы',
  },
  {
    ic: '🎲',
    n: 'Настолки',
    desc: 'Классические игры',
  },
  {
    ic: '📖',
    n: 'Читалки',
    desc: 'Чтение книг',
  },
  {
    ic: '🎧',
    n: 'Подкасты',
    desc: 'Аудиопрограммы',
  },
  {
    ic: '📺',
    n: 'ТВ',
    desc: 'Телеканалы',
  },
  {
    ic: '📰',
    n: 'Новости',
    desc: 'Ленты новостей',
  },
  {
    ic: '💱',
    n: 'Финансы',
    desc: 'Курсы валют',
  },
  {
    ic: '🛒',
    n: 'Покупки',
    desc: 'Маркетплейсы',
  },
  {
    ic: '🍔',
    n: 'Еда',
    desc: 'Доставка еды',
  },
  {
    ic: '🚕',
    n: 'Транспорт',
    desc: 'Такси и каршеринг',
  },
  {
    ic: '🏨',
    n: 'Отели',
    desc: 'Бронирование',
  },
  {
    ic: '🎟️',
    n: 'Билеты',
    desc: 'Кино и концерты',
  },
  {
    ic: '💬',
    n: 'Мессенджеры',
    desc: 'Общение',
  },
  {
    ic: '📧',
    n: 'Почта',
    desc: 'Почтовые клиенты',
  },
  {
    ic: '🗓️',
    n: 'Календари',
    desc: 'Планировщики',
  },
  {
    ic: '⏰',
    n: 'Будильники',
    desc: 'Время и даты',
  },
  {
    ic: '🧮',
    n: 'Калькуляторы',
    desc: 'Расчёты',
  },
];
STORE_CATALOG.push(...STORE_EXTRA);

/* ---------- Расширенная библиотека музыки ---------- */
const TRACKS_EXTRA = [
  {
    n: 'Neon Sky',
    a: 'Night Drive',
    d: '3:15',
    e: '🌌',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Digital Rain',
    a: 'Cyber Band',
    d: '4:10',
    e: '🌧️',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Starlight',
    a: 'Cosmos',
    d: '3:48',
    e: '⭐',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Midnight City',
    a: 'Urban Beats',
    d: '3:33',
    e: '🌃',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Ocean Waves',
    a: 'Relax FM',
    d: '4:02',
    e: '🌊',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Forest Echo',
    a: 'Nature Sounds',
    d: '3:27',
    e: '🌲',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Solar Flare',
    a: 'Sun Band',
    d: '3:59',
    e: '☀️',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Moonlight',
    a: 'Luna',
    d: '4:15',
    e: '🌙',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Thunder',
    a: 'Storm',
    d: '3:44',
    e: '⛈️',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
  {
    n: 'Breeze',
    a: 'Air',
    d: '3:20',
    e: '🍃',
    g: 'linear-gradient(135deg,#0067c0,#8764b8)',
  },
];
TRACKS.push(...TRACKS_EXTRA);

/* ---------- Расширенная база знаний Copilot ---------- */
const COPILOT_EXTRA = [
  {
    pat: 'блокнот|notepad',
    ans: 'Блокнот открывается двойным щелчком по иконке на рабочем столе или через Пуск. Там можно печатать и сохранять текст в Документы.',
  },
  {
    pat: 'калькулятор|calc',
    ans: 'Калькулятор — научный: есть sin, cos, √, π, факториал и история вычислений. Откройте его через Пуск.',
  },
  {
    pat: 'paint|рисовать|рисунок',
    ans: 'Paint умеет: кисть, ластик, линии, прямоугольники, круги, заливка и отмена. Цвета и толщина — в панели инструментов.',
  },
  {
    pat: 'терминал|командная',
    ans: 'Терминал: введите help для списка команд. Попробуйте neofetch — покажет информацию о системе.',
  },
  {
    pat: 'проводник|файл|папк',
    ans: 'Проводник показывает виртуальную файловую систему: Документы, Изображения, Музыка, Загрузки, Видео, Проекты и другие.',
  },
  {
    pat: 'edge|браузер|интернет',
    ans: 'Edge — браузер Windows 12. В адресной строке можно ввести: win12, news, wiki, video, help, games.',
  },
  {
    pat: 'параметр|настройк|обои',
    ans: 'Параметры → Персонализация: 12 обоев, тёмная/светлая тема, 12 акцентных цветов, яркость и масштаб текста.',
  },
  {
    pat: 'музык|песн|трек',
    ans: 'Музыка: плейлист из 16 треков с эквалайзером и перемоткой. Нажмите ▶ для воспроизведения.',
  },
  {
    pat: 'фото|картинк|изображен',
    ans: 'Фотографии: галерея из 22 фото. Клик открывает просмотр, кнопка ▶ запускает слайд-шоу.',
  },
  {
    pat: 'погод|дождь|солнц',
    ans: 'Погода в Ижевске: сейчас +18°, переменная облачность. Почасовой и недельный прогноз — в приложении Погода.',
  },
  {
    pat: 'час|будильник|таймер',
    ans: 'Часы: точное время, секундомер, таймер и мировые часы (Москва, Лондон, Нью-Йорк, Токио, Дубай).',
  },
  {
    pat: 'магазин|приложен|установить',
    ans: 'Магазин содержит 32 категории приложений. Кнопка «Получить» устанавливает приложение.',
  },
  {
    pat: 'почт|письм|mail',
    ans: 'Почта: 5 писем от Microsoft, Copilot и других. Клик открывает письмо полностью.',
  },
  {
    pat: 'видео|фильм|смотреть',
    ans: 'Видео: 6 роликов с плеером и перемоткой. Выберите миниатюру внизу.',
  },
  {
    pat: 'карт|маршрут|дорога',
    ans: 'Карты: схема города с парком, рекой и дорогами. Клик по месту ставит метку.',
  },
  {
    pat: 'pdf|документ|руководств',
    ans: 'PDF: руководство пользователя на 4 страницы. Есть навигация и масштаб.',
  },
  {
    pat: 'реестр|regedit',
    ans: 'Редактор реестра показывает HKEY_LOCAL_MACHINE и HKEY_CURRENT_USER с параметрами системы.',
  },
  {
    pat: 'устройств|драйвер|железо',
    ans: 'Диспетчер устройств: 10 устройств — дисплей, клавиатура, мышь, звук, сеть, батарея и другие.',
  },
  {
    pat: 'очистк|диск|мусор',
    ans: 'Очистка диска находит временные файлы, корзину и кэш. Нажмите «Очистить» — освободится 5.2 ГБ.',
  },
  {
    pat: 'справк|помощь|help',
    ans: 'Справка содержит 8 статей: начало работы, окна, терминал, параметры, игры, Copilot, файлы, питание.',
  },
  {
    pat: 'змейк|snake',
    ans: 'Змейка: стрелки или WASD. Ешьте красные точки, не врезайтесь в стены. Рекорд сохраняется.',
  },
  {
    pat: 'сапёр|minesweeper|мин',
    ans: 'Сапёр: левый клик — открыть, правый — флаг. Три уровня сложности: 9×9, 12×12, 16×16.',
  },
  {
    pat: 'тетрис|tetris',
    ans: 'Тетрис: стрелки — движение, ↑ — поворот, пробел — поворот. Кнопки на экране тоже работают.',
  },
  {
    pat: '2048',
    ans: '2048: стрелки или WASD. Соединяйте одинаковые числа, цель — собрать 2048.',
  },
  {
    pat: 'пары|memory|карты',
    ans: 'Пары: переворачивайте карты и находите одинаковые эмодзи. 8 пар, счётчик ходов.',
  },
  {
    pat: 'крестик|нолик|tictactoe',
    ans: 'Крестики-нолики против компьютера. Вы — ❌, компьютер — ⭕.',
  },
  {
    pat: 'редактор|код|программ',
    ans: 'Редактор кода: вкладки, номера строк, запуск JavaScript и сохранение файлов.',
  },
  {
    pat: 'диспетчер|процесс|цпу',
    ans: 'Диспетчер задач: список процессов, график загрузки ЦПУ и завершение приложений.',
  },
  {
    pat: 'корзин|удалить',
    ans: 'Корзина хранит удалённые файлы. Кнопка «Очистить корзину» удаляет всё навсегда.',
  },
  {
    pat: 'этот компьютер|диск',
    ans: 'Этот компьютер показывает диски C: и D: с полосами заполнения и папками.',
  },
  {
    pat: 'о системе|характеристик',
    ans: 'О системе: Windows 12 Pro, сборка 26000.1, WebCPU x64, 16 ГБ RAM, 256 ГБ SSD.',
  },
  {
    pat: 'пуск|start|меню',
    ans: 'Меню «Пуск» содержит закреплённые приложения, рекомендуемые файлы и меню питания.',
  },
  {
    pat: 'поиск|search|найти',
    ans: 'Поиск (Win+S) ищет по приложениям и файлам. Введите запрос — и выберите результат.',
  },
  {
    pat: 'виджет|widget',
    ans: 'Виджеты слева: погода, новости, календарь, задачи и музыка.',
  },
  {
    pat: 'уведомлен|notif',
    ans: 'Уведомления находятся в панели календаря (клик по часам). Там же — календарь месяца.',
  },
  {
    pat: 'быстрые|quick|wi-fi|wifi',
    ans: 'Быстрые параметры (клик по трею): Wi-Fi, Bluetooth, ночной свет, яркость и громкость.',
  },
  {
    pat: 'блокировк|lock|пароль',
    ans: 'Экран блокировки: клик в любом месте, затем любой пароль и Enter.',
  },
  {
    pat: 'перезагрузк|restart|выключ',
    ans: 'Меню питания в «Пуске»: сон, перезагрузка, выключение и блокировка.',
  },
  {
    pat: 'win+r|выполнить|run',
    ans: 'Диалог «Выполнить» (Win+R): введите имя приложения, например notepad, calc, snake.',
  },
  {
    pat: 'win+d|рабочий стол',
    ans: 'Win+D — показать рабочий стол (свернуть все окна). Win+E — открыть Проводник.',
  },
];
COPILOT_KB.push(...COPILOT_EXTRA);


/* ---------- Расширенная файловая система, часть 2 (1000 файлов) ---------- */
FS['extraB0'] = {
  name: 'Документ_401.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB0');
FS['extraB1'] = {
  name: 'Отчёт_402.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB1');
FS['extraB2'] = {
  name: 'Заметка_403.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB2');
FS['extraB3'] = {
  name: 'Проект_404.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB3');
FS['extraB4'] = {
  name: 'Презентация_405.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB4');
FS['extraB5'] = {
  name: 'Таблица_406.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB5');
FS['extraB6'] = {
  name: 'Фото_407.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB6');
FS['extraB7'] = {
  name: 'Рисунок_408.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB7');
FS['extraB8'] = {
  name: 'Трек_409.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB8');
FS['extraB9'] = {
  name: 'Видео_410.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB9');
FS['extraB10'] = {
  name: 'Архив_411.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB10');
FS['extraB11'] = {
  name: 'Программа_412.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB11');
FS['extraB12'] = {
  name: 'Инструкция_413.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB12');
FS['extraB13'] = {
  name: 'Список_414.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB13');
FS['extraB14'] = {
  name: 'Черновик_415.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB14');
FS['extraB15'] = {
  name: 'Финал_416.pptx',
  icon: '📊',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB15');
FS['extraB16'] = {
  name: 'Копия_417.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB16');
FS['extraB17'] = {
  name: 'Резерв_418.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB17');
FS['extraB18'] = {
  name: 'Материал_419.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB18');
FS['extraB19'] = {
  name: 'Запись_420.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB19');
FS['extraB20'] = {
  name: 'Документ_421.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB20');
FS['extraB21'] = {
  name: 'Отчёт_422.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB21');
FS['extraB22'] = {
  name: 'Заметка_423.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB22');
FS['extraB23'] = {
  name: 'Проект_424.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB23');
FS['extraB24'] = {
  name: 'Презентация_425.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB24');
FS['extraB25'] = {
  name: 'Таблица_426.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB25');
FS['extraB26'] = {
  name: 'Фото_427.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB26');
FS['extraB27'] = {
  name: 'Рисунок_428.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB27');
FS['extraB28'] = {
  name: 'Трек_429.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB28');
FS['extraB29'] = {
  name: 'Видео_430.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB29');
FS['extraB30'] = {
  name: 'Архив_431.exe',
  icon: '💿',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB30');
FS['extraB31'] = {
  name: 'Программа_432.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB31');
FS['extraB32'] = {
  name: 'Инструкция_433.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB32');
FS['extraB33'] = {
  name: 'Список_434.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB33');
FS['extraB34'] = {
  name: 'Черновик_435.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB34');
FS['extraB35'] = {
  name: 'Финал_436.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB35');
FS['extraB36'] = {
  name: 'Копия_437.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB36');
FS['extraB37'] = {
  name: 'Резерв_438.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB37');
FS['extraB38'] = {
  name: 'Материал_439.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB38');
FS['extraB39'] = {
  name: 'Запись_440.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB39');
FS['extraB40'] = {
  name: 'Документ_441.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB40');
FS['extraB41'] = {
  name: 'Отчёт_442.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB41');
FS['extraB42'] = {
  name: 'Заметка_443.html',
  icon: '🌐',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB42');
FS['extraB43'] = {
  name: 'Проект_444.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB43');
FS['extraB44'] = {
  name: 'Презентация_445.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB44');
FS['extraB45'] = {
  name: 'Таблица_446.md',
  icon: '📝',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB45');
FS['extraB46'] = {
  name: 'Фото_447.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB46');
FS['extraB47'] = {
  name: 'Рисунок_448.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB47');
FS['extraB48'] = {
  name: 'Трек_449.txt',
  icon: '📝',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB48');
FS['extraB49'] = {
  name: 'Видео_450.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB49');
FS['extraB50'] = {
  name: 'Архив_451.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB50');
FS['extraB51'] = {
  name: 'Программа_452.mp3',
  icon: '🎵',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB51');
FS['extraB52'] = {
  name: 'Инструкция_453.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB52');
FS['extraB53'] = {
  name: 'Список_454.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB53');
FS['extraB54'] = {
  name: 'Черновик_455.docx',
  icon: '📘',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB54');
FS['extraB55'] = {
  name: 'Финал_456.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB55');
FS['extraB56'] = {
  name: 'Копия_457.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB56');
FS['extraB57'] = {
  name: 'Резерв_458.css',
  icon: '🎨',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB57');
FS['extraB58'] = {
  name: 'Материал_459.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB58');
FS['extraB59'] = {
  name: 'Запись_460.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB59');
FS['extraB60'] = {
  name: 'Документ_461.zip',
  icon: '🗜️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB60');
FS['extraB61'] = {
  name: 'Отчёт_462.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB61');
FS['extraB62'] = {
  name: 'Заметка_463.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB62');
FS['extraB63'] = {
  name: 'Проект_464.pptx',
  icon: '📊',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB63');
FS['extraB64'] = {
  name: 'Презентация_465.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB64');
FS['extraB65'] = {
  name: 'Таблица_466.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB65');
FS['extraB66'] = {
  name: 'Фото_467.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB66');
FS['extraB67'] = {
  name: 'Рисунок_468.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB67');
FS['extraB68'] = {
  name: 'Трек_469.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB68');
FS['extraB69'] = {
  name: 'Видео_470.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB69');
FS['extraB70'] = {
  name: 'Архив_471.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB70');
FS['extraB71'] = {
  name: 'Программа_472.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB71');
FS['extraB72'] = {
  name: 'Инструкция_473.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB72');
FS['extraB73'] = {
  name: 'Список_474.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB73');
FS['extraB74'] = {
  name: 'Черновик_475.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB74');
FS['extraB75'] = {
  name: 'Финал_476.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB75');
FS['extraB76'] = {
  name: 'Копия_477.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB76');
FS['extraB77'] = {
  name: 'Резерв_478.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB77');
FS['extraB78'] = {
  name: 'Материал_479.exe',
  icon: '💿',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB78');
FS['extraB79'] = {
  name: 'Запись_480.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB79');
FS['extraB80'] = {
  name: 'Документ_481.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB80');
FS['extraB81'] = {
  name: 'Отчёт_482.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB81');
FS['extraB82'] = {
  name: 'Заметка_483.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB82');
FS['extraB83'] = {
  name: 'Проект_484.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB83');
FS['extraB84'] = {
  name: 'Презентация_485.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB84');
FS['extraB85'] = {
  name: 'Таблица_486.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB85');
FS['extraB86'] = {
  name: 'Фото_487.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB86');
FS['extraB87'] = {
  name: 'Рисунок_488.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB87');
FS['extraB88'] = {
  name: 'Трек_489.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB88');
FS['extraB89'] = {
  name: 'Видео_490.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB89');
FS['extraB90'] = {
  name: 'Архив_491.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB90');
FS['extraB91'] = {
  name: 'Программа_492.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB91');
FS['extraB92'] = {
  name: 'Инструкция_493.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB92');
FS['extraB93'] = {
  name: 'Список_494.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB93');
FS['extraB94'] = {
  name: 'Черновик_495.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB94');
FS['extraB95'] = {
  name: 'Финал_496.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB95');
FS['extraB96'] = {
  name: 'Копия_497.txt',
  icon: '📝',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB96');
FS['extraB97'] = {
  name: 'Резерв_498.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB97');
FS['extraB98'] = {
  name: 'Материал_499.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB98');
FS['extraB99'] = {
  name: 'Запись_500.mp3',
  icon: '🎵',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB99');
FS['extraB100'] = {
  name: 'Документ_501.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB100');
FS['extraB101'] = {
  name: 'Отчёт_502.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB101');
FS['extraB102'] = {
  name: 'Заметка_503.docx',
  icon: '📘',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB102');
FS['extraB103'] = {
  name: 'Проект_504.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB103');
FS['extraB104'] = {
  name: 'Презентация_505.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB104');
FS['extraB105'] = {
  name: 'Таблица_506.css',
  icon: '🎨',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB105');
FS['extraB106'] = {
  name: 'Фото_507.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB106');
FS['extraB107'] = {
  name: 'Рисунок_508.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB107');
FS['extraB108'] = {
  name: 'Трек_509.zip',
  icon: '🗜️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB108');
FS['extraB109'] = {
  name: 'Видео_510.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB109');
FS['extraB110'] = {
  name: 'Архив_511.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB110');
FS['extraB111'] = {
  name: 'Программа_512.pptx',
  icon: '📊',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB111');
FS['extraB112'] = {
  name: 'Инструкция_513.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB112');
FS['extraB113'] = {
  name: 'Список_514.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB113');
FS['extraB114'] = {
  name: 'Черновик_515.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB114');
FS['extraB115'] = {
  name: 'Финал_516.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB115');
FS['extraB116'] = {
  name: 'Копия_517.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB116');
FS['extraB117'] = {
  name: 'Резерв_518.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB117');
FS['extraB118'] = {
  name: 'Материал_519.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB118');
FS['extraB119'] = {
  name: 'Запись_520.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB119');
FS['extraB120'] = {
  name: 'Документ_521.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB120');
FS['extraB121'] = {
  name: 'Отчёт_522.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB121');
FS['extraB122'] = {
  name: 'Заметка_523.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB122');
FS['extraB123'] = {
  name: 'Проект_524.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB123');
FS['extraB124'] = {
  name: 'Презентация_525.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB124');
FS['extraB125'] = {
  name: 'Таблица_526.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB125');
FS['extraB126'] = {
  name: 'Фото_527.exe',
  icon: '💿',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB126');
FS['extraB127'] = {
  name: 'Рисунок_528.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB127');
FS['extraB128'] = {
  name: 'Трек_529.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB128');
FS['extraB129'] = {
  name: 'Видео_530.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB129');
FS['extraB130'] = {
  name: 'Архив_531.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB130');
FS['extraB131'] = {
  name: 'Программа_532.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB131');
FS['extraB132'] = {
  name: 'Инструкция_533.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB132');
FS['extraB133'] = {
  name: 'Список_534.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB133');
FS['extraB134'] = {
  name: 'Черновик_535.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB134');
FS['extraB135'] = {
  name: 'Финал_536.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB135');
FS['extraB136'] = {
  name: 'Копия_537.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB136');
FS['extraB137'] = {
  name: 'Резерв_538.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB137');
FS['extraB138'] = {
  name: 'Материал_539.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB138');
FS['extraB139'] = {
  name: 'Запись_540.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB139');
FS['extraB140'] = {
  name: 'Документ_541.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB140');
FS['extraB141'] = {
  name: 'Отчёт_542.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB141');
FS['extraB142'] = {
  name: 'Заметка_543.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB142');
FS['extraB143'] = {
  name: 'Проект_544.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB143');
FS['extraB144'] = {
  name: 'Презентация_545.txt',
  icon: '📝',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB144');
FS['extraB145'] = {
  name: 'Таблица_546.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB145');
FS['extraB146'] = {
  name: 'Фото_547.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB146');
FS['extraB147'] = {
  name: 'Рисунок_548.mp3',
  icon: '🎵',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB147');
FS['extraB148'] = {
  name: 'Трек_549.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB148');
FS['extraB149'] = {
  name: 'Видео_550.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB149');
FS['extraB150'] = {
  name: 'Архив_551.docx',
  icon: '📘',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB150');
FS['extraB151'] = {
  name: 'Программа_552.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB151');
FS['extraB152'] = {
  name: 'Инструкция_553.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB152');
FS['extraB153'] = {
  name: 'Список_554.css',
  icon: '🎨',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB153');
FS['extraB154'] = {
  name: 'Черновик_555.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB154');
FS['extraB155'] = {
  name: 'Финал_556.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB155');
FS['extraB156'] = {
  name: 'Копия_557.zip',
  icon: '🗜️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB156');
FS['extraB157'] = {
  name: 'Резерв_558.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB157');
FS['extraB158'] = {
  name: 'Материал_559.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB158');
FS['extraB159'] = {
  name: 'Запись_560.pptx',
  icon: '📊',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB159');
FS['extraB160'] = {
  name: 'Документ_561.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB160');
FS['extraB161'] = {
  name: 'Отчёт_562.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB161');
FS['extraB162'] = {
  name: 'Заметка_563.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB162');
FS['extraB163'] = {
  name: 'Проект_564.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB163');
FS['extraB164'] = {
  name: 'Презентация_565.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB164');
FS['extraB165'] = {
  name: 'Таблица_566.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB165');
FS['extraB166'] = {
  name: 'Фото_567.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB166');
FS['extraB167'] = {
  name: 'Рисунок_568.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB167');
FS['extraB168'] = {
  name: 'Трек_569.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB168');
FS['extraB169'] = {
  name: 'Видео_570.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB169');
FS['extraB170'] = {
  name: 'Архив_571.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB170');
FS['extraB171'] = {
  name: 'Программа_572.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB171');
FS['extraB172'] = {
  name: 'Инструкция_573.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB172');
FS['extraB173'] = {
  name: 'Список_574.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB173');
FS['extraB174'] = {
  name: 'Черновик_575.exe',
  icon: '💿',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB174');
FS['extraB175'] = {
  name: 'Финал_576.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB175');
FS['extraB176'] = {
  name: 'Копия_577.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB176');
FS['extraB177'] = {
  name: 'Резерв_578.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB177');
FS['extraB178'] = {
  name: 'Материал_579.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB178');
FS['extraB179'] = {
  name: 'Запись_580.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB179');
FS['extraB180'] = {
  name: 'Документ_581.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB180');
FS['extraB181'] = {
  name: 'Отчёт_582.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB181');
FS['extraB182'] = {
  name: 'Заметка_583.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB182');
FS['extraB183'] = {
  name: 'Проект_584.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB183');
FS['extraB184'] = {
  name: 'Презентация_585.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB184');
FS['extraB185'] = {
  name: 'Таблица_586.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB185');
FS['extraB186'] = {
  name: 'Фото_587.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB186');
FS['extraB187'] = {
  name: 'Рисунок_588.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB187');
FS['extraB188'] = {
  name: 'Трек_589.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB188');
FS['extraB189'] = {
  name: 'Видео_590.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB189');
FS['extraB190'] = {
  name: 'Архив_591.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB190');
FS['extraB191'] = {
  name: 'Программа_592.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB191');
FS['extraB192'] = {
  name: 'Инструкция_593.txt',
  icon: '📝',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB192');
FS['extraB193'] = {
  name: 'Список_594.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB193');
FS['extraB194'] = {
  name: 'Черновик_595.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB194');
FS['extraB195'] = {
  name: 'Финал_596.mp3',
  icon: '🎵',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB195');
FS['extraB196'] = {
  name: 'Копия_597.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB196');
FS['extraB197'] = {
  name: 'Резерв_598.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB197');
FS['extraB198'] = {
  name: 'Материал_599.docx',
  icon: '📘',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB198');
FS['extraB199'] = {
  name: 'Запись_600.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB199');
FS['extraB200'] = {
  name: 'Документ_601.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB200');
FS['extraB201'] = {
  name: 'Отчёт_602.css',
  icon: '🎨',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB201');
FS['extraB202'] = {
  name: 'Заметка_603.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB202');
FS['extraB203'] = {
  name: 'Проект_604.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB203');
FS['extraB204'] = {
  name: 'Презентация_605.zip',
  icon: '🗜️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB204');
FS['extraB205'] = {
  name: 'Таблица_606.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB205');
FS['extraB206'] = {
  name: 'Фото_607.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB206');
FS['extraB207'] = {
  name: 'Рисунок_608.pptx',
  icon: '📊',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB207');
FS['extraB208'] = {
  name: 'Трек_609.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB208');
FS['extraB209'] = {
  name: 'Видео_610.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB209');
FS['extraB210'] = {
  name: 'Архив_611.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB210');
FS['extraB211'] = {
  name: 'Программа_612.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB211');
FS['extraB212'] = {
  name: 'Инструкция_613.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB212');
FS['extraB213'] = {
  name: 'Список_614.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB213');
FS['extraB214'] = {
  name: 'Черновик_615.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB214');
FS['extraB215'] = {
  name: 'Финал_616.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB215');
FS['extraB216'] = {
  name: 'Копия_617.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB216');
FS['extraB217'] = {
  name: 'Резерв_618.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB217');
FS['extraB218'] = {
  name: 'Материал_619.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB218');
FS['extraB219'] = {
  name: 'Запись_620.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB219');
FS['extraB220'] = {
  name: 'Документ_621.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB220');
FS['extraB221'] = {
  name: 'Отчёт_622.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB221');
FS['extraB222'] = {
  name: 'Заметка_623.exe',
  icon: '💿',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB222');
FS['extraB223'] = {
  name: 'Проект_624.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB223');
FS['extraB224'] = {
  name: 'Презентация_625.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB224');
FS['extraB225'] = {
  name: 'Таблица_626.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB225');
FS['extraB226'] = {
  name: 'Фото_627.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB226');
FS['extraB227'] = {
  name: 'Рисунок_628.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB227');
FS['extraB228'] = {
  name: 'Трек_629.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB228');
FS['extraB229'] = {
  name: 'Видео_630.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB229');
FS['extraB230'] = {
  name: 'Архив_631.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB230');
FS['extraB231'] = {
  name: 'Программа_632.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB231');
FS['extraB232'] = {
  name: 'Инструкция_633.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB232');
FS['extraB233'] = {
  name: 'Список_634.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB233');
FS['extraB234'] = {
  name: 'Черновик_635.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB234');
FS['extraB235'] = {
  name: 'Финал_636.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB235');
FS['extraB236'] = {
  name: 'Копия_637.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB236');
FS['extraB237'] = {
  name: 'Резерв_638.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB237');
FS['extraB238'] = {
  name: 'Материал_639.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB238');
FS['extraB239'] = {
  name: 'Запись_640.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB239');
FS['extraB240'] = {
  name: 'Документ_641.txt',
  icon: '📝',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB240');
FS['extraB241'] = {
  name: 'Отчёт_642.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB241');
FS['extraB242'] = {
  name: 'Заметка_643.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB242');
FS['extraB243'] = {
  name: 'Проект_644.mp3',
  icon: '🎵',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB243');
FS['extraB244'] = {
  name: 'Презентация_645.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB244');
FS['extraB245'] = {
  name: 'Таблица_646.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB245');
FS['extraB246'] = {
  name: 'Фото_647.docx',
  icon: '📘',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB246');
FS['extraB247'] = {
  name: 'Рисунок_648.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB247');
FS['extraB248'] = {
  name: 'Трек_649.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB248');
FS['extraB249'] = {
  name: 'Видео_650.css',
  icon: '🎨',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB249');
FS['extraB250'] = {
  name: 'Архив_651.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB250');
FS['extraB251'] = {
  name: 'Программа_652.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB251');
FS['extraB252'] = {
  name: 'Инструкция_653.zip',
  icon: '🗜️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB252');
FS['extraB253'] = {
  name: 'Список_654.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB253');
FS['extraB254'] = {
  name: 'Черновик_655.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB254');
FS['extraB255'] = {
  name: 'Финал_656.pptx',
  icon: '📊',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB255');
FS['extraB256'] = {
  name: 'Копия_657.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB256');
FS['extraB257'] = {
  name: 'Резерв_658.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB257');
FS['extraB258'] = {
  name: 'Материал_659.png',
  icon: '🖼️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB258');
FS['extraB259'] = {
  name: 'Запись_660.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB259');
FS['extraB260'] = {
  name: 'Документ_661.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB260');
FS['extraB261'] = {
  name: 'Отчёт_662.pdf',
  icon: '📕',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB261');
FS['extraB262'] = {
  name: 'Заметка_663.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB262');
FS['extraB263'] = {
  name: 'Проект_664.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB263');
FS['extraB264'] = {
  name: 'Презентация_665.js',
  icon: '💻',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB264');
FS['extraB265'] = {
  name: 'Таблица_666.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB265');
FS['extraB266'] = {
  name: 'Фото_667.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB266');
FS['extraB267'] = {
  name: 'Рисунок_668.py',
  icon: '🐍',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB267');
FS['extraB268'] = {
  name: 'Трек_669.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB268');
FS['extraB269'] = {
  name: 'Видео_670.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB269');
FS['extraB270'] = {
  name: 'Архив_671.exe',
  icon: '💿',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB270');
FS['extraB271'] = {
  name: 'Программа_672.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB271');
FS['extraB272'] = {
  name: 'Инструкция_673.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB272');
FS['extraB273'] = {
  name: 'Список_674.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB273');
FS['extraB274'] = {
  name: 'Черновик_675.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB274');
FS['extraB275'] = {
  name: 'Финал_676.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB275');
FS['extraB276'] = {
  name: 'Копия_677.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB276');
FS['extraB277'] = {
  name: 'Резерв_678.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB277');
FS['extraB278'] = {
  name: 'Материал_679.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB278');
FS['extraB279'] = {
  name: 'Запись_680.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB279');
FS['extraB280'] = {
  name: 'Документ_681.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB280');
FS['extraB281'] = {
  name: 'Отчёт_682.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB281');
FS['extraB282'] = {
  name: 'Заметка_683.html',
  icon: '🌐',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB282');
FS['extraB283'] = {
  name: 'Проект_684.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB283');
FS['extraB284'] = {
  name: 'Презентация_685.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB284');
FS['extraB285'] = {
  name: 'Таблица_686.md',
  icon: '📝',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB285');
FS['extraB286'] = {
  name: 'Фото_687.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB286');
FS['extraB287'] = {
  name: 'Рисунок_688.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB287');
FS['extraB288'] = {
  name: 'Трек_689.txt',
  icon: '📝',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB288');
FS['extraB289'] = {
  name: 'Видео_690.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB289');
FS['extraB290'] = {
  name: 'Архив_691.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB290');
FS['extraB291'] = {
  name: 'Программа_692.mp3',
  icon: '🎵',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB291');
FS['extraB292'] = {
  name: 'Инструкция_693.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB292');
FS['extraB293'] = {
  name: 'Список_694.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB293');
FS['extraB294'] = {
  name: 'Черновик_695.docx',
  icon: '📘',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB294');
FS['extraB295'] = {
  name: 'Финал_696.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB295');
FS['extraB296'] = {
  name: 'Копия_697.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB296');
FS['extraB297'] = {
  name: 'Резерв_698.css',
  icon: '🎨',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB297');
FS['extraB298'] = {
  name: 'Материал_699.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB298');
FS['extraB299'] = {
  name: 'Запись_700.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB299');
FS['extraB300'] = {
  name: 'Документ_701.zip',
  icon: '🗜️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB300');
FS['extraB301'] = {
  name: 'Отчёт_702.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB301');
FS['extraB302'] = {
  name: 'Заметка_703.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB302');
FS['extraB303'] = {
  name: 'Проект_704.pptx',
  icon: '📊',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB303');
FS['extraB304'] = {
  name: 'Презентация_705.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB304');
FS['extraB305'] = {
  name: 'Таблица_706.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB305');
FS['extraB306'] = {
  name: 'Фото_707.png',
  icon: '🖼️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB306');
FS['extraB307'] = {
  name: 'Рисунок_708.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB307');
FS['extraB308'] = {
  name: 'Трек_709.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB308');
FS['extraB309'] = {
  name: 'Видео_710.pdf',
  icon: '📕',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB309');
FS['extraB310'] = {
  name: 'Архив_711.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB310');
FS['extraB311'] = {
  name: 'Программа_712.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB311');
FS['extraB312'] = {
  name: 'Инструкция_713.js',
  icon: '💻',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB312');
FS['extraB313'] = {
  name: 'Список_714.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB313');
FS['extraB314'] = {
  name: 'Черновик_715.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB314');
FS['extraB315'] = {
  name: 'Финал_716.py',
  icon: '🐍',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB315');
FS['extraB316'] = {
  name: 'Копия_717.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB316');
FS['extraB317'] = {
  name: 'Резерв_718.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB317');
FS['extraB318'] = {
  name: 'Материал_719.exe',
  icon: '💿',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB318');
FS['extraB319'] = {
  name: 'Запись_720.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB319');
FS['extraB320'] = {
  name: 'Документ_721.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB320');
FS['extraB321'] = {
  name: 'Отчёт_722.jpg',
  icon: '🖼️',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB321');
FS['extraB322'] = {
  name: 'Заметка_723.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB322');
FS['extraB323'] = {
  name: 'Проект_724.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB323');
FS['extraB324'] = {
  name: 'Презентация_725.mp4',
  icon: '🎬',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB324');
FS['extraB325'] = {
  name: 'Таблица_726.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB325');
FS['extraB326'] = {
  name: 'Фото_727.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB326');
FS['extraB327'] = {
  name: 'Рисунок_728.xlsx',
  icon: '📗',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB327');
FS['extraB328'] = {
  name: 'Трек_729.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB328');
FS['extraB329'] = {
  name: 'Видео_730.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB329');
FS['extraB330'] = {
  name: 'Архив_731.html',
  icon: '🌐',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB330');
FS['extraB331'] = {
  name: 'Программа_732.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB331');
FS['extraB332'] = {
  name: 'Инструкция_733.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB332');
FS['extraB333'] = {
  name: 'Список_734.md',
  icon: '📝',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB333');
FS['extraB334'] = {
  name: 'Черновик_735.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB334');
FS['extraB335'] = {
  name: 'Финал_736.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB335');
FS['extraB336'] = {
  name: 'Копия_737.txt',
  icon: '📝',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB336');
FS['extraB337'] = {
  name: 'Резерв_738.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB337');
FS['extraB338'] = {
  name: 'Материал_739.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB338');
FS['extraB339'] = {
  name: 'Запись_740.mp3',
  icon: '🎵',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB339');
FS['extraB340'] = {
  name: 'Документ_741.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB340');
FS['extraB341'] = {
  name: 'Отчёт_742.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB341');
FS['extraB342'] = {
  name: 'Заметка_743.docx',
  icon: '📘',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB342');
FS['extraB343'] = {
  name: 'Проект_744.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB343');
FS['extraB344'] = {
  name: 'Презентация_745.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB344');
FS['extraB345'] = {
  name: 'Таблица_746.css',
  icon: '🎨',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB345');
FS['extraB346'] = {
  name: 'Фото_747.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB346');
FS['extraB347'] = {
  name: 'Рисунок_748.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB347');
FS['extraB348'] = {
  name: 'Трек_749.zip',
  icon: '🗜️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB348');
FS['extraB349'] = {
  name: 'Видео_750.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB349');
FS['extraB350'] = {
  name: 'Архив_751.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB350');
FS['extraB351'] = {
  name: 'Программа_752.pptx',
  icon: '📊',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB351');
FS['extraB352'] = {
  name: 'Инструкция_753.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB352');
FS['extraB353'] = {
  name: 'Список_754.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB353');
FS['extraB354'] = {
  name: 'Черновик_755.png',
  icon: '🖼️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB354');
FS['extraB355'] = {
  name: 'Финал_756.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB355');
FS['extraB356'] = {
  name: 'Копия_757.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB356');
FS['extraB357'] = {
  name: 'Резерв_758.pdf',
  icon: '📕',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB357');
FS['extraB358'] = {
  name: 'Материал_759.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB358');
FS['extraB359'] = {
  name: 'Запись_760.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB359');
FS['extraB360'] = {
  name: 'Документ_761.js',
  icon: '💻',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB360');
FS['extraB361'] = {
  name: 'Отчёт_762.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB361');
FS['extraB362'] = {
  name: 'Заметка_763.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB362');
FS['extraB363'] = {
  name: 'Проект_764.py',
  icon: '🐍',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB363');
FS['extraB364'] = {
  name: 'Презентация_765.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB364');
FS['extraB365'] = {
  name: 'Таблица_766.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB365');
FS['extraB366'] = {
  name: 'Фото_767.exe',
  icon: '💿',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB366');
FS['extraB367'] = {
  name: 'Рисунок_768.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB367');
FS['extraB368'] = {
  name: 'Трек_769.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB368');
FS['extraB369'] = {
  name: 'Видео_770.jpg',
  icon: '🖼️',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB369');
FS['extraB370'] = {
  name: 'Архив_771.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB370');
FS['extraB371'] = {
  name: 'Программа_772.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB371');
FS['extraB372'] = {
  name: 'Инструкция_773.mp4',
  icon: '🎬',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB372');
FS['extraB373'] = {
  name: 'Список_774.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB373');
FS['extraB374'] = {
  name: 'Черновик_775.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB374');
FS['extraB375'] = {
  name: 'Финал_776.xlsx',
  icon: '📗',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB375');
FS['extraB376'] = {
  name: 'Копия_777.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB376');
FS['extraB377'] = {
  name: 'Резерв_778.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB377');
FS['extraB378'] = {
  name: 'Материал_779.html',
  icon: '🌐',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB378');
FS['extraB379'] = {
  name: 'Запись_780.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB379');
FS['extraB380'] = {
  name: 'Документ_781.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB380');
FS['extraB381'] = {
  name: 'Отчёт_782.md',
  icon: '📝',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB381');
FS['extraB382'] = {
  name: 'Заметка_783.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB382');
FS['extraB383'] = {
  name: 'Проект_784.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB383');
FS['extraB384'] = {
  name: 'Презентация_785.txt',
  icon: '📝',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB384');
FS['extraB385'] = {
  name: 'Таблица_786.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB385');
FS['extraB386'] = {
  name: 'Фото_787.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB386');
FS['extraB387'] = {
  name: 'Рисунок_788.mp3',
  icon: '🎵',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB387');
FS['extraB388'] = {
  name: 'Трек_789.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB388');
FS['extraB389'] = {
  name: 'Видео_790.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB389');
FS['extraB390'] = {
  name: 'Архив_791.docx',
  icon: '📘',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB390');
FS['extraB391'] = {
  name: 'Программа_792.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB391');
FS['extraB392'] = {
  name: 'Инструкция_793.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB392');
FS['extraB393'] = {
  name: 'Список_794.css',
  icon: '🎨',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB393');
FS['extraB394'] = {
  name: 'Черновик_795.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB394');
FS['extraB395'] = {
  name: 'Финал_796.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB395');
FS['extraB396'] = {
  name: 'Копия_797.zip',
  icon: '🗜️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB396');
FS['extraB397'] = {
  name: 'Резерв_798.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB397');
FS['extraB398'] = {
  name: 'Материал_799.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB398');
FS['extraB399'] = {
  name: 'Запись_800.pptx',
  icon: '📊',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB399');
FS['extraB400'] = {
  name: 'Документ_801.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB400');
FS['extraB401'] = {
  name: 'Отчёт_802.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB401');
FS['extraB402'] = {
  name: 'Заметка_803.png',
  icon: '🖼️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB402');
FS['extraB403'] = {
  name: 'Проект_804.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB403');
FS['extraB404'] = {
  name: 'Презентация_805.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB404');
FS['extraB405'] = {
  name: 'Таблица_806.pdf',
  icon: '📕',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB405');
FS['extraB406'] = {
  name: 'Фото_807.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB406');
FS['extraB407'] = {
  name: 'Рисунок_808.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB407');
FS['extraB408'] = {
  name: 'Трек_809.js',
  icon: '💻',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB408');
FS['extraB409'] = {
  name: 'Видео_810.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB409');
FS['extraB410'] = {
  name: 'Архив_811.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB410');
FS['extraB411'] = {
  name: 'Программа_812.py',
  icon: '🐍',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB411');
FS['extraB412'] = {
  name: 'Инструкция_813.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB412');
FS['extraB413'] = {
  name: 'Список_814.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB413');
FS['extraB414'] = {
  name: 'Черновик_815.exe',
  icon: '💿',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB414');
FS['extraB415'] = {
  name: 'Финал_816.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB415');
FS['extraB416'] = {
  name: 'Копия_817.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB416');
FS['extraB417'] = {
  name: 'Резерв_818.jpg',
  icon: '🖼️',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB417');
FS['extraB418'] = {
  name: 'Материал_819.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB418');
FS['extraB419'] = {
  name: 'Запись_820.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB419');
FS['extraB420'] = {
  name: 'Документ_821.mp4',
  icon: '🎬',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB420');
FS['extraB421'] = {
  name: 'Отчёт_822.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB421');
FS['extraB422'] = {
  name: 'Заметка_823.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB422');
FS['extraB423'] = {
  name: 'Проект_824.xlsx',
  icon: '📗',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB423');
FS['extraB424'] = {
  name: 'Презентация_825.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB424');
FS['extraB425'] = {
  name: 'Таблица_826.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB425');
FS['extraB426'] = {
  name: 'Фото_827.html',
  icon: '🌐',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB426');
FS['extraB427'] = {
  name: 'Рисунок_828.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB427');
FS['extraB428'] = {
  name: 'Трек_829.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB428');
FS['extraB429'] = {
  name: 'Видео_830.md',
  icon: '📝',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB429');
FS['extraB430'] = {
  name: 'Архив_831.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB430');
FS['extraB431'] = {
  name: 'Программа_832.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB431');
FS['extraB432'] = {
  name: 'Инструкция_833.txt',
  icon: '📝',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB432');
FS['extraB433'] = {
  name: 'Список_834.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB433');
FS['extraB434'] = {
  name: 'Черновик_835.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB434');
FS['extraB435'] = {
  name: 'Финал_836.mp3',
  icon: '🎵',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB435');
FS['extraB436'] = {
  name: 'Копия_837.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB436');
FS['extraB437'] = {
  name: 'Резерв_838.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB437');
FS['extraB438'] = {
  name: 'Материал_839.docx',
  icon: '📘',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB438');
FS['extraB439'] = {
  name: 'Запись_840.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB439');
FS['extraB440'] = {
  name: 'Документ_841.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB440');
FS['extraB441'] = {
  name: 'Отчёт_842.css',
  icon: '🎨',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB441');
FS['extraB442'] = {
  name: 'Заметка_843.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB442');
FS['extraB443'] = {
  name: 'Проект_844.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB443');
FS['extraB444'] = {
  name: 'Презентация_845.zip',
  icon: '🗜️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB444');
FS['extraB445'] = {
  name: 'Таблица_846.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB445');
FS['extraB446'] = {
  name: 'Фото_847.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB446');
FS['extraB447'] = {
  name: 'Рисунок_848.pptx',
  icon: '📊',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB447');
FS['extraB448'] = {
  name: 'Трек_849.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB448');
FS['extraB449'] = {
  name: 'Видео_850.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB449');
FS['extraB450'] = {
  name: 'Архив_851.png',
  icon: '🖼️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB450');
FS['extraB451'] = {
  name: 'Программа_852.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB451');
FS['extraB452'] = {
  name: 'Инструкция_853.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB452');
FS['extraB453'] = {
  name: 'Список_854.pdf',
  icon: '📕',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB453');
FS['extraB454'] = {
  name: 'Черновик_855.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB454');
FS['extraB455'] = {
  name: 'Финал_856.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB455');
FS['extraB456'] = {
  name: 'Копия_857.js',
  icon: '💻',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB456');
FS['extraB457'] = {
  name: 'Резерв_858.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB457');
FS['extraB458'] = {
  name: 'Материал_859.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB458');
FS['extraB459'] = {
  name: 'Запись_860.py',
  icon: '🐍',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB459');
FS['extraB460'] = {
  name: 'Документ_861.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB460');
FS['extraB461'] = {
  name: 'Отчёт_862.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB461');
FS['extraB462'] = {
  name: 'Заметка_863.exe',
  icon: '💿',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB462');
FS['extraB463'] = {
  name: 'Проект_864.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB463');
FS['extraB464'] = {
  name: 'Презентация_865.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB464');
FS['extraB465'] = {
  name: 'Таблица_866.jpg',
  icon: '🖼️',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB465');
FS['extraB466'] = {
  name: 'Фото_867.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB466');
FS['extraB467'] = {
  name: 'Рисунок_868.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB467');
FS['extraB468'] = {
  name: 'Трек_869.mp4',
  icon: '🎬',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB468');
FS['extraB469'] = {
  name: 'Видео_870.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB469');
FS['extraB470'] = {
  name: 'Архив_871.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB470');
FS['extraB471'] = {
  name: 'Программа_872.xlsx',
  icon: '📗',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB471');
FS['extraB472'] = {
  name: 'Инструкция_873.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB472');
FS['extraB473'] = {
  name: 'Список_874.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB473');
FS['extraB474'] = {
  name: 'Черновик_875.html',
  icon: '🌐',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB474');
FS['extraB475'] = {
  name: 'Финал_876.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB475');
FS['extraB476'] = {
  name: 'Копия_877.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB476');
FS['extraB477'] = {
  name: 'Резерв_878.md',
  icon: '📝',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB477');
FS['extraB478'] = {
  name: 'Материал_879.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB478');
FS['extraB479'] = {
  name: 'Запись_880.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB479');
FS['extraB480'] = {
  name: 'Документ_881.txt',
  icon: '📝',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB480');
FS['extraB481'] = {
  name: 'Отчёт_882.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB481');
FS['extraB482'] = {
  name: 'Заметка_883.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB482');
FS['extraB483'] = {
  name: 'Проект_884.mp3',
  icon: '🎵',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB483');
FS['extraB484'] = {
  name: 'Презентация_885.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB484');
FS['extraB485'] = {
  name: 'Таблица_886.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB485');
FS['extraB486'] = {
  name: 'Фото_887.docx',
  icon: '📘',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB486');
FS['extraB487'] = {
  name: 'Рисунок_888.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB487');
FS['extraB488'] = {
  name: 'Трек_889.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB488');
FS['extraB489'] = {
  name: 'Видео_890.css',
  icon: '🎨',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB489');
FS['extraB490'] = {
  name: 'Архив_891.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB490');
FS['extraB491'] = {
  name: 'Программа_892.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB491');
FS['extraB492'] = {
  name: 'Инструкция_893.zip',
  icon: '🗜️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB492');
FS['extraB493'] = {
  name: 'Список_894.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB493');
FS['extraB494'] = {
  name: 'Черновик_895.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB494');
FS['extraB495'] = {
  name: 'Финал_896.pptx',
  icon: '📊',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB495');
FS['extraB496'] = {
  name: 'Копия_897.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB496');
FS['extraB497'] = {
  name: 'Резерв_898.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB497');
FS['extraB498'] = {
  name: 'Материал_899.png',
  icon: '🖼️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB498');
FS['extraB499'] = {
  name: 'Запись_900.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB499');
FS['extraB500'] = {
  name: 'Документ_901.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB500');
FS['extraB501'] = {
  name: 'Отчёт_902.pdf',
  icon: '📕',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB501');
FS['extraB502'] = {
  name: 'Заметка_903.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB502');
FS['extraB503'] = {
  name: 'Проект_904.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB503');
FS['extraB504'] = {
  name: 'Презентация_905.js',
  icon: '💻',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB504');
FS['extraB505'] = {
  name: 'Таблица_906.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB505');
FS['extraB506'] = {
  name: 'Фото_907.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB506');
FS['extraB507'] = {
  name: 'Рисунок_908.py',
  icon: '🐍',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB507');
FS['extraB508'] = {
  name: 'Трек_909.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB508');
FS['extraB509'] = {
  name: 'Видео_910.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB509');
FS['extraB510'] = {
  name: 'Архив_911.exe',
  icon: '💿',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB510');
FS['extraB511'] = {
  name: 'Программа_912.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB511');
FS['extraB512'] = {
  name: 'Инструкция_913.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB512');
FS['extraB513'] = {
  name: 'Список_914.jpg',
  icon: '🖼️',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB513');
FS['extraB514'] = {
  name: 'Черновик_915.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB514');
FS['extraB515'] = {
  name: 'Финал_916.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB515');
FS['extraB516'] = {
  name: 'Копия_917.mp4',
  icon: '🎬',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB516');
FS['extraB517'] = {
  name: 'Резерв_918.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB517');
FS['extraB518'] = {
  name: 'Материал_919.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB518');
FS['extraB519'] = {
  name: 'Запись_920.xlsx',
  icon: '📗',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB519');
FS['extraB520'] = {
  name: 'Документ_921.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB520');
FS['extraB521'] = {
  name: 'Отчёт_922.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB521');
FS['extraB522'] = {
  name: 'Заметка_923.html',
  icon: '🌐',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB522');
FS['extraB523'] = {
  name: 'Проект_924.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB523');
FS['extraB524'] = {
  name: 'Презентация_925.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB524');
FS['extraB525'] = {
  name: 'Таблица_926.md',
  icon: '📝',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB525');
FS['extraB526'] = {
  name: 'Фото_927.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB526');
FS['extraB527'] = {
  name: 'Рисунок_928.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB527');
FS['extraB528'] = {
  name: 'Трек_929.txt',
  icon: '📝',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB528');
FS['extraB529'] = {
  name: 'Видео_930.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB529');
FS['extraB530'] = {
  name: 'Архив_931.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB530');
FS['extraB531'] = {
  name: 'Программа_932.mp3',
  icon: '🎵',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB531');
FS['extraB532'] = {
  name: 'Инструкция_933.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB532');
FS['extraB533'] = {
  name: 'Список_934.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB533');
FS['extraB534'] = {
  name: 'Черновик_935.docx',
  icon: '📘',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB534');
FS['extraB535'] = {
  name: 'Финал_936.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB535');
FS['extraB536'] = {
  name: 'Копия_937.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB536');
FS['extraB537'] = {
  name: 'Резерв_938.css',
  icon: '🎨',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB537');
FS['extraB538'] = {
  name: 'Материал_939.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB538');
FS['extraB539'] = {
  name: 'Запись_940.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB539');
FS['extraB540'] = {
  name: 'Документ_941.zip',
  icon: '🗜️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB540');
FS['extraB541'] = {
  name: 'Отчёт_942.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB541');
FS['extraB542'] = {
  name: 'Заметка_943.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB542');
FS['extraB543'] = {
  name: 'Проект_944.pptx',
  icon: '📊',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB543');
FS['extraB544'] = {
  name: 'Презентация_945.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB544');
FS['extraB545'] = {
  name: 'Таблица_946.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB545');
FS['extraB546'] = {
  name: 'Фото_947.png',
  icon: '🖼️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB546');
FS['extraB547'] = {
  name: 'Рисунок_948.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB547');
FS['extraB548'] = {
  name: 'Трек_949.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB548');
FS['extraB549'] = {
  name: 'Видео_950.pdf',
  icon: '📕',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB549');
FS['extraB550'] = {
  name: 'Архив_951.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB550');
FS['extraB551'] = {
  name: 'Программа_952.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB551');
FS['extraB552'] = {
  name: 'Инструкция_953.js',
  icon: '💻',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB552');
FS['extraB553'] = {
  name: 'Список_954.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB553');
FS['extraB554'] = {
  name: 'Черновик_955.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB554');
FS['extraB555'] = {
  name: 'Финал_956.py',
  icon: '🐍',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB555');
FS['extraB556'] = {
  name: 'Копия_957.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB556');
FS['extraB557'] = {
  name: 'Резерв_958.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB557');
FS['extraB558'] = {
  name: 'Материал_959.exe',
  icon: '💿',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB558');
FS['extraB559'] = {
  name: 'Запись_960.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB559');
FS['extraB560'] = {
  name: 'Документ_961.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB560');
FS['extraB561'] = {
  name: 'Отчёт_962.jpg',
  icon: '🖼️',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB561');
FS['extraB562'] = {
  name: 'Заметка_963.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB562');
FS['extraB563'] = {
  name: 'Проект_964.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB563');
FS['extraB564'] = {
  name: 'Презентация_965.mp4',
  icon: '🎬',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB564');
FS['extraB565'] = {
  name: 'Таблица_966.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB565');
FS['extraB566'] = {
  name: 'Фото_967.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB566');
FS['extraB567'] = {
  name: 'Рисунок_968.xlsx',
  icon: '📗',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB567');
FS['extraB568'] = {
  name: 'Трек_969.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB568');
FS['extraB569'] = {
  name: 'Видео_970.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB569');
FS['extraB570'] = {
  name: 'Архив_971.html',
  icon: '🌐',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB570');
FS['extraB571'] = {
  name: 'Программа_972.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB571');
FS['extraB572'] = {
  name: 'Инструкция_973.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB572');
FS['extraB573'] = {
  name: 'Список_974.md',
  icon: '📝',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB573');
FS['extraB574'] = {
  name: 'Черновик_975.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB574');
FS['extraB575'] = {
  name: 'Финал_976.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB575');
FS['extraB576'] = {
  name: 'Копия_977.txt',
  icon: '📝',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB576');
FS['extraB577'] = {
  name: 'Резерв_978.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB577');
FS['extraB578'] = {
  name: 'Материал_979.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB578');
FS['extraB579'] = {
  name: 'Запись_980.mp3',
  icon: '🎵',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB579');
FS['extraB580'] = {
  name: 'Документ_981.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB580');
FS['extraB581'] = {
  name: 'Отчёт_982.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB581');
FS['extraB582'] = {
  name: 'Заметка_983.docx',
  icon: '📘',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB582');
FS['extraB583'] = {
  name: 'Проект_984.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB583');
FS['extraB584'] = {
  name: 'Презентация_985.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB584');
FS['extraB585'] = {
  name: 'Таблица_986.css',
  icon: '🎨',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB585');
FS['extraB586'] = {
  name: 'Фото_987.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB586');
FS['extraB587'] = {
  name: 'Рисунок_988.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB587');
FS['extraB588'] = {
  name: 'Трек_989.zip',
  icon: '🗜️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB588');
FS['extraB589'] = {
  name: 'Видео_990.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB589');
FS['extraB590'] = {
  name: 'Архив_991.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB590');
FS['extraB591'] = {
  name: 'Программа_992.pptx',
  icon: '📊',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB591');
FS['extraB592'] = {
  name: 'Инструкция_993.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB592');
FS['extraB593'] = {
  name: 'Список_994.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB593');
FS['extraB594'] = {
  name: 'Черновик_995.png',
  icon: '🖼️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB594');
FS['extraB595'] = {
  name: 'Финал_996.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB595');
FS['extraB596'] = {
  name: 'Копия_997.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB596');
FS['extraB597'] = {
  name: 'Резерв_998.pdf',
  icon: '📕',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB597');
FS['extraB598'] = {
  name: 'Материал_999.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB598');
FS['extraB599'] = {
  name: 'Запись_1000.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB599');
FS['extraB600'] = {
  name: 'Документ_1001.js',
  icon: '💻',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB600');
FS['extraB601'] = {
  name: 'Отчёт_1002.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB601');
FS['extraB602'] = {
  name: 'Заметка_1003.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB602');
FS['extraB603'] = {
  name: 'Проект_1004.py',
  icon: '🐍',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB603');
FS['extraB604'] = {
  name: 'Презентация_1005.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB604');
FS['extraB605'] = {
  name: 'Таблица_1006.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB605');
FS['extraB606'] = {
  name: 'Фото_1007.exe',
  icon: '💿',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB606');
FS['extraB607'] = {
  name: 'Рисунок_1008.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB607');
FS['extraB608'] = {
  name: 'Трек_1009.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB608');
FS['extraB609'] = {
  name: 'Видео_1010.jpg',
  icon: '🖼️',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB609');
FS['extraB610'] = {
  name: 'Архив_1011.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB610');
FS['extraB611'] = {
  name: 'Программа_1012.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB611');
FS['extraB612'] = {
  name: 'Инструкция_1013.mp4',
  icon: '🎬',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB612');
FS['extraB613'] = {
  name: 'Список_1014.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB613');
FS['extraB614'] = {
  name: 'Черновик_1015.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB614');
FS['extraB615'] = {
  name: 'Финал_1016.xlsx',
  icon: '📗',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB615');
FS['extraB616'] = {
  name: 'Копия_1017.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB616');
FS['extraB617'] = {
  name: 'Резерв_1018.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB617');
FS['extraB618'] = {
  name: 'Материал_1019.html',
  icon: '🌐',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB618');
FS['extraB619'] = {
  name: 'Запись_1020.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB619');
FS['extraB620'] = {
  name: 'Документ_1021.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB620');
FS['extraB621'] = {
  name: 'Отчёт_1022.md',
  icon: '📝',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB621');
FS['extraB622'] = {
  name: 'Заметка_1023.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB622');
FS['extraB623'] = {
  name: 'Проект_1024.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB623');
FS['extraB624'] = {
  name: 'Презентация_1025.txt',
  icon: '📝',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB624');
FS['extraB625'] = {
  name: 'Таблица_1026.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB625');
FS['extraB626'] = {
  name: 'Фото_1027.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB626');
FS['extraB627'] = {
  name: 'Рисунок_1028.mp3',
  icon: '🎵',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB627');
FS['extraB628'] = {
  name: 'Трек_1029.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB628');
FS['extraB629'] = {
  name: 'Видео_1030.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB629');
FS['extraB630'] = {
  name: 'Архив_1031.docx',
  icon: '📘',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB630');
FS['extraB631'] = {
  name: 'Программа_1032.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB631');
FS['extraB632'] = {
  name: 'Инструкция_1033.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB632');
FS['extraB633'] = {
  name: 'Список_1034.css',
  icon: '🎨',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB633');
FS['extraB634'] = {
  name: 'Черновик_1035.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB634');
FS['extraB635'] = {
  name: 'Финал_1036.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB635');
FS['extraB636'] = {
  name: 'Копия_1037.zip',
  icon: '🗜️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB636');
FS['extraB637'] = {
  name: 'Резерв_1038.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB637');
FS['extraB638'] = {
  name: 'Материал_1039.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB638');
FS['extraB639'] = {
  name: 'Запись_1040.pptx',
  icon: '📊',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB639');
FS['extraB640'] = {
  name: 'Документ_1041.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB640');
FS['extraB641'] = {
  name: 'Отчёт_1042.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB641');
FS['extraB642'] = {
  name: 'Заметка_1043.png',
  icon: '🖼️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB642');
FS['extraB643'] = {
  name: 'Проект_1044.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB643');
FS['extraB644'] = {
  name: 'Презентация_1045.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB644');
FS['extraB645'] = {
  name: 'Таблица_1046.pdf',
  icon: '📕',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB645');
FS['extraB646'] = {
  name: 'Фото_1047.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB646');
FS['extraB647'] = {
  name: 'Рисунок_1048.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB647');
FS['extraB648'] = {
  name: 'Трек_1049.js',
  icon: '💻',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB648');
FS['extraB649'] = {
  name: 'Видео_1050.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB649');
FS['extraB650'] = {
  name: 'Архив_1051.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB650');
FS['extraB651'] = {
  name: 'Программа_1052.py',
  icon: '🐍',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB651');
FS['extraB652'] = {
  name: 'Инструкция_1053.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB652');
FS['extraB653'] = {
  name: 'Список_1054.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB653');
FS['extraB654'] = {
  name: 'Черновик_1055.exe',
  icon: '💿',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB654');
FS['extraB655'] = {
  name: 'Финал_1056.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB655');
FS['extraB656'] = {
  name: 'Копия_1057.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB656');
FS['extraB657'] = {
  name: 'Резерв_1058.jpg',
  icon: '🖼️',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB657');
FS['extraB658'] = {
  name: 'Материал_1059.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB658');
FS['extraB659'] = {
  name: 'Запись_1060.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB659');
FS['extraB660'] = {
  name: 'Документ_1061.mp4',
  icon: '🎬',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB660');
FS['extraB661'] = {
  name: 'Отчёт_1062.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB661');
FS['extraB662'] = {
  name: 'Заметка_1063.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB662');
FS['extraB663'] = {
  name: 'Проект_1064.xlsx',
  icon: '📗',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB663');
FS['extraB664'] = {
  name: 'Презентация_1065.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB664');
FS['extraB665'] = {
  name: 'Таблица_1066.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB665');
FS['extraB666'] = {
  name: 'Фото_1067.html',
  icon: '🌐',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB666');
FS['extraB667'] = {
  name: 'Рисунок_1068.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB667');
FS['extraB668'] = {
  name: 'Трек_1069.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB668');
FS['extraB669'] = {
  name: 'Видео_1070.md',
  icon: '📝',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB669');
FS['extraB670'] = {
  name: 'Архив_1071.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB670');
FS['extraB671'] = {
  name: 'Программа_1072.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB671');
FS['extraB672'] = {
  name: 'Инструкция_1073.txt',
  icon: '📝',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB672');
FS['extraB673'] = {
  name: 'Список_1074.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB673');
FS['extraB674'] = {
  name: 'Черновик_1075.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB674');
FS['extraB675'] = {
  name: 'Финал_1076.mp3',
  icon: '🎵',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB675');
FS['extraB676'] = {
  name: 'Копия_1077.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB676');
FS['extraB677'] = {
  name: 'Резерв_1078.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB677');
FS['extraB678'] = {
  name: 'Материал_1079.docx',
  icon: '📘',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB678');
FS['extraB679'] = {
  name: 'Запись_1080.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB679');
FS['extraB680'] = {
  name: 'Документ_1081.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB680');
FS['extraB681'] = {
  name: 'Отчёт_1082.css',
  icon: '🎨',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB681');
FS['extraB682'] = {
  name: 'Заметка_1083.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB682');
FS['extraB683'] = {
  name: 'Проект_1084.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB683');
FS['extraB684'] = {
  name: 'Презентация_1085.zip',
  icon: '🗜️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB684');
FS['extraB685'] = {
  name: 'Таблица_1086.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB685');
FS['extraB686'] = {
  name: 'Фото_1087.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB686');
FS['extraB687'] = {
  name: 'Рисунок_1088.pptx',
  icon: '📊',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB687');
FS['extraB688'] = {
  name: 'Трек_1089.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB688');
FS['extraB689'] = {
  name: 'Видео_1090.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB689');
FS['extraB690'] = {
  name: 'Архив_1091.png',
  icon: '🖼️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB690');
FS['extraB691'] = {
  name: 'Программа_1092.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB691');
FS['extraB692'] = {
  name: 'Инструкция_1093.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB692');
FS['extraB693'] = {
  name: 'Список_1094.pdf',
  icon: '📕',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB693');
FS['extraB694'] = {
  name: 'Черновик_1095.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB694');
FS['extraB695'] = {
  name: 'Финал_1096.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB695');
FS['extraB696'] = {
  name: 'Копия_1097.js',
  icon: '💻',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB696');
FS['extraB697'] = {
  name: 'Резерв_1098.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB697');
FS['extraB698'] = {
  name: 'Материал_1099.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB698');
FS['extraB699'] = {
  name: 'Запись_1100.py',
  icon: '🐍',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB699');
FS['extraB700'] = {
  name: 'Документ_1101.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB700');
FS['extraB701'] = {
  name: 'Отчёт_1102.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB701');
FS['extraB702'] = {
  name: 'Заметка_1103.exe',
  icon: '💿',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB702');
FS['extraB703'] = {
  name: 'Проект_1104.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB703');
FS['extraB704'] = {
  name: 'Презентация_1105.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB704');
FS['extraB705'] = {
  name: 'Таблица_1106.jpg',
  icon: '🖼️',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB705');
FS['extraB706'] = {
  name: 'Фото_1107.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB706');
FS['extraB707'] = {
  name: 'Рисунок_1108.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB707');
FS['extraB708'] = {
  name: 'Трек_1109.mp4',
  icon: '🎬',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB708');
FS['extraB709'] = {
  name: 'Видео_1110.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB709');
FS['extraB710'] = {
  name: 'Архив_1111.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB710');
FS['extraB711'] = {
  name: 'Программа_1112.xlsx',
  icon: '📗',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB711');
FS['extraB712'] = {
  name: 'Инструкция_1113.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB712');
FS['extraB713'] = {
  name: 'Список_1114.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB713');
FS['extraB714'] = {
  name: 'Черновик_1115.html',
  icon: '🌐',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB714');
FS['extraB715'] = {
  name: 'Финал_1116.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB715');
FS['extraB716'] = {
  name: 'Копия_1117.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB716');
FS['extraB717'] = {
  name: 'Резерв_1118.md',
  icon: '📝',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB717');
FS['extraB718'] = {
  name: 'Материал_1119.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB718');
FS['extraB719'] = {
  name: 'Запись_1120.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB719');
FS['extraB720'] = {
  name: 'Документ_1121.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB720');
FS['extraB721'] = {
  name: 'Отчёт_1122.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB721');
FS['extraB722'] = {
  name: 'Заметка_1123.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB722');
FS['extraB723'] = {
  name: 'Проект_1124.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB723');
FS['extraB724'] = {
  name: 'Презентация_1125.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB724');
FS['extraB725'] = {
  name: 'Таблица_1126.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB725');
FS['extraB726'] = {
  name: 'Фото_1127.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB726');
FS['extraB727'] = {
  name: 'Рисунок_1128.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB727');
FS['extraB728'] = {
  name: 'Трек_1129.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB728');
FS['extraB729'] = {
  name: 'Видео_1130.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB729');
FS['extraB730'] = {
  name: 'Архив_1131.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB730');
FS['extraB731'] = {
  name: 'Программа_1132.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB731');
FS['extraB732'] = {
  name: 'Инструкция_1133.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB732');
FS['extraB733'] = {
  name: 'Список_1134.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB733');
FS['extraB734'] = {
  name: 'Черновик_1135.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB734');
FS['extraB735'] = {
  name: 'Финал_1136.pptx',
  icon: '📊',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB735');
FS['extraB736'] = {
  name: 'Копия_1137.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB736');
FS['extraB737'] = {
  name: 'Резерв_1138.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB737');
FS['extraB738'] = {
  name: 'Материал_1139.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB738');
FS['extraB739'] = {
  name: 'Запись_1140.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB739');
FS['extraB740'] = {
  name: 'Документ_1141.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB740');
FS['extraB741'] = {
  name: 'Отчёт_1142.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB741');
FS['extraB742'] = {
  name: 'Заметка_1143.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB742');
FS['extraB743'] = {
  name: 'Проект_1144.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB743');
FS['extraB744'] = {
  name: 'Презентация_1145.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB744');
FS['extraB745'] = {
  name: 'Таблица_1146.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB745');
FS['extraB746'] = {
  name: 'Фото_1147.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB746');
FS['extraB747'] = {
  name: 'Рисунок_1148.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB747');
FS['extraB748'] = {
  name: 'Трек_1149.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB748');
FS['extraB749'] = {
  name: 'Видео_1150.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB749');
FS['extraB750'] = {
  name: 'Архив_1151.exe',
  icon: '💿',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB750');
FS['extraB751'] = {
  name: 'Программа_1152.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB751');
FS['extraB752'] = {
  name: 'Инструкция_1153.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB752');
FS['extraB753'] = {
  name: 'Список_1154.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB753');
FS['extraB754'] = {
  name: 'Черновик_1155.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB754');
FS['extraB755'] = {
  name: 'Финал_1156.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB755');
FS['extraB756'] = {
  name: 'Копия_1157.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB756');
FS['extraB757'] = {
  name: 'Резерв_1158.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB757');
FS['extraB758'] = {
  name: 'Материал_1159.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB758');
FS['extraB759'] = {
  name: 'Запись_1160.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB759');
FS['extraB760'] = {
  name: 'Документ_1161.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB760');
FS['extraB761'] = {
  name: 'Отчёт_1162.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB761');
FS['extraB762'] = {
  name: 'Заметка_1163.html',
  icon: '🌐',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB762');
FS['extraB763'] = {
  name: 'Проект_1164.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB763');
FS['extraB764'] = {
  name: 'Презентация_1165.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB764');
FS['extraB765'] = {
  name: 'Таблица_1166.md',
  icon: '📝',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB765');
FS['extraB766'] = {
  name: 'Фото_1167.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB766');
FS['extraB767'] = {
  name: 'Рисунок_1168.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB767');
FS['extraB768'] = {
  name: 'Трек_1169.txt',
  icon: '📝',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB768');
FS['extraB769'] = {
  name: 'Видео_1170.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB769');
FS['extraB770'] = {
  name: 'Архив_1171.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB770');
FS['extraB771'] = {
  name: 'Программа_1172.mp3',
  icon: '🎵',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB771');
FS['extraB772'] = {
  name: 'Инструкция_1173.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB772');
FS['extraB773'] = {
  name: 'Список_1174.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB773');
FS['extraB774'] = {
  name: 'Черновик_1175.docx',
  icon: '📘',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB774');
FS['extraB775'] = {
  name: 'Финал_1176.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB775');
FS['extraB776'] = {
  name: 'Копия_1177.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB776');
FS['extraB777'] = {
  name: 'Резерв_1178.css',
  icon: '🎨',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB777');
FS['extraB778'] = {
  name: 'Материал_1179.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB778');
FS['extraB779'] = {
  name: 'Запись_1180.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB779');
FS['extraB780'] = {
  name: 'Документ_1181.zip',
  icon: '🗜️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB780');
FS['extraB781'] = {
  name: 'Отчёт_1182.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB781');
FS['extraB782'] = {
  name: 'Заметка_1183.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB782');
FS['extraB783'] = {
  name: 'Проект_1184.pptx',
  icon: '📊',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB783');
FS['extraB784'] = {
  name: 'Презентация_1185.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB784');
FS['extraB785'] = {
  name: 'Таблица_1186.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB785');
FS['extraB786'] = {
  name: 'Фото_1187.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB786');
FS['extraB787'] = {
  name: 'Рисунок_1188.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB787');
FS['extraB788'] = {
  name: 'Трек_1189.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB788');
FS['extraB789'] = {
  name: 'Видео_1190.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB789');
FS['extraB790'] = {
  name: 'Архив_1191.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB790');
FS['extraB791'] = {
  name: 'Программа_1192.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB791');
FS['extraB792'] = {
  name: 'Инструкция_1193.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB792');
FS['extraB793'] = {
  name: 'Список_1194.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB793');
FS['extraB794'] = {
  name: 'Черновик_1195.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB794');
FS['extraB795'] = {
  name: 'Финал_1196.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB795');
FS['extraB796'] = {
  name: 'Копия_1197.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB796');
FS['extraB797'] = {
  name: 'Резерв_1198.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB797');
FS['extraB798'] = {
  name: 'Материал_1199.exe',
  icon: '💿',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB798');
FS['extraB799'] = {
  name: 'Запись_1200.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB799');
FS['extraB800'] = {
  name: 'Документ_1201.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB800');
FS['extraB801'] = {
  name: 'Отчёт_1202.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB801');
FS['extraB802'] = {
  name: 'Заметка_1203.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB802');
FS['extraB803'] = {
  name: 'Проект_1204.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB803');
FS['extraB804'] = {
  name: 'Презентация_1205.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB804');
FS['extraB805'] = {
  name: 'Таблица_1206.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB805');
FS['extraB806'] = {
  name: 'Фото_1207.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB806');
FS['extraB807'] = {
  name: 'Рисунок_1208.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB807');
FS['extraB808'] = {
  name: 'Трек_1209.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB808');
FS['extraB809'] = {
  name: 'Видео_1210.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB809');
FS['extraB810'] = {
  name: 'Архив_1211.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB810');
FS['extraB811'] = {
  name: 'Программа_1212.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB811');
FS['extraB812'] = {
  name: 'Инструкция_1213.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB812');
FS['extraB813'] = {
  name: 'Список_1214.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB813');
FS['extraB814'] = {
  name: 'Черновик_1215.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB814');
FS['extraB815'] = {
  name: 'Финал_1216.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB815');
FS['extraB816'] = {
  name: 'Копия_1217.txt',
  icon: '📝',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB816');
FS['extraB817'] = {
  name: 'Резерв_1218.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB817');
FS['extraB818'] = {
  name: 'Материал_1219.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB818');
FS['extraB819'] = {
  name: 'Запись_1220.mp3',
  icon: '🎵',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB819');
FS['extraB820'] = {
  name: 'Документ_1221.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB820');
FS['extraB821'] = {
  name: 'Отчёт_1222.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB821');
FS['extraB822'] = {
  name: 'Заметка_1223.docx',
  icon: '📘',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB822');
FS['extraB823'] = {
  name: 'Проект_1224.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB823');
FS['extraB824'] = {
  name: 'Презентация_1225.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB824');
FS['extraB825'] = {
  name: 'Таблица_1226.css',
  icon: '🎨',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB825');
FS['extraB826'] = {
  name: 'Фото_1227.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB826');
FS['extraB827'] = {
  name: 'Рисунок_1228.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB827');
FS['extraB828'] = {
  name: 'Трек_1229.zip',
  icon: '🗜️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB828');
FS['extraB829'] = {
  name: 'Видео_1230.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB829');
FS['extraB830'] = {
  name: 'Архив_1231.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB830');
FS['extraB831'] = {
  name: 'Программа_1232.pptx',
  icon: '📊',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB831');
FS['extraB832'] = {
  name: 'Инструкция_1233.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB832');
FS['extraB833'] = {
  name: 'Список_1234.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB833');
FS['extraB834'] = {
  name: 'Черновик_1235.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB834');
FS['extraB835'] = {
  name: 'Финал_1236.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB835');
FS['extraB836'] = {
  name: 'Копия_1237.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB836');
FS['extraB837'] = {
  name: 'Резерв_1238.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB837');
FS['extraB838'] = {
  name: 'Материал_1239.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB838');
FS['extraB839'] = {
  name: 'Запись_1240.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB839');
FS['extraB840'] = {
  name: 'Документ_1241.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB840');
FS['extraB841'] = {
  name: 'Отчёт_1242.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB841');
FS['extraB842'] = {
  name: 'Заметка_1243.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB842');
FS['extraB843'] = {
  name: 'Проект_1244.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB843');
FS['extraB844'] = {
  name: 'Презентация_1245.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB844');
FS['extraB845'] = {
  name: 'Таблица_1246.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB845');
FS['extraB846'] = {
  name: 'Фото_1247.exe',
  icon: '💿',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB846');
FS['extraB847'] = {
  name: 'Рисунок_1248.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB847');
FS['extraB848'] = {
  name: 'Трек_1249.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB848');
FS['extraB849'] = {
  name: 'Видео_1250.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB849');
FS['extraB850'] = {
  name: 'Архив_1251.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB850');
FS['extraB851'] = {
  name: 'Программа_1252.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB851');
FS['extraB852'] = {
  name: 'Инструкция_1253.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB852');
FS['extraB853'] = {
  name: 'Список_1254.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB853');
FS['extraB854'] = {
  name: 'Черновик_1255.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB854');
FS['extraB855'] = {
  name: 'Финал_1256.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB855');
FS['extraB856'] = {
  name: 'Копия_1257.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB856');
FS['extraB857'] = {
  name: 'Резерв_1258.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB857');
FS['extraB858'] = {
  name: 'Материал_1259.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB858');
FS['extraB859'] = {
  name: 'Запись_1260.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB859');
FS['extraB860'] = {
  name: 'Документ_1261.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB860');
FS['extraB861'] = {
  name: 'Отчёт_1262.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB861');
FS['extraB862'] = {
  name: 'Заметка_1263.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB862');
FS['extraB863'] = {
  name: 'Проект_1264.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB863');
FS['extraB864'] = {
  name: 'Презентация_1265.txt',
  icon: '📝',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB864');
FS['extraB865'] = {
  name: 'Таблица_1266.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB865');
FS['extraB866'] = {
  name: 'Фото_1267.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB866');
FS['extraB867'] = {
  name: 'Рисунок_1268.mp3',
  icon: '🎵',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB867');
FS['extraB868'] = {
  name: 'Трек_1269.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB868');
FS['extraB869'] = {
  name: 'Видео_1270.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB869');
FS['extraB870'] = {
  name: 'Архив_1271.docx',
  icon: '📘',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB870');
FS['extraB871'] = {
  name: 'Программа_1272.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB871');
FS['extraB872'] = {
  name: 'Инструкция_1273.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB872');
FS['extraB873'] = {
  name: 'Список_1274.css',
  icon: '🎨',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB873');
FS['extraB874'] = {
  name: 'Черновик_1275.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB874');
FS['extraB875'] = {
  name: 'Финал_1276.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB875');
FS['extraB876'] = {
  name: 'Копия_1277.zip',
  icon: '🗜️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB876');
FS['extraB877'] = {
  name: 'Резерв_1278.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB877');
FS['extraB878'] = {
  name: 'Материал_1279.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB878');
FS['extraB879'] = {
  name: 'Запись_1280.pptx',
  icon: '📊',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB879');
FS['extraB880'] = {
  name: 'Документ_1281.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB880');
FS['extraB881'] = {
  name: 'Отчёт_1282.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB881');
FS['extraB882'] = {
  name: 'Заметка_1283.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB882');
FS['extraB883'] = {
  name: 'Проект_1284.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB883');
FS['extraB884'] = {
  name: 'Презентация_1285.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB884');
FS['extraB885'] = {
  name: 'Таблица_1286.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB885');
FS['extraB886'] = {
  name: 'Фото_1287.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB886');
FS['extraB887'] = {
  name: 'Рисунок_1288.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB887');
FS['extraB888'] = {
  name: 'Трек_1289.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB888');
FS['extraB889'] = {
  name: 'Видео_1290.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB889');
FS['extraB890'] = {
  name: 'Архив_1291.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB890');
FS['extraB891'] = {
  name: 'Программа_1292.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB891');
FS['extraB892'] = {
  name: 'Инструкция_1293.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB892');
FS['extraB893'] = {
  name: 'Список_1294.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB893');
FS['extraB894'] = {
  name: 'Черновик_1295.exe',
  icon: '💿',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB894');
FS['extraB895'] = {
  name: 'Финал_1296.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB895');
FS['extraB896'] = {
  name: 'Копия_1297.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB896');
FS['extraB897'] = {
  name: 'Резерв_1298.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB897');
FS['extraB898'] = {
  name: 'Материал_1299.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB898');
FS['extraB899'] = {
  name: 'Запись_1300.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB899');
FS['extraB900'] = {
  name: 'Документ_1301.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB900');
FS['extraB901'] = {
  name: 'Отчёт_1302.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB901');
FS['extraB902'] = {
  name: 'Заметка_1303.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB902');
FS['extraB903'] = {
  name: 'Проект_1304.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB903');
FS['extraB904'] = {
  name: 'Презентация_1305.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB904');
FS['extraB905'] = {
  name: 'Таблица_1306.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB905');
FS['extraB906'] = {
  name: 'Фото_1307.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB906');
FS['extraB907'] = {
  name: 'Рисунок_1308.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB907');
FS['extraB908'] = {
  name: 'Трек_1309.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB908');
FS['extraB909'] = {
  name: 'Видео_1310.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB909');
FS['extraB910'] = {
  name: 'Архив_1311.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB910');
FS['extraB911'] = {
  name: 'Программа_1312.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB911');
FS['extraB912'] = {
  name: 'Инструкция_1313.txt',
  icon: '📝',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB912');
FS['extraB913'] = {
  name: 'Список_1314.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB913');
FS['extraB914'] = {
  name: 'Черновик_1315.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB914');
FS['extraB915'] = {
  name: 'Финал_1316.mp3',
  icon: '🎵',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB915');
FS['extraB916'] = {
  name: 'Копия_1317.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB916');
FS['extraB917'] = {
  name: 'Резерв_1318.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB917');
FS['extraB918'] = {
  name: 'Материал_1319.docx',
  icon: '📘',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB918');
FS['extraB919'] = {
  name: 'Запись_1320.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB919');
FS['extraB920'] = {
  name: 'Документ_1321.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB920');
FS['extraB921'] = {
  name: 'Отчёт_1322.css',
  icon: '🎨',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB921');
FS['extraB922'] = {
  name: 'Заметка_1323.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB922');
FS['extraB923'] = {
  name: 'Проект_1324.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB923');
FS['extraB924'] = {
  name: 'Презентация_1325.zip',
  icon: '🗜️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB924');
FS['extraB925'] = {
  name: 'Таблица_1326.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB925');
FS['extraB926'] = {
  name: 'Фото_1327.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB926');
FS['extraB927'] = {
  name: 'Рисунок_1328.pptx',
  icon: '📊',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB927');
FS['extraB928'] = {
  name: 'Трек_1329.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB928');
FS['extraB929'] = {
  name: 'Видео_1330.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB929');
FS['extraB930'] = {
  name: 'Архив_1331.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB930');
FS['extraB931'] = {
  name: 'Программа_1332.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB931');
FS['extraB932'] = {
  name: 'Инструкция_1333.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB932');
FS['extraB933'] = {
  name: 'Список_1334.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB933');
FS['extraB934'] = {
  name: 'Черновик_1335.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB934');
FS['extraB935'] = {
  name: 'Финал_1336.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB935');
FS['extraB936'] = {
  name: 'Копия_1337.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB936');
FS['extraB937'] = {
  name: 'Резерв_1338.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB937');
FS['extraB938'] = {
  name: 'Материал_1339.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB938');
FS['extraB939'] = {
  name: 'Запись_1340.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB939');
FS['extraB940'] = {
  name: 'Документ_1341.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB940');
FS['extraB941'] = {
  name: 'Отчёт_1342.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB941');
FS['extraB942'] = {
  name: 'Заметка_1343.exe',
  icon: '💿',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB942');
FS['extraB943'] = {
  name: 'Проект_1344.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB943');
FS['extraB944'] = {
  name: 'Презентация_1345.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB944');
FS['extraB945'] = {
  name: 'Таблица_1346.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB945');
FS['extraB946'] = {
  name: 'Фото_1347.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB946');
FS['extraB947'] = {
  name: 'Рисунок_1348.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB947');
FS['extraB948'] = {
  name: 'Трек_1349.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB948');
FS['extraB949'] = {
  name: 'Видео_1350.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB949');
FS['extraB950'] = {
  name: 'Архив_1351.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB950');
FS['extraB951'] = {
  name: 'Программа_1352.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB951');
FS['extraB952'] = {
  name: 'Инструкция_1353.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB952');
FS['extraB953'] = {
  name: 'Список_1354.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB953');
FS['extraB954'] = {
  name: 'Черновик_1355.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB954');
FS['extraB955'] = {
  name: 'Финал_1356.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB955');
FS['extraB956'] = {
  name: 'Копия_1357.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB956');
FS['extraB957'] = {
  name: 'Резерв_1358.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB957');
FS['extraB958'] = {
  name: 'Материал_1359.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB958');
FS['extraB959'] = {
  name: 'Запись_1360.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB959');
FS['extraB960'] = {
  name: 'Документ_1361.txt',
  icon: '📝',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB960');
FS['extraB961'] = {
  name: 'Отчёт_1362.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB961');
FS['extraB962'] = {
  name: 'Заметка_1363.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB962');
FS['extraB963'] = {
  name: 'Проект_1364.mp3',
  icon: '🎵',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB963');
FS['extraB964'] = {
  name: 'Презентация_1365.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB964');
FS['extraB965'] = {
  name: 'Таблица_1366.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB965');
FS['extraB966'] = {
  name: 'Фото_1367.docx',
  icon: '📘',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB966');
FS['extraB967'] = {
  name: 'Рисунок_1368.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB967');
FS['extraB968'] = {
  name: 'Трек_1369.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB968');
FS['extraB969'] = {
  name: 'Видео_1370.css',
  icon: '🎨',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB969');
FS['extraB970'] = {
  name: 'Архив_1371.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB970');
FS['extraB971'] = {
  name: 'Программа_1372.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB971');
FS['extraB972'] = {
  name: 'Инструкция_1373.zip',
  icon: '🗜️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
};
FS['music'].children.push('extraB972');
FS['extraB973'] = {
  name: 'Список_1374.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB973');
FS['extraB974'] = {
  name: 'Черновик_1375.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB974');
FS['extraB975'] = {
  name: 'Финал_1376.pptx',
  icon: '📊',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB975');
FS['extraB976'] = {
  name: 'Копия_1377.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB976');
FS['extraB977'] = {
  name: 'Резерв_1378.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB977');
FS['extraB978'] = {
  name: 'Материал_1379.png',
  icon: '🖼️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB978');
FS['extraB979'] = {
  name: 'Запись_1380.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB979');
FS['extraB980'] = {
  name: 'Документ_1381.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB980');
FS['extraB981'] = {
  name: 'Отчёт_1382.pdf',
  icon: '📕',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB981');
FS['extraB982'] = {
  name: 'Заметка_1383.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB982');
FS['extraB983'] = {
  name: 'Проект_1384.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB983');
FS['extraB984'] = {
  name: 'Презентация_1385.js',
  icon: '💻',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB984');
FS['extraB985'] = {
  name: 'Таблица_1386.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB985');
FS['extraB986'] = {
  name: 'Фото_1387.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
};
FS['school'].children.push('extraB986');
FS['extraB987'] = {
  name: 'Рисунок_1388.py',
  icon: '🐍',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
};
FS['work'].children.push('extraB987');
FS['extraB988'] = {
  name: 'Трек_1389.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB988');
FS['extraB989'] = {
  name: 'Видео_1390.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB989');
FS['extraB990'] = {
  name: 'Архив_1391.exe',
  icon: '💿',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
};
FS['documents'].children.push('extraB990');
FS['extraB991'] = {
  name: 'Программа_1392.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
};
FS['pictures'].children.push('extraB991');
FS['extraB992'] = {
  name: 'Инструкция_1393.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
};
FS['music'].children.push('extraB992');
FS['extraB993'] = {
  name: 'Список_1394.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
};
FS['downloads'].children.push('extraB993');
FS['extraB994'] = {
  name: 'Черновик_1395.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
};
FS['videos'].children.push('extraB994');
FS['extraB995'] = {
  name: 'Финал_1396.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
};
FS['projects'].children.push('extraB995');
FS['extraB996'] = {
  name: 'Копия_1397.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
};
FS['school'].children.push('extraB996');
FS['extraB997'] = {
  name: 'Резерв_1398.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
};
FS['work'].children.push('extraB997');
FS['extraB998'] = {
  name: 'Материал_1399.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
};
FS['archive'].children.push('extraB998');
FS['extraB999'] = {
  name: 'Запись_1400.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
};
FS['backup'].children.push('extraB999');


/* ---------- Расширенная файловая система, часть 3 (4000 файлов) ---------- */
/* Демонстрация масштаба: 5400+ файлов в Проводнике */
FS['extraC0'] = {
  name: 'Документ_1401.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 1401,
};
FS['documents'].children.push('extraC0');
FS['extraC1'] = {
  name: 'Отчёт_1402.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 1402,
};
FS['pictures'].children.push('extraC1');
FS['extraC2'] = {
  name: 'Заметка_1403.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 1403,
};
FS['music'].children.push('extraC2');
FS['extraC3'] = {
  name: 'Проект_1404.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 1404,
};
FS['downloads'].children.push('extraC3');
FS['extraC4'] = {
  name: 'Презентация_1405.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 1405,
};
FS['videos'].children.push('extraC4');
FS['extraC5'] = {
  name: 'Таблица_1406.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 1406,
};
FS['projects'].children.push('extraC5');
FS['extraC6'] = {
  name: 'Фото_1407.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 1407,
};
FS['school'].children.push('extraC6');
FS['extraC7'] = {
  name: 'Рисунок_1408.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 1408,
};
FS['work'].children.push('extraC7');
FS['extraC8'] = {
  name: 'Трек_1409.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 1409,
};
FS['archive'].children.push('extraC8');
FS['extraC9'] = {
  name: 'Видео_1410.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 1410,
};
FS['backup'].children.push('extraC9');
FS['extraC10'] = {
  name: 'Архив_1411.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 1411,
};
FS['documents'].children.push('extraC10');
FS['extraC11'] = {
  name: 'Программа_1412.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 1412,
};
FS['pictures'].children.push('extraC11');
FS['extraC12'] = {
  name: 'Инструкция_1413.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 1413,
};
FS['music'].children.push('extraC12');
FS['extraC13'] = {
  name: 'Список_1414.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 1414,
};
FS['downloads'].children.push('extraC13');
FS['extraC14'] = {
  name: 'Черновик_1415.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 1415,
};
FS['videos'].children.push('extraC14');
FS['extraC15'] = {
  name: 'Финал_1416.pptx',
  icon: '📊',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 1416,
};
FS['projects'].children.push('extraC15');
FS['extraC16'] = {
  name: 'Копия_1417.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 1417,
};
FS['school'].children.push('extraC16');
FS['extraC17'] = {
  name: 'Резерв_1418.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 1418,
};
FS['work'].children.push('extraC17');
FS['extraC18'] = {
  name: 'Материал_1419.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 1419,
};
FS['archive'].children.push('extraC18');
FS['extraC19'] = {
  name: 'Запись_1420.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 1420,
};
FS['backup'].children.push('extraC19');
FS['extraC20'] = {
  name: 'Данные_1421.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 1421,
};
FS['documents'].children.push('extraC20');
FS['extraC21'] = {
  name: 'Файл_1422.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 1422,
};
FS['pictures'].children.push('extraC21');
FS['extraC22'] = {
  name: 'Элемент_1423.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 1423,
};
FS['music'].children.push('extraC22');
FS['extraC23'] = {
  name: 'Заготовка_1424.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 1424,
};
FS['downloads'].children.push('extraC23');
FS['extraC24'] = {
  name: 'Шаблон_1425.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 1425,
};
FS['videos'].children.push('extraC24');
FS['extraC25'] = {
  name: 'Документ_1426.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 1426,
};
FS['projects'].children.push('extraC25');
FS['extraC26'] = {
  name: 'Отчёт_1427.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 1427,
};
FS['school'].children.push('extraC26');
FS['extraC27'] = {
  name: 'Заметка_1428.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 1428,
};
FS['work'].children.push('extraC27');
FS['extraC28'] = {
  name: 'Проект_1429.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 1429,
};
FS['archive'].children.push('extraC28');
FS['extraC29'] = {
  name: 'Презентация_1430.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 1430,
};
FS['backup'].children.push('extraC29');
FS['extraC30'] = {
  name: 'Таблица_1431.exe',
  icon: '💿',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 1431,
};
FS['documents'].children.push('extraC30');
FS['extraC31'] = {
  name: 'Фото_1432.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 1432,
};
FS['pictures'].children.push('extraC31');
FS['extraC32'] = {
  name: 'Рисунок_1433.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 1433,
};
FS['music'].children.push('extraC32');
FS['extraC33'] = {
  name: 'Трек_1434.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 1434,
};
FS['downloads'].children.push('extraC33');
FS['extraC34'] = {
  name: 'Видео_1435.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 1435,
};
FS['videos'].children.push('extraC34');
FS['extraC35'] = {
  name: 'Архив_1436.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 1436,
};
FS['projects'].children.push('extraC35');
FS['extraC36'] = {
  name: 'Программа_1437.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 1437,
};
FS['school'].children.push('extraC36');
FS['extraC37'] = {
  name: 'Инструкция_1438.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 1438,
};
FS['work'].children.push('extraC37');
FS['extraC38'] = {
  name: 'Список_1439.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 1439,
};
FS['archive'].children.push('extraC38');
FS['extraC39'] = {
  name: 'Черновик_1440.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 1440,
};
FS['backup'].children.push('extraC39');
FS['extraC40'] = {
  name: 'Финал_1441.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 1441,
};
FS['documents'].children.push('extraC40');
FS['extraC41'] = {
  name: 'Копия_1442.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 1442,
};
FS['pictures'].children.push('extraC41');
FS['extraC42'] = {
  name: 'Резерв_1443.html',
  icon: '🌐',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 1443,
};
FS['music'].children.push('extraC42');
FS['extraC43'] = {
  name: 'Материал_1444.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 1444,
};
FS['downloads'].children.push('extraC43');
FS['extraC44'] = {
  name: 'Запись_1445.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 1445,
};
FS['videos'].children.push('extraC44');
FS['extraC45'] = {
  name: 'Данные_1446.md',
  icon: '📝',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 1446,
};
FS['projects'].children.push('extraC45');
FS['extraC46'] = {
  name: 'Файл_1447.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 1447,
};
FS['school'].children.push('extraC46');
FS['extraC47'] = {
  name: 'Элемент_1448.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 1448,
};
FS['work'].children.push('extraC47');
FS['extraC48'] = {
  name: 'Заготовка_1449.txt',
  icon: '📝',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 1449,
};
FS['archive'].children.push('extraC48');
FS['extraC49'] = {
  name: 'Шаблон_1450.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 1450,
};
FS['backup'].children.push('extraC49');
FS['extraC50'] = {
  name: 'Документ_1451.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 1451,
};
FS['documents'].children.push('extraC50');
FS['extraC51'] = {
  name: 'Отчёт_1452.mp3',
  icon: '🎵',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 1452,
};
FS['pictures'].children.push('extraC51');
FS['extraC52'] = {
  name: 'Заметка_1453.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 1453,
};
FS['music'].children.push('extraC52');
FS['extraC53'] = {
  name: 'Проект_1454.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 1454,
};
FS['downloads'].children.push('extraC53');
FS['extraC54'] = {
  name: 'Презентация_1455.docx',
  icon: '📘',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 1455,
};
FS['videos'].children.push('extraC54');
FS['extraC55'] = {
  name: 'Таблица_1456.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 1456,
};
FS['projects'].children.push('extraC55');
FS['extraC56'] = {
  name: 'Фото_1457.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 1457,
};
FS['school'].children.push('extraC56');
FS['extraC57'] = {
  name: 'Рисунок_1458.css',
  icon: '🎨',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 1458,
};
FS['work'].children.push('extraC57');
FS['extraC58'] = {
  name: 'Трек_1459.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 1459,
};
FS['archive'].children.push('extraC58');
FS['extraC59'] = {
  name: 'Видео_1460.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 1460,
};
FS['backup'].children.push('extraC59');
FS['extraC60'] = {
  name: 'Архив_1461.zip',
  icon: '🗜️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 1461,
};
FS['documents'].children.push('extraC60');
FS['extraC61'] = {
  name: 'Программа_1462.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 1462,
};
FS['pictures'].children.push('extraC61');
FS['extraC62'] = {
  name: 'Инструкция_1463.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 1463,
};
FS['music'].children.push('extraC62');
FS['extraC63'] = {
  name: 'Список_1464.pptx',
  icon: '📊',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 1464,
};
FS['downloads'].children.push('extraC63');
FS['extraC64'] = {
  name: 'Черновик_1465.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 1465,
};
FS['videos'].children.push('extraC64');
FS['extraC65'] = {
  name: 'Финал_1466.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 1466,
};
FS['projects'].children.push('extraC65');
FS['extraC66'] = {
  name: 'Копия_1467.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 1467,
};
FS['school'].children.push('extraC66');
FS['extraC67'] = {
  name: 'Резерв_1468.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 1468,
};
FS['work'].children.push('extraC67');
FS['extraC68'] = {
  name: 'Материал_1469.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 1469,
};
FS['archive'].children.push('extraC68');
FS['extraC69'] = {
  name: 'Запись_1470.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 1470,
};
FS['backup'].children.push('extraC69');
FS['extraC70'] = {
  name: 'Данные_1471.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 1471,
};
FS['documents'].children.push('extraC70');
FS['extraC71'] = {
  name: 'Файл_1472.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 1472,
};
FS['pictures'].children.push('extraC71');
FS['extraC72'] = {
  name: 'Элемент_1473.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 1473,
};
FS['music'].children.push('extraC72');
FS['extraC73'] = {
  name: 'Заготовка_1474.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 1474,
};
FS['downloads'].children.push('extraC73');
FS['extraC74'] = {
  name: 'Шаблон_1475.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 1475,
};
FS['videos'].children.push('extraC74');
FS['extraC75'] = {
  name: 'Документ_1476.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 1476,
};
FS['projects'].children.push('extraC75');
FS['extraC76'] = {
  name: 'Отчёт_1477.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 1477,
};
FS['school'].children.push('extraC76');
FS['extraC77'] = {
  name: 'Заметка_1478.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 1478,
};
FS['work'].children.push('extraC77');
FS['extraC78'] = {
  name: 'Проект_1479.exe',
  icon: '💿',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 1479,
};
FS['archive'].children.push('extraC78');
FS['extraC79'] = {
  name: 'Презентация_1480.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 1480,
};
FS['backup'].children.push('extraC79');
FS['extraC80'] = {
  name: 'Таблица_1481.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 1481,
};
FS['documents'].children.push('extraC80');
FS['extraC81'] = {
  name: 'Фото_1482.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 1482,
};
FS['pictures'].children.push('extraC81');
FS['extraC82'] = {
  name: 'Рисунок_1483.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 1483,
};
FS['music'].children.push('extraC82');
FS['extraC83'] = {
  name: 'Трек_1484.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 1484,
};
FS['downloads'].children.push('extraC83');
FS['extraC84'] = {
  name: 'Видео_1485.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 1485,
};
FS['videos'].children.push('extraC84');
FS['extraC85'] = {
  name: 'Архив_1486.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 1486,
};
FS['projects'].children.push('extraC85');
FS['extraC86'] = {
  name: 'Программа_1487.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 1487,
};
FS['school'].children.push('extraC86');
FS['extraC87'] = {
  name: 'Инструкция_1488.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 1488,
};
FS['work'].children.push('extraC87');
FS['extraC88'] = {
  name: 'Список_1489.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 1489,
};
FS['archive'].children.push('extraC88');
FS['extraC89'] = {
  name: 'Черновик_1490.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 1490,
};
FS['backup'].children.push('extraC89');
FS['extraC90'] = {
  name: 'Финал_1491.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 1491,
};
FS['documents'].children.push('extraC90');
FS['extraC91'] = {
  name: 'Копия_1492.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 1492,
};
FS['pictures'].children.push('extraC91');
FS['extraC92'] = {
  name: 'Резерв_1493.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 1493,
};
FS['music'].children.push('extraC92');
FS['extraC93'] = {
  name: 'Материал_1494.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 1494,
};
FS['downloads'].children.push('extraC93');
FS['extraC94'] = {
  name: 'Запись_1495.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 1495,
};
FS['videos'].children.push('extraC94');
FS['extraC95'] = {
  name: 'Данные_1496.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 1496,
};
FS['projects'].children.push('extraC95');
FS['extraC96'] = {
  name: 'Файл_1497.txt',
  icon: '📝',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 1497,
};
FS['school'].children.push('extraC96');
FS['extraC97'] = {
  name: 'Элемент_1498.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 1498,
};
FS['work'].children.push('extraC97');
FS['extraC98'] = {
  name: 'Заготовка_1499.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 1499,
};
FS['archive'].children.push('extraC98');
FS['extraC99'] = {
  name: 'Шаблон_1500.mp3',
  icon: '🎵',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 1500,
};
FS['backup'].children.push('extraC99');
FS['extraC100'] = {
  name: 'Документ_1501.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 1501,
};
FS['documents'].children.push('extraC100');
FS['extraC101'] = {
  name: 'Отчёт_1502.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 1502,
};
FS['pictures'].children.push('extraC101');
FS['extraC102'] = {
  name: 'Заметка_1503.docx',
  icon: '📘',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 1503,
};
FS['music'].children.push('extraC102');
FS['extraC103'] = {
  name: 'Проект_1504.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 1504,
};
FS['downloads'].children.push('extraC103');
FS['extraC104'] = {
  name: 'Презентация_1505.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 1505,
};
FS['videos'].children.push('extraC104');
FS['extraC105'] = {
  name: 'Таблица_1506.css',
  icon: '🎨',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 1506,
};
FS['projects'].children.push('extraC105');
FS['extraC106'] = {
  name: 'Фото_1507.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 1507,
};
FS['school'].children.push('extraC106');
FS['extraC107'] = {
  name: 'Рисунок_1508.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 1508,
};
FS['work'].children.push('extraC107');
FS['extraC108'] = {
  name: 'Трек_1509.zip',
  icon: '🗜️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 1509,
};
FS['archive'].children.push('extraC108');
FS['extraC109'] = {
  name: 'Видео_1510.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 1510,
};
FS['backup'].children.push('extraC109');
FS['extraC110'] = {
  name: 'Архив_1511.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 1511,
};
FS['documents'].children.push('extraC110');
FS['extraC111'] = {
  name: 'Программа_1512.pptx',
  icon: '📊',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 1512,
};
FS['pictures'].children.push('extraC111');
FS['extraC112'] = {
  name: 'Инструкция_1513.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 1513,
};
FS['music'].children.push('extraC112');
FS['extraC113'] = {
  name: 'Список_1514.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 1514,
};
FS['downloads'].children.push('extraC113');
FS['extraC114'] = {
  name: 'Черновик_1515.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 1515,
};
FS['videos'].children.push('extraC114');
FS['extraC115'] = {
  name: 'Финал_1516.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 1516,
};
FS['projects'].children.push('extraC115');
FS['extraC116'] = {
  name: 'Копия_1517.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 1517,
};
FS['school'].children.push('extraC116');
FS['extraC117'] = {
  name: 'Резерв_1518.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 1518,
};
FS['work'].children.push('extraC117');
FS['extraC118'] = {
  name: 'Материал_1519.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 1519,
};
FS['archive'].children.push('extraC118');
FS['extraC119'] = {
  name: 'Запись_1520.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 1520,
};
FS['backup'].children.push('extraC119');
FS['extraC120'] = {
  name: 'Данные_1521.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 1521,
};
FS['documents'].children.push('extraC120');
FS['extraC121'] = {
  name: 'Файл_1522.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 1522,
};
FS['pictures'].children.push('extraC121');
FS['extraC122'] = {
  name: 'Элемент_1523.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 1523,
};
FS['music'].children.push('extraC122');
FS['extraC123'] = {
  name: 'Заготовка_1524.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 1524,
};
FS['downloads'].children.push('extraC123');
FS['extraC124'] = {
  name: 'Шаблон_1525.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 1525,
};
FS['videos'].children.push('extraC124');
FS['extraC125'] = {
  name: 'Документ_1526.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 1526,
};
FS['projects'].children.push('extraC125');
FS['extraC126'] = {
  name: 'Отчёт_1527.exe',
  icon: '💿',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 1527,
};
FS['school'].children.push('extraC126');
FS['extraC127'] = {
  name: 'Заметка_1528.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 1528,
};
FS['work'].children.push('extraC127');
FS['extraC128'] = {
  name: 'Проект_1529.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 1529,
};
FS['archive'].children.push('extraC128');
FS['extraC129'] = {
  name: 'Презентация_1530.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 1530,
};
FS['backup'].children.push('extraC129');
FS['extraC130'] = {
  name: 'Таблица_1531.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 1531,
};
FS['documents'].children.push('extraC130');
FS['extraC131'] = {
  name: 'Фото_1532.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 1532,
};
FS['pictures'].children.push('extraC131');
FS['extraC132'] = {
  name: 'Рисунок_1533.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 1533,
};
FS['music'].children.push('extraC132');
FS['extraC133'] = {
  name: 'Трек_1534.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 1534,
};
FS['downloads'].children.push('extraC133');
FS['extraC134'] = {
  name: 'Видео_1535.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 1535,
};
FS['videos'].children.push('extraC134');
FS['extraC135'] = {
  name: 'Архив_1536.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 1536,
};
FS['projects'].children.push('extraC135');
FS['extraC136'] = {
  name: 'Программа_1537.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 1537,
};
FS['school'].children.push('extraC136');
FS['extraC137'] = {
  name: 'Инструкция_1538.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 1538,
};
FS['work'].children.push('extraC137');
FS['extraC138'] = {
  name: 'Список_1539.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 1539,
};
FS['archive'].children.push('extraC138');
FS['extraC139'] = {
  name: 'Черновик_1540.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 1540,
};
FS['backup'].children.push('extraC139');
FS['extraC140'] = {
  name: 'Финал_1541.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 1541,
};
FS['documents'].children.push('extraC140');
FS['extraC141'] = {
  name: 'Копия_1542.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 1542,
};
FS['pictures'].children.push('extraC141');
FS['extraC142'] = {
  name: 'Резерв_1543.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 1543,
};
FS['music'].children.push('extraC142');
FS['extraC143'] = {
  name: 'Материал_1544.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 1544,
};
FS['downloads'].children.push('extraC143');
FS['extraC144'] = {
  name: 'Запись_1545.txt',
  icon: '📝',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 1545,
};
FS['videos'].children.push('extraC144');
FS['extraC145'] = {
  name: 'Данные_1546.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 1546,
};
FS['projects'].children.push('extraC145');
FS['extraC146'] = {
  name: 'Файл_1547.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 1547,
};
FS['school'].children.push('extraC146');
FS['extraC147'] = {
  name: 'Элемент_1548.mp3',
  icon: '🎵',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 1548,
};
FS['work'].children.push('extraC147');
FS['extraC148'] = {
  name: 'Заготовка_1549.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 1549,
};
FS['archive'].children.push('extraC148');
FS['extraC149'] = {
  name: 'Шаблон_1550.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 1550,
};
FS['backup'].children.push('extraC149');
FS['extraC150'] = {
  name: 'Документ_1551.docx',
  icon: '📘',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 1551,
};
FS['documents'].children.push('extraC150');
FS['extraC151'] = {
  name: 'Отчёт_1552.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 1552,
};
FS['pictures'].children.push('extraC151');
FS['extraC152'] = {
  name: 'Заметка_1553.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 1553,
};
FS['music'].children.push('extraC152');
FS['extraC153'] = {
  name: 'Проект_1554.css',
  icon: '🎨',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 1554,
};
FS['downloads'].children.push('extraC153');
FS['extraC154'] = {
  name: 'Презентация_1555.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 1555,
};
FS['videos'].children.push('extraC154');
FS['extraC155'] = {
  name: 'Таблица_1556.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 1556,
};
FS['projects'].children.push('extraC155');
FS['extraC156'] = {
  name: 'Фото_1557.zip',
  icon: '🗜️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 1557,
};
FS['school'].children.push('extraC156');
FS['extraC157'] = {
  name: 'Рисунок_1558.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 1558,
};
FS['work'].children.push('extraC157');
FS['extraC158'] = {
  name: 'Трек_1559.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 1559,
};
FS['archive'].children.push('extraC158');
FS['extraC159'] = {
  name: 'Видео_1560.pptx',
  icon: '📊',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 1560,
};
FS['backup'].children.push('extraC159');
FS['extraC160'] = {
  name: 'Архив_1561.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 1561,
};
FS['documents'].children.push('extraC160');
FS['extraC161'] = {
  name: 'Программа_1562.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 1562,
};
FS['pictures'].children.push('extraC161');
FS['extraC162'] = {
  name: 'Инструкция_1563.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 1563,
};
FS['music'].children.push('extraC162');
FS['extraC163'] = {
  name: 'Список_1564.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 1564,
};
FS['downloads'].children.push('extraC163');
FS['extraC164'] = {
  name: 'Черновик_1565.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 1565,
};
FS['videos'].children.push('extraC164');
FS['extraC165'] = {
  name: 'Финал_1566.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 1566,
};
FS['projects'].children.push('extraC165');
FS['extraC166'] = {
  name: 'Копия_1567.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 1567,
};
FS['school'].children.push('extraC166');
FS['extraC167'] = {
  name: 'Резерв_1568.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 1568,
};
FS['work'].children.push('extraC167');
FS['extraC168'] = {
  name: 'Материал_1569.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 1569,
};
FS['archive'].children.push('extraC168');
FS['extraC169'] = {
  name: 'Запись_1570.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 1570,
};
FS['backup'].children.push('extraC169');
FS['extraC170'] = {
  name: 'Данные_1571.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 1571,
};
FS['documents'].children.push('extraC170');
FS['extraC171'] = {
  name: 'Файл_1572.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 1572,
};
FS['pictures'].children.push('extraC171');
FS['extraC172'] = {
  name: 'Элемент_1573.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 1573,
};
FS['music'].children.push('extraC172');
FS['extraC173'] = {
  name: 'Заготовка_1574.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 1574,
};
FS['downloads'].children.push('extraC173');
FS['extraC174'] = {
  name: 'Шаблон_1575.exe',
  icon: '💿',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 1575,
};
FS['videos'].children.push('extraC174');
FS['extraC175'] = {
  name: 'Документ_1576.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 1576,
};
FS['projects'].children.push('extraC175');
FS['extraC176'] = {
  name: 'Отчёт_1577.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 1577,
};
FS['school'].children.push('extraC176');
FS['extraC177'] = {
  name: 'Заметка_1578.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 1578,
};
FS['work'].children.push('extraC177');
FS['extraC178'] = {
  name: 'Проект_1579.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 1579,
};
FS['archive'].children.push('extraC178');
FS['extraC179'] = {
  name: 'Презентация_1580.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 1580,
};
FS['backup'].children.push('extraC179');
FS['extraC180'] = {
  name: 'Таблица_1581.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 1581,
};
FS['documents'].children.push('extraC180');
FS['extraC181'] = {
  name: 'Фото_1582.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 1582,
};
FS['pictures'].children.push('extraC181');
FS['extraC182'] = {
  name: 'Рисунок_1583.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 1583,
};
FS['music'].children.push('extraC182');
FS['extraC183'] = {
  name: 'Трек_1584.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 1584,
};
FS['downloads'].children.push('extraC183');
FS['extraC184'] = {
  name: 'Видео_1585.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 1585,
};
FS['videos'].children.push('extraC184');
FS['extraC185'] = {
  name: 'Архив_1586.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 1586,
};
FS['projects'].children.push('extraC185');
FS['extraC186'] = {
  name: 'Программа_1587.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 1587,
};
FS['school'].children.push('extraC186');
FS['extraC187'] = {
  name: 'Инструкция_1588.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 1588,
};
FS['work'].children.push('extraC187');
FS['extraC188'] = {
  name: 'Список_1589.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 1589,
};
FS['archive'].children.push('extraC188');
FS['extraC189'] = {
  name: 'Черновик_1590.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 1590,
};
FS['backup'].children.push('extraC189');
FS['extraC190'] = {
  name: 'Финал_1591.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 1591,
};
FS['documents'].children.push('extraC190');
FS['extraC191'] = {
  name: 'Копия_1592.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 1592,
};
FS['pictures'].children.push('extraC191');
FS['extraC192'] = {
  name: 'Резерв_1593.txt',
  icon: '📝',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 1593,
};
FS['music'].children.push('extraC192');
FS['extraC193'] = {
  name: 'Материал_1594.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 1594,
};
FS['downloads'].children.push('extraC193');
FS['extraC194'] = {
  name: 'Запись_1595.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 1595,
};
FS['videos'].children.push('extraC194');
FS['extraC195'] = {
  name: 'Данные_1596.mp3',
  icon: '🎵',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 1596,
};
FS['projects'].children.push('extraC195');
FS['extraC196'] = {
  name: 'Файл_1597.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 1597,
};
FS['school'].children.push('extraC196');
FS['extraC197'] = {
  name: 'Элемент_1598.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 1598,
};
FS['work'].children.push('extraC197');
FS['extraC198'] = {
  name: 'Заготовка_1599.docx',
  icon: '📘',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 1599,
};
FS['archive'].children.push('extraC198');
FS['extraC199'] = {
  name: 'Шаблон_1600.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 1600,
};
FS['backup'].children.push('extraC199');
FS['extraC200'] = {
  name: 'Документ_1601.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 1601,
};
FS['documents'].children.push('extraC200');
FS['extraC201'] = {
  name: 'Отчёт_1602.css',
  icon: '🎨',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 1602,
};
FS['pictures'].children.push('extraC201');
FS['extraC202'] = {
  name: 'Заметка_1603.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 1603,
};
FS['music'].children.push('extraC202');
FS['extraC203'] = {
  name: 'Проект_1604.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 1604,
};
FS['downloads'].children.push('extraC203');
FS['extraC204'] = {
  name: 'Презентация_1605.zip',
  icon: '🗜️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 1605,
};
FS['videos'].children.push('extraC204');
FS['extraC205'] = {
  name: 'Таблица_1606.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 1606,
};
FS['projects'].children.push('extraC205');
FS['extraC206'] = {
  name: 'Фото_1607.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 1607,
};
FS['school'].children.push('extraC206');
FS['extraC207'] = {
  name: 'Рисунок_1608.pptx',
  icon: '📊',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 1608,
};
FS['work'].children.push('extraC207');
FS['extraC208'] = {
  name: 'Трек_1609.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 1609,
};
FS['archive'].children.push('extraC208');
FS['extraC209'] = {
  name: 'Видео_1610.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 1610,
};
FS['backup'].children.push('extraC209');
FS['extraC210'] = {
  name: 'Архив_1611.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 1611,
};
FS['documents'].children.push('extraC210');
FS['extraC211'] = {
  name: 'Программа_1612.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 1612,
};
FS['pictures'].children.push('extraC211');
FS['extraC212'] = {
  name: 'Инструкция_1613.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 1613,
};
FS['music'].children.push('extraC212');
FS['extraC213'] = {
  name: 'Список_1614.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 1614,
};
FS['downloads'].children.push('extraC213');
FS['extraC214'] = {
  name: 'Черновик_1615.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 1615,
};
FS['videos'].children.push('extraC214');
FS['extraC215'] = {
  name: 'Финал_1616.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 1616,
};
FS['projects'].children.push('extraC215');
FS['extraC216'] = {
  name: 'Копия_1617.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 1617,
};
FS['school'].children.push('extraC216');
FS['extraC217'] = {
  name: 'Резерв_1618.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 1618,
};
FS['work'].children.push('extraC217');
FS['extraC218'] = {
  name: 'Материал_1619.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 1619,
};
FS['archive'].children.push('extraC218');
FS['extraC219'] = {
  name: 'Запись_1620.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 1620,
};
FS['backup'].children.push('extraC219');
FS['extraC220'] = {
  name: 'Данные_1621.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 1621,
};
FS['documents'].children.push('extraC220');
FS['extraC221'] = {
  name: 'Файл_1622.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 1622,
};
FS['pictures'].children.push('extraC221');
FS['extraC222'] = {
  name: 'Элемент_1623.exe',
  icon: '💿',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 1623,
};
FS['music'].children.push('extraC222');
FS['extraC223'] = {
  name: 'Заготовка_1624.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 1624,
};
FS['downloads'].children.push('extraC223');
FS['extraC224'] = {
  name: 'Шаблон_1625.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 1625,
};
FS['videos'].children.push('extraC224');
FS['extraC225'] = {
  name: 'Документ_1626.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 1626,
};
FS['projects'].children.push('extraC225');
FS['extraC226'] = {
  name: 'Отчёт_1627.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 1627,
};
FS['school'].children.push('extraC226');
FS['extraC227'] = {
  name: 'Заметка_1628.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 1628,
};
FS['work'].children.push('extraC227');
FS['extraC228'] = {
  name: 'Проект_1629.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 1629,
};
FS['archive'].children.push('extraC228');
FS['extraC229'] = {
  name: 'Презентация_1630.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 1630,
};
FS['backup'].children.push('extraC229');
FS['extraC230'] = {
  name: 'Таблица_1631.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 1631,
};
FS['documents'].children.push('extraC230');
FS['extraC231'] = {
  name: 'Фото_1632.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 1632,
};
FS['pictures'].children.push('extraC231');
FS['extraC232'] = {
  name: 'Рисунок_1633.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 1633,
};
FS['music'].children.push('extraC232');
FS['extraC233'] = {
  name: 'Трек_1634.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 1634,
};
FS['downloads'].children.push('extraC233');
FS['extraC234'] = {
  name: 'Видео_1635.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 1635,
};
FS['videos'].children.push('extraC234');
FS['extraC235'] = {
  name: 'Архив_1636.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 1636,
};
FS['projects'].children.push('extraC235');
FS['extraC236'] = {
  name: 'Программа_1637.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 1637,
};
FS['school'].children.push('extraC236');
FS['extraC237'] = {
  name: 'Инструкция_1638.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 1638,
};
FS['work'].children.push('extraC237');
FS['extraC238'] = {
  name: 'Список_1639.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 1639,
};
FS['archive'].children.push('extraC238');
FS['extraC239'] = {
  name: 'Черновик_1640.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 1640,
};
FS['backup'].children.push('extraC239');
FS['extraC240'] = {
  name: 'Финал_1641.txt',
  icon: '📝',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 1641,
};
FS['documents'].children.push('extraC240');
FS['extraC241'] = {
  name: 'Копия_1642.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 1642,
};
FS['pictures'].children.push('extraC241');
FS['extraC242'] = {
  name: 'Резерв_1643.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 1643,
};
FS['music'].children.push('extraC242');
FS['extraC243'] = {
  name: 'Материал_1644.mp3',
  icon: '🎵',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 1644,
};
FS['downloads'].children.push('extraC243');
FS['extraC244'] = {
  name: 'Запись_1645.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 1645,
};
FS['videos'].children.push('extraC244');
FS['extraC245'] = {
  name: 'Данные_1646.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 1646,
};
FS['projects'].children.push('extraC245');
FS['extraC246'] = {
  name: 'Файл_1647.docx',
  icon: '📘',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 1647,
};
FS['school'].children.push('extraC246');
FS['extraC247'] = {
  name: 'Элемент_1648.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 1648,
};
FS['work'].children.push('extraC247');
FS['extraC248'] = {
  name: 'Заготовка_1649.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 1649,
};
FS['archive'].children.push('extraC248');
FS['extraC249'] = {
  name: 'Шаблон_1650.css',
  icon: '🎨',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 1650,
};
FS['backup'].children.push('extraC249');
FS['extraC250'] = {
  name: 'Документ_1651.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 1651,
};
FS['documents'].children.push('extraC250');
FS['extraC251'] = {
  name: 'Отчёт_1652.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 1652,
};
FS['pictures'].children.push('extraC251');
FS['extraC252'] = {
  name: 'Заметка_1653.zip',
  icon: '🗜️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 1653,
};
FS['music'].children.push('extraC252');
FS['extraC253'] = {
  name: 'Проект_1654.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 1654,
};
FS['downloads'].children.push('extraC253');
FS['extraC254'] = {
  name: 'Презентация_1655.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 1655,
};
FS['videos'].children.push('extraC254');
FS['extraC255'] = {
  name: 'Таблица_1656.pptx',
  icon: '📊',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 1656,
};
FS['projects'].children.push('extraC255');
FS['extraC256'] = {
  name: 'Фото_1657.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 1657,
};
FS['school'].children.push('extraC256');
FS['extraC257'] = {
  name: 'Рисунок_1658.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 1658,
};
FS['work'].children.push('extraC257');
FS['extraC258'] = {
  name: 'Трек_1659.png',
  icon: '🖼️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 1659,
};
FS['archive'].children.push('extraC258');
FS['extraC259'] = {
  name: 'Видео_1660.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 1660,
};
FS['backup'].children.push('extraC259');
FS['extraC260'] = {
  name: 'Архив_1661.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 1661,
};
FS['documents'].children.push('extraC260');
FS['extraC261'] = {
  name: 'Программа_1662.pdf',
  icon: '📕',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 1662,
};
FS['pictures'].children.push('extraC261');
FS['extraC262'] = {
  name: 'Инструкция_1663.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 1663,
};
FS['music'].children.push('extraC262');
FS['extraC263'] = {
  name: 'Список_1664.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 1664,
};
FS['downloads'].children.push('extraC263');
FS['extraC264'] = {
  name: 'Черновик_1665.js',
  icon: '💻',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 1665,
};
FS['videos'].children.push('extraC264');
FS['extraC265'] = {
  name: 'Финал_1666.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 1666,
};
FS['projects'].children.push('extraC265');
FS['extraC266'] = {
  name: 'Копия_1667.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 1667,
};
FS['school'].children.push('extraC266');
FS['extraC267'] = {
  name: 'Резерв_1668.py',
  icon: '🐍',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 1668,
};
FS['work'].children.push('extraC267');
FS['extraC268'] = {
  name: 'Материал_1669.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 1669,
};
FS['archive'].children.push('extraC268');
FS['extraC269'] = {
  name: 'Запись_1670.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 1670,
};
FS['backup'].children.push('extraC269');
FS['extraC270'] = {
  name: 'Данные_1671.exe',
  icon: '💿',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 1671,
};
FS['documents'].children.push('extraC270');
FS['extraC271'] = {
  name: 'Файл_1672.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 1672,
};
FS['pictures'].children.push('extraC271');
FS['extraC272'] = {
  name: 'Элемент_1673.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 1673,
};
FS['music'].children.push('extraC272');
FS['extraC273'] = {
  name: 'Заготовка_1674.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 1674,
};
FS['downloads'].children.push('extraC273');
FS['extraC274'] = {
  name: 'Шаблон_1675.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 1675,
};
FS['videos'].children.push('extraC274');
FS['extraC275'] = {
  name: 'Документ_1676.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 1676,
};
FS['projects'].children.push('extraC275');
FS['extraC276'] = {
  name: 'Отчёт_1677.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 1677,
};
FS['school'].children.push('extraC276');
FS['extraC277'] = {
  name: 'Заметка_1678.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 1678,
};
FS['work'].children.push('extraC277');
FS['extraC278'] = {
  name: 'Проект_1679.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 1679,
};
FS['archive'].children.push('extraC278');
FS['extraC279'] = {
  name: 'Презентация_1680.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 1680,
};
FS['backup'].children.push('extraC279');
FS['extraC280'] = {
  name: 'Таблица_1681.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 1681,
};
FS['documents'].children.push('extraC280');
FS['extraC281'] = {
  name: 'Фото_1682.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 1682,
};
FS['pictures'].children.push('extraC281');
FS['extraC282'] = {
  name: 'Рисунок_1683.html',
  icon: '🌐',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 1683,
};
FS['music'].children.push('extraC282');
FS['extraC283'] = {
  name: 'Трек_1684.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 1684,
};
FS['downloads'].children.push('extraC283');
FS['extraC284'] = {
  name: 'Видео_1685.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 1685,
};
FS['videos'].children.push('extraC284');
FS['extraC285'] = {
  name: 'Архив_1686.md',
  icon: '📝',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 1686,
};
FS['projects'].children.push('extraC285');
FS['extraC286'] = {
  name: 'Программа_1687.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 1687,
};
FS['school'].children.push('extraC286');
FS['extraC287'] = {
  name: 'Инструкция_1688.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 1688,
};
FS['work'].children.push('extraC287');
FS['extraC288'] = {
  name: 'Список_1689.txt',
  icon: '📝',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 1689,
};
FS['archive'].children.push('extraC288');
FS['extraC289'] = {
  name: 'Черновик_1690.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 1690,
};
FS['backup'].children.push('extraC289');
FS['extraC290'] = {
  name: 'Финал_1691.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 1691,
};
FS['documents'].children.push('extraC290');
FS['extraC291'] = {
  name: 'Копия_1692.mp3',
  icon: '🎵',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 1692,
};
FS['pictures'].children.push('extraC291');
FS['extraC292'] = {
  name: 'Резерв_1693.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 1693,
};
FS['music'].children.push('extraC292');
FS['extraC293'] = {
  name: 'Материал_1694.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 1694,
};
FS['downloads'].children.push('extraC293');
FS['extraC294'] = {
  name: 'Запись_1695.docx',
  icon: '📘',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 1695,
};
FS['videos'].children.push('extraC294');
FS['extraC295'] = {
  name: 'Данные_1696.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 1696,
};
FS['projects'].children.push('extraC295');
FS['extraC296'] = {
  name: 'Файл_1697.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 1697,
};
FS['school'].children.push('extraC296');
FS['extraC297'] = {
  name: 'Элемент_1698.css',
  icon: '🎨',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 1698,
};
FS['work'].children.push('extraC297');
FS['extraC298'] = {
  name: 'Заготовка_1699.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 1699,
};
FS['archive'].children.push('extraC298');
FS['extraC299'] = {
  name: 'Шаблон_1700.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 1700,
};
FS['backup'].children.push('extraC299');
FS['extraC300'] = {
  name: 'Документ_1701.zip',
  icon: '🗜️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 1701,
};
FS['documents'].children.push('extraC300');
FS['extraC301'] = {
  name: 'Отчёт_1702.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 1702,
};
FS['pictures'].children.push('extraC301');
FS['extraC302'] = {
  name: 'Заметка_1703.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 1703,
};
FS['music'].children.push('extraC302');
FS['extraC303'] = {
  name: 'Проект_1704.pptx',
  icon: '📊',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 1704,
};
FS['downloads'].children.push('extraC303');
FS['extraC304'] = {
  name: 'Презентация_1705.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 1705,
};
FS['videos'].children.push('extraC304');
FS['extraC305'] = {
  name: 'Таблица_1706.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 1706,
};
FS['projects'].children.push('extraC305');
FS['extraC306'] = {
  name: 'Фото_1707.png',
  icon: '🖼️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 1707,
};
FS['school'].children.push('extraC306');
FS['extraC307'] = {
  name: 'Рисунок_1708.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 1708,
};
FS['work'].children.push('extraC307');
FS['extraC308'] = {
  name: 'Трек_1709.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 1709,
};
FS['archive'].children.push('extraC308');
FS['extraC309'] = {
  name: 'Видео_1710.pdf',
  icon: '📕',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 1710,
};
FS['backup'].children.push('extraC309');
FS['extraC310'] = {
  name: 'Архив_1711.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 1711,
};
FS['documents'].children.push('extraC310');
FS['extraC311'] = {
  name: 'Программа_1712.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 1712,
};
FS['pictures'].children.push('extraC311');
FS['extraC312'] = {
  name: 'Инструкция_1713.js',
  icon: '💻',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 1713,
};
FS['music'].children.push('extraC312');
FS['extraC313'] = {
  name: 'Список_1714.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 1714,
};
FS['downloads'].children.push('extraC313');
FS['extraC314'] = {
  name: 'Черновик_1715.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 1715,
};
FS['videos'].children.push('extraC314');
FS['extraC315'] = {
  name: 'Финал_1716.py',
  icon: '🐍',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 1716,
};
FS['projects'].children.push('extraC315');
FS['extraC316'] = {
  name: 'Копия_1717.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 1717,
};
FS['school'].children.push('extraC316');
FS['extraC317'] = {
  name: 'Резерв_1718.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 1718,
};
FS['work'].children.push('extraC317');
FS['extraC318'] = {
  name: 'Материал_1719.exe',
  icon: '💿',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 1719,
};
FS['archive'].children.push('extraC318');
FS['extraC319'] = {
  name: 'Запись_1720.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 1720,
};
FS['backup'].children.push('extraC319');
FS['extraC320'] = {
  name: 'Данные_1721.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 1721,
};
FS['documents'].children.push('extraC320');
FS['extraC321'] = {
  name: 'Файл_1722.jpg',
  icon: '🖼️',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 1722,
};
FS['pictures'].children.push('extraC321');
FS['extraC322'] = {
  name: 'Элемент_1723.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 1723,
};
FS['music'].children.push('extraC322');
FS['extraC323'] = {
  name: 'Заготовка_1724.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 1724,
};
FS['downloads'].children.push('extraC323');
FS['extraC324'] = {
  name: 'Шаблон_1725.mp4',
  icon: '🎬',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 1725,
};
FS['videos'].children.push('extraC324');
FS['extraC325'] = {
  name: 'Документ_1726.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 1726,
};
FS['projects'].children.push('extraC325');
FS['extraC326'] = {
  name: 'Отчёт_1727.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 1727,
};
FS['school'].children.push('extraC326');
FS['extraC327'] = {
  name: 'Заметка_1728.xlsx',
  icon: '📗',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 1728,
};
FS['work'].children.push('extraC327');
FS['extraC328'] = {
  name: 'Проект_1729.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 1729,
};
FS['archive'].children.push('extraC328');
FS['extraC329'] = {
  name: 'Презентация_1730.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 1730,
};
FS['backup'].children.push('extraC329');
FS['extraC330'] = {
  name: 'Таблица_1731.html',
  icon: '🌐',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 1731,
};
FS['documents'].children.push('extraC330');
FS['extraC331'] = {
  name: 'Фото_1732.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 1732,
};
FS['pictures'].children.push('extraC331');
FS['extraC332'] = {
  name: 'Рисунок_1733.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 1733,
};
FS['music'].children.push('extraC332');
FS['extraC333'] = {
  name: 'Трек_1734.md',
  icon: '📝',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 1734,
};
FS['downloads'].children.push('extraC333');
FS['extraC334'] = {
  name: 'Видео_1735.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 1735,
};
FS['videos'].children.push('extraC334');
FS['extraC335'] = {
  name: 'Архив_1736.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 1736,
};
FS['projects'].children.push('extraC335');
FS['extraC336'] = {
  name: 'Программа_1737.txt',
  icon: '📝',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 1737,
};
FS['school'].children.push('extraC336');
FS['extraC337'] = {
  name: 'Инструкция_1738.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 1738,
};
FS['work'].children.push('extraC337');
FS['extraC338'] = {
  name: 'Список_1739.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 1739,
};
FS['archive'].children.push('extraC338');
FS['extraC339'] = {
  name: 'Черновик_1740.mp3',
  icon: '🎵',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 1740,
};
FS['backup'].children.push('extraC339');
FS['extraC340'] = {
  name: 'Финал_1741.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 1741,
};
FS['documents'].children.push('extraC340');
FS['extraC341'] = {
  name: 'Копия_1742.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 1742,
};
FS['pictures'].children.push('extraC341');
FS['extraC342'] = {
  name: 'Резерв_1743.docx',
  icon: '📘',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 1743,
};
FS['music'].children.push('extraC342');
FS['extraC343'] = {
  name: 'Материал_1744.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 1744,
};
FS['downloads'].children.push('extraC343');
FS['extraC344'] = {
  name: 'Запись_1745.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 1745,
};
FS['videos'].children.push('extraC344');
FS['extraC345'] = {
  name: 'Данные_1746.css',
  icon: '🎨',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 1746,
};
FS['projects'].children.push('extraC345');
FS['extraC346'] = {
  name: 'Файл_1747.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 1747,
};
FS['school'].children.push('extraC346');
FS['extraC347'] = {
  name: 'Элемент_1748.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 1748,
};
FS['work'].children.push('extraC347');
FS['extraC348'] = {
  name: 'Заготовка_1749.zip',
  icon: '🗜️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 1749,
};
FS['archive'].children.push('extraC348');
FS['extraC349'] = {
  name: 'Шаблон_1750.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 1750,
};
FS['backup'].children.push('extraC349');
FS['extraC350'] = {
  name: 'Документ_1751.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 1751,
};
FS['documents'].children.push('extraC350');
FS['extraC351'] = {
  name: 'Отчёт_1752.pptx',
  icon: '📊',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 1752,
};
FS['pictures'].children.push('extraC351');
FS['extraC352'] = {
  name: 'Заметка_1753.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 1753,
};
FS['music'].children.push('extraC352');
FS['extraC353'] = {
  name: 'Проект_1754.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 1754,
};
FS['downloads'].children.push('extraC353');
FS['extraC354'] = {
  name: 'Презентация_1755.png',
  icon: '🖼️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 1755,
};
FS['videos'].children.push('extraC354');
FS['extraC355'] = {
  name: 'Таблица_1756.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 1756,
};
FS['projects'].children.push('extraC355');
FS['extraC356'] = {
  name: 'Фото_1757.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 1757,
};
FS['school'].children.push('extraC356');
FS['extraC357'] = {
  name: 'Рисунок_1758.pdf',
  icon: '📕',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 1758,
};
FS['work'].children.push('extraC357');
FS['extraC358'] = {
  name: 'Трек_1759.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 1759,
};
FS['archive'].children.push('extraC358');
FS['extraC359'] = {
  name: 'Видео_1760.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 1760,
};
FS['backup'].children.push('extraC359');
FS['extraC360'] = {
  name: 'Архив_1761.js',
  icon: '💻',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 1761,
};
FS['documents'].children.push('extraC360');
FS['extraC361'] = {
  name: 'Программа_1762.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 1762,
};
FS['pictures'].children.push('extraC361');
FS['extraC362'] = {
  name: 'Инструкция_1763.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 1763,
};
FS['music'].children.push('extraC362');
FS['extraC363'] = {
  name: 'Список_1764.py',
  icon: '🐍',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 1764,
};
FS['downloads'].children.push('extraC363');
FS['extraC364'] = {
  name: 'Черновик_1765.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 1765,
};
FS['videos'].children.push('extraC364');
FS['extraC365'] = {
  name: 'Финал_1766.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 1766,
};
FS['projects'].children.push('extraC365');
FS['extraC366'] = {
  name: 'Копия_1767.exe',
  icon: '💿',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 1767,
};
FS['school'].children.push('extraC366');
FS['extraC367'] = {
  name: 'Резерв_1768.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 1768,
};
FS['work'].children.push('extraC367');
FS['extraC368'] = {
  name: 'Материал_1769.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 1769,
};
FS['archive'].children.push('extraC368');
FS['extraC369'] = {
  name: 'Запись_1770.jpg',
  icon: '🖼️',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 1770,
};
FS['backup'].children.push('extraC369');
FS['extraC370'] = {
  name: 'Данные_1771.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 1771,
};
FS['documents'].children.push('extraC370');
FS['extraC371'] = {
  name: 'Файл_1772.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 1772,
};
FS['pictures'].children.push('extraC371');
FS['extraC372'] = {
  name: 'Элемент_1773.mp4',
  icon: '🎬',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 1773,
};
FS['music'].children.push('extraC372');
FS['extraC373'] = {
  name: 'Заготовка_1774.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 1774,
};
FS['downloads'].children.push('extraC373');
FS['extraC374'] = {
  name: 'Шаблон_1775.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 1775,
};
FS['videos'].children.push('extraC374');
FS['extraC375'] = {
  name: 'Документ_1776.xlsx',
  icon: '📗',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 1776,
};
FS['projects'].children.push('extraC375');
FS['extraC376'] = {
  name: 'Отчёт_1777.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 1777,
};
FS['school'].children.push('extraC376');
FS['extraC377'] = {
  name: 'Заметка_1778.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 1778,
};
FS['work'].children.push('extraC377');
FS['extraC378'] = {
  name: 'Проект_1779.html',
  icon: '🌐',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 1779,
};
FS['archive'].children.push('extraC378');
FS['extraC379'] = {
  name: 'Презентация_1780.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 1780,
};
FS['backup'].children.push('extraC379');
FS['extraC380'] = {
  name: 'Таблица_1781.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 1781,
};
FS['documents'].children.push('extraC380');
FS['extraC381'] = {
  name: 'Фото_1782.md',
  icon: '📝',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 1782,
};
FS['pictures'].children.push('extraC381');
FS['extraC382'] = {
  name: 'Рисунок_1783.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 1783,
};
FS['music'].children.push('extraC382');
FS['extraC383'] = {
  name: 'Трек_1784.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 1784,
};
FS['downloads'].children.push('extraC383');
FS['extraC384'] = {
  name: 'Видео_1785.txt',
  icon: '📝',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 1785,
};
FS['videos'].children.push('extraC384');
FS['extraC385'] = {
  name: 'Архив_1786.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 1786,
};
FS['projects'].children.push('extraC385');
FS['extraC386'] = {
  name: 'Программа_1787.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 1787,
};
FS['school'].children.push('extraC386');
FS['extraC387'] = {
  name: 'Инструкция_1788.mp3',
  icon: '🎵',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 1788,
};
FS['work'].children.push('extraC387');
FS['extraC388'] = {
  name: 'Список_1789.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 1789,
};
FS['archive'].children.push('extraC388');
FS['extraC389'] = {
  name: 'Черновик_1790.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 1790,
};
FS['backup'].children.push('extraC389');
FS['extraC390'] = {
  name: 'Финал_1791.docx',
  icon: '📘',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 1791,
};
FS['documents'].children.push('extraC390');
FS['extraC391'] = {
  name: 'Копия_1792.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 1792,
};
FS['pictures'].children.push('extraC391');
FS['extraC392'] = {
  name: 'Резерв_1793.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 1793,
};
FS['music'].children.push('extraC392');
FS['extraC393'] = {
  name: 'Материал_1794.css',
  icon: '🎨',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 1794,
};
FS['downloads'].children.push('extraC393');
FS['extraC394'] = {
  name: 'Запись_1795.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 1795,
};
FS['videos'].children.push('extraC394');
FS['extraC395'] = {
  name: 'Данные_1796.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 1796,
};
FS['projects'].children.push('extraC395');
FS['extraC396'] = {
  name: 'Файл_1797.zip',
  icon: '🗜️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 1797,
};
FS['school'].children.push('extraC396');
FS['extraC397'] = {
  name: 'Элемент_1798.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 1798,
};
FS['work'].children.push('extraC397');
FS['extraC398'] = {
  name: 'Заготовка_1799.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 1799,
};
FS['archive'].children.push('extraC398');
FS['extraC399'] = {
  name: 'Шаблон_1800.pptx',
  icon: '📊',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 1800,
};
FS['backup'].children.push('extraC399');
FS['extraC400'] = {
  name: 'Документ_1801.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 1801,
};
FS['documents'].children.push('extraC400');
FS['extraC401'] = {
  name: 'Отчёт_1802.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 1802,
};
FS['pictures'].children.push('extraC401');
FS['extraC402'] = {
  name: 'Заметка_1803.png',
  icon: '🖼️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 1803,
};
FS['music'].children.push('extraC402');
FS['extraC403'] = {
  name: 'Проект_1804.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 1804,
};
FS['downloads'].children.push('extraC403');
FS['extraC404'] = {
  name: 'Презентация_1805.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 1805,
};
FS['videos'].children.push('extraC404');
FS['extraC405'] = {
  name: 'Таблица_1806.pdf',
  icon: '📕',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 1806,
};
FS['projects'].children.push('extraC405');
FS['extraC406'] = {
  name: 'Фото_1807.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 1807,
};
FS['school'].children.push('extraC406');
FS['extraC407'] = {
  name: 'Рисунок_1808.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 1808,
};
FS['work'].children.push('extraC407');
FS['extraC408'] = {
  name: 'Трек_1809.js',
  icon: '💻',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 1809,
};
FS['archive'].children.push('extraC408');
FS['extraC409'] = {
  name: 'Видео_1810.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 1810,
};
FS['backup'].children.push('extraC409');
FS['extraC410'] = {
  name: 'Архив_1811.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 1811,
};
FS['documents'].children.push('extraC410');
FS['extraC411'] = {
  name: 'Программа_1812.py',
  icon: '🐍',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 1812,
};
FS['pictures'].children.push('extraC411');
FS['extraC412'] = {
  name: 'Инструкция_1813.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 1813,
};
FS['music'].children.push('extraC412');
FS['extraC413'] = {
  name: 'Список_1814.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 1814,
};
FS['downloads'].children.push('extraC413');
FS['extraC414'] = {
  name: 'Черновик_1815.exe',
  icon: '💿',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 1815,
};
FS['videos'].children.push('extraC414');
FS['extraC415'] = {
  name: 'Финал_1816.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 1816,
};
FS['projects'].children.push('extraC415');
FS['extraC416'] = {
  name: 'Копия_1817.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 1817,
};
FS['school'].children.push('extraC416');
FS['extraC417'] = {
  name: 'Резерв_1818.jpg',
  icon: '🖼️',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 1818,
};
FS['work'].children.push('extraC417');
FS['extraC418'] = {
  name: 'Материал_1819.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 1819,
};
FS['archive'].children.push('extraC418');
FS['extraC419'] = {
  name: 'Запись_1820.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 1820,
};
FS['backup'].children.push('extraC419');
FS['extraC420'] = {
  name: 'Данные_1821.mp4',
  icon: '🎬',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 1821,
};
FS['documents'].children.push('extraC420');
FS['extraC421'] = {
  name: 'Файл_1822.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 1822,
};
FS['pictures'].children.push('extraC421');
FS['extraC422'] = {
  name: 'Элемент_1823.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 1823,
};
FS['music'].children.push('extraC422');
FS['extraC423'] = {
  name: 'Заготовка_1824.xlsx',
  icon: '📗',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 1824,
};
FS['downloads'].children.push('extraC423');
FS['extraC424'] = {
  name: 'Шаблон_1825.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 1825,
};
FS['videos'].children.push('extraC424');
FS['extraC425'] = {
  name: 'Документ_1826.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 1826,
};
FS['projects'].children.push('extraC425');
FS['extraC426'] = {
  name: 'Отчёт_1827.html',
  icon: '🌐',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 1827,
};
FS['school'].children.push('extraC426');
FS['extraC427'] = {
  name: 'Заметка_1828.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 1828,
};
FS['work'].children.push('extraC427');
FS['extraC428'] = {
  name: 'Проект_1829.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 1829,
};
FS['archive'].children.push('extraC428');
FS['extraC429'] = {
  name: 'Презентация_1830.md',
  icon: '📝',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 1830,
};
FS['backup'].children.push('extraC429');
FS['extraC430'] = {
  name: 'Таблица_1831.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 1831,
};
FS['documents'].children.push('extraC430');
FS['extraC431'] = {
  name: 'Фото_1832.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 1832,
};
FS['pictures'].children.push('extraC431');
FS['extraC432'] = {
  name: 'Рисунок_1833.txt',
  icon: '📝',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 1833,
};
FS['music'].children.push('extraC432');
FS['extraC433'] = {
  name: 'Трек_1834.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 1834,
};
FS['downloads'].children.push('extraC433');
FS['extraC434'] = {
  name: 'Видео_1835.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 1835,
};
FS['videos'].children.push('extraC434');
FS['extraC435'] = {
  name: 'Архив_1836.mp3',
  icon: '🎵',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 1836,
};
FS['projects'].children.push('extraC435');
FS['extraC436'] = {
  name: 'Программа_1837.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 1837,
};
FS['school'].children.push('extraC436');
FS['extraC437'] = {
  name: 'Инструкция_1838.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 1838,
};
FS['work'].children.push('extraC437');
FS['extraC438'] = {
  name: 'Список_1839.docx',
  icon: '📘',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 1839,
};
FS['archive'].children.push('extraC438');
FS['extraC439'] = {
  name: 'Черновик_1840.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 1840,
};
FS['backup'].children.push('extraC439');
FS['extraC440'] = {
  name: 'Финал_1841.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 1841,
};
FS['documents'].children.push('extraC440');
FS['extraC441'] = {
  name: 'Копия_1842.css',
  icon: '🎨',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 1842,
};
FS['pictures'].children.push('extraC441');
FS['extraC442'] = {
  name: 'Резерв_1843.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 1843,
};
FS['music'].children.push('extraC442');
FS['extraC443'] = {
  name: 'Материал_1844.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 1844,
};
FS['downloads'].children.push('extraC443');
FS['extraC444'] = {
  name: 'Запись_1845.zip',
  icon: '🗜️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 1845,
};
FS['videos'].children.push('extraC444');
FS['extraC445'] = {
  name: 'Данные_1846.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 1846,
};
FS['projects'].children.push('extraC445');
FS['extraC446'] = {
  name: 'Файл_1847.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 1847,
};
FS['school'].children.push('extraC446');
FS['extraC447'] = {
  name: 'Элемент_1848.pptx',
  icon: '📊',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 1848,
};
FS['work'].children.push('extraC447');
FS['extraC448'] = {
  name: 'Заготовка_1849.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 1849,
};
FS['archive'].children.push('extraC448');
FS['extraC449'] = {
  name: 'Шаблон_1850.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 1850,
};
FS['backup'].children.push('extraC449');
FS['extraC450'] = {
  name: 'Документ_1851.png',
  icon: '🖼️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 1851,
};
FS['documents'].children.push('extraC450');
FS['extraC451'] = {
  name: 'Отчёт_1852.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 1852,
};
FS['pictures'].children.push('extraC451');
FS['extraC452'] = {
  name: 'Заметка_1853.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 1853,
};
FS['music'].children.push('extraC452');
FS['extraC453'] = {
  name: 'Проект_1854.pdf',
  icon: '📕',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 1854,
};
FS['downloads'].children.push('extraC453');
FS['extraC454'] = {
  name: 'Презентация_1855.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 1855,
};
FS['videos'].children.push('extraC454');
FS['extraC455'] = {
  name: 'Таблица_1856.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 1856,
};
FS['projects'].children.push('extraC455');
FS['extraC456'] = {
  name: 'Фото_1857.js',
  icon: '💻',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 1857,
};
FS['school'].children.push('extraC456');
FS['extraC457'] = {
  name: 'Рисунок_1858.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 1858,
};
FS['work'].children.push('extraC457');
FS['extraC458'] = {
  name: 'Трек_1859.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 1859,
};
FS['archive'].children.push('extraC458');
FS['extraC459'] = {
  name: 'Видео_1860.py',
  icon: '🐍',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 1860,
};
FS['backup'].children.push('extraC459');
FS['extraC460'] = {
  name: 'Архив_1861.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 1861,
};
FS['documents'].children.push('extraC460');
FS['extraC461'] = {
  name: 'Программа_1862.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 1862,
};
FS['pictures'].children.push('extraC461');
FS['extraC462'] = {
  name: 'Инструкция_1863.exe',
  icon: '💿',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 1863,
};
FS['music'].children.push('extraC462');
FS['extraC463'] = {
  name: 'Список_1864.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 1864,
};
FS['downloads'].children.push('extraC463');
FS['extraC464'] = {
  name: 'Черновик_1865.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 1865,
};
FS['videos'].children.push('extraC464');
FS['extraC465'] = {
  name: 'Финал_1866.jpg',
  icon: '🖼️',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 1866,
};
FS['projects'].children.push('extraC465');
FS['extraC466'] = {
  name: 'Копия_1867.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 1867,
};
FS['school'].children.push('extraC466');
FS['extraC467'] = {
  name: 'Резерв_1868.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 1868,
};
FS['work'].children.push('extraC467');
FS['extraC468'] = {
  name: 'Материал_1869.mp4',
  icon: '🎬',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 1869,
};
FS['archive'].children.push('extraC468');
FS['extraC469'] = {
  name: 'Запись_1870.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 1870,
};
FS['backup'].children.push('extraC469');
FS['extraC470'] = {
  name: 'Данные_1871.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 1871,
};
FS['documents'].children.push('extraC470');
FS['extraC471'] = {
  name: 'Файл_1872.xlsx',
  icon: '📗',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 1872,
};
FS['pictures'].children.push('extraC471');
FS['extraC472'] = {
  name: 'Элемент_1873.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 1873,
};
FS['music'].children.push('extraC472');
FS['extraC473'] = {
  name: 'Заготовка_1874.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 1874,
};
FS['downloads'].children.push('extraC473');
FS['extraC474'] = {
  name: 'Шаблон_1875.html',
  icon: '🌐',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 1875,
};
FS['videos'].children.push('extraC474');
FS['extraC475'] = {
  name: 'Документ_1876.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 1876,
};
FS['projects'].children.push('extraC475');
FS['extraC476'] = {
  name: 'Отчёт_1877.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 1877,
};
FS['school'].children.push('extraC476');
FS['extraC477'] = {
  name: 'Заметка_1878.md',
  icon: '📝',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 1878,
};
FS['work'].children.push('extraC477');
FS['extraC478'] = {
  name: 'Проект_1879.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 1879,
};
FS['archive'].children.push('extraC478');
FS['extraC479'] = {
  name: 'Презентация_1880.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 1880,
};
FS['backup'].children.push('extraC479');
FS['extraC480'] = {
  name: 'Таблица_1881.txt',
  icon: '📝',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 1881,
};
FS['documents'].children.push('extraC480');
FS['extraC481'] = {
  name: 'Фото_1882.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 1882,
};
FS['pictures'].children.push('extraC481');
FS['extraC482'] = {
  name: 'Рисунок_1883.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 1883,
};
FS['music'].children.push('extraC482');
FS['extraC483'] = {
  name: 'Трек_1884.mp3',
  icon: '🎵',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 1884,
};
FS['downloads'].children.push('extraC483');
FS['extraC484'] = {
  name: 'Видео_1885.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 1885,
};
FS['videos'].children.push('extraC484');
FS['extraC485'] = {
  name: 'Архив_1886.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 1886,
};
FS['projects'].children.push('extraC485');
FS['extraC486'] = {
  name: 'Программа_1887.docx',
  icon: '📘',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 1887,
};
FS['school'].children.push('extraC486');
FS['extraC487'] = {
  name: 'Инструкция_1888.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 1888,
};
FS['work'].children.push('extraC487');
FS['extraC488'] = {
  name: 'Список_1889.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 1889,
};
FS['archive'].children.push('extraC488');
FS['extraC489'] = {
  name: 'Черновик_1890.css',
  icon: '🎨',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 1890,
};
FS['backup'].children.push('extraC489');
FS['extraC490'] = {
  name: 'Финал_1891.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 1891,
};
FS['documents'].children.push('extraC490');
FS['extraC491'] = {
  name: 'Копия_1892.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 1892,
};
FS['pictures'].children.push('extraC491');
FS['extraC492'] = {
  name: 'Резерв_1893.zip',
  icon: '🗜️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 1893,
};
FS['music'].children.push('extraC492');
FS['extraC493'] = {
  name: 'Материал_1894.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 1894,
};
FS['downloads'].children.push('extraC493');
FS['extraC494'] = {
  name: 'Запись_1895.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 1895,
};
FS['videos'].children.push('extraC494');
FS['extraC495'] = {
  name: 'Данные_1896.pptx',
  icon: '📊',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 1896,
};
FS['projects'].children.push('extraC495');
FS['extraC496'] = {
  name: 'Файл_1897.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 1897,
};
FS['school'].children.push('extraC496');
FS['extraC497'] = {
  name: 'Элемент_1898.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 1898,
};
FS['work'].children.push('extraC497');
FS['extraC498'] = {
  name: 'Заготовка_1899.png',
  icon: '🖼️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 1899,
};
FS['archive'].children.push('extraC498');
FS['extraC499'] = {
  name: 'Шаблон_1900.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 1900,
};
FS['backup'].children.push('extraC499');
FS['extraC500'] = {
  name: 'Документ_1901.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 1901,
};
FS['documents'].children.push('extraC500');
FS['extraC501'] = {
  name: 'Отчёт_1902.pdf',
  icon: '📕',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 1902,
};
FS['pictures'].children.push('extraC501');
FS['extraC502'] = {
  name: 'Заметка_1903.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 1903,
};
FS['music'].children.push('extraC502');
FS['extraC503'] = {
  name: 'Проект_1904.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 1904,
};
FS['downloads'].children.push('extraC503');
FS['extraC504'] = {
  name: 'Презентация_1905.js',
  icon: '💻',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 1905,
};
FS['videos'].children.push('extraC504');
FS['extraC505'] = {
  name: 'Таблица_1906.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 1906,
};
FS['projects'].children.push('extraC505');
FS['extraC506'] = {
  name: 'Фото_1907.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 1907,
};
FS['school'].children.push('extraC506');
FS['extraC507'] = {
  name: 'Рисунок_1908.py',
  icon: '🐍',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 1908,
};
FS['work'].children.push('extraC507');
FS['extraC508'] = {
  name: 'Трек_1909.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 1909,
};
FS['archive'].children.push('extraC508');
FS['extraC509'] = {
  name: 'Видео_1910.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 1910,
};
FS['backup'].children.push('extraC509');
FS['extraC510'] = {
  name: 'Архив_1911.exe',
  icon: '💿',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 1911,
};
FS['documents'].children.push('extraC510');
FS['extraC511'] = {
  name: 'Программа_1912.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 1912,
};
FS['pictures'].children.push('extraC511');
FS['extraC512'] = {
  name: 'Инструкция_1913.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 1913,
};
FS['music'].children.push('extraC512');
FS['extraC513'] = {
  name: 'Список_1914.jpg',
  icon: '🖼️',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 1914,
};
FS['downloads'].children.push('extraC513');
FS['extraC514'] = {
  name: 'Черновик_1915.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 1915,
};
FS['videos'].children.push('extraC514');
FS['extraC515'] = {
  name: 'Финал_1916.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 1916,
};
FS['projects'].children.push('extraC515');
FS['extraC516'] = {
  name: 'Копия_1917.mp4',
  icon: '🎬',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 1917,
};
FS['school'].children.push('extraC516');
FS['extraC517'] = {
  name: 'Резерв_1918.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 1918,
};
FS['work'].children.push('extraC517');
FS['extraC518'] = {
  name: 'Материал_1919.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 1919,
};
FS['archive'].children.push('extraC518');
FS['extraC519'] = {
  name: 'Запись_1920.xlsx',
  icon: '📗',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 1920,
};
FS['backup'].children.push('extraC519');
FS['extraC520'] = {
  name: 'Данные_1921.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 1921,
};
FS['documents'].children.push('extraC520');
FS['extraC521'] = {
  name: 'Файл_1922.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 1922,
};
FS['pictures'].children.push('extraC521');
FS['extraC522'] = {
  name: 'Элемент_1923.html',
  icon: '🌐',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 1923,
};
FS['music'].children.push('extraC522');
FS['extraC523'] = {
  name: 'Заготовка_1924.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 1924,
};
FS['downloads'].children.push('extraC523');
FS['extraC524'] = {
  name: 'Шаблон_1925.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 1925,
};
FS['videos'].children.push('extraC524');
FS['extraC525'] = {
  name: 'Документ_1926.md',
  icon: '📝',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 1926,
};
FS['projects'].children.push('extraC525');
FS['extraC526'] = {
  name: 'Отчёт_1927.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 1927,
};
FS['school'].children.push('extraC526');
FS['extraC527'] = {
  name: 'Заметка_1928.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 1928,
};
FS['work'].children.push('extraC527');
FS['extraC528'] = {
  name: 'Проект_1929.txt',
  icon: '📝',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 1929,
};
FS['archive'].children.push('extraC528');
FS['extraC529'] = {
  name: 'Презентация_1930.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 1930,
};
FS['backup'].children.push('extraC529');
FS['extraC530'] = {
  name: 'Таблица_1931.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 1931,
};
FS['documents'].children.push('extraC530');
FS['extraC531'] = {
  name: 'Фото_1932.mp3',
  icon: '🎵',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 1932,
};
FS['pictures'].children.push('extraC531');
FS['extraC532'] = {
  name: 'Рисунок_1933.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 1933,
};
FS['music'].children.push('extraC532');
FS['extraC533'] = {
  name: 'Трек_1934.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 1934,
};
FS['downloads'].children.push('extraC533');
FS['extraC534'] = {
  name: 'Видео_1935.docx',
  icon: '📘',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 1935,
};
FS['videos'].children.push('extraC534');
FS['extraC535'] = {
  name: 'Архив_1936.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 1936,
};
FS['projects'].children.push('extraC535');
FS['extraC536'] = {
  name: 'Программа_1937.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 1937,
};
FS['school'].children.push('extraC536');
FS['extraC537'] = {
  name: 'Инструкция_1938.css',
  icon: '🎨',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 1938,
};
FS['work'].children.push('extraC537');
FS['extraC538'] = {
  name: 'Список_1939.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 1939,
};
FS['archive'].children.push('extraC538');
FS['extraC539'] = {
  name: 'Черновик_1940.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 1940,
};
FS['backup'].children.push('extraC539');
FS['extraC540'] = {
  name: 'Финал_1941.zip',
  icon: '🗜️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 1941,
};
FS['documents'].children.push('extraC540');
FS['extraC541'] = {
  name: 'Копия_1942.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 1942,
};
FS['pictures'].children.push('extraC541');
FS['extraC542'] = {
  name: 'Резерв_1943.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 1943,
};
FS['music'].children.push('extraC542');
FS['extraC543'] = {
  name: 'Материал_1944.pptx',
  icon: '📊',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 1944,
};
FS['downloads'].children.push('extraC543');
FS['extraC544'] = {
  name: 'Запись_1945.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 1945,
};
FS['videos'].children.push('extraC544');
FS['extraC545'] = {
  name: 'Данные_1946.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 1946,
};
FS['projects'].children.push('extraC545');
FS['extraC546'] = {
  name: 'Файл_1947.png',
  icon: '🖼️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 1947,
};
FS['school'].children.push('extraC546');
FS['extraC547'] = {
  name: 'Элемент_1948.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 1948,
};
FS['work'].children.push('extraC547');
FS['extraC548'] = {
  name: 'Заготовка_1949.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 1949,
};
FS['archive'].children.push('extraC548');
FS['extraC549'] = {
  name: 'Шаблон_1950.pdf',
  icon: '📕',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 1950,
};
FS['backup'].children.push('extraC549');
FS['extraC550'] = {
  name: 'Документ_1951.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 1951,
};
FS['documents'].children.push('extraC550');
FS['extraC551'] = {
  name: 'Отчёт_1952.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 1952,
};
FS['pictures'].children.push('extraC551');
FS['extraC552'] = {
  name: 'Заметка_1953.js',
  icon: '💻',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 1953,
};
FS['music'].children.push('extraC552');
FS['extraC553'] = {
  name: 'Проект_1954.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 1954,
};
FS['downloads'].children.push('extraC553');
FS['extraC554'] = {
  name: 'Презентация_1955.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 1955,
};
FS['videos'].children.push('extraC554');
FS['extraC555'] = {
  name: 'Таблица_1956.py',
  icon: '🐍',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 1956,
};
FS['projects'].children.push('extraC555');
FS['extraC556'] = {
  name: 'Фото_1957.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 1957,
};
FS['school'].children.push('extraC556');
FS['extraC557'] = {
  name: 'Рисунок_1958.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 1958,
};
FS['work'].children.push('extraC557');
FS['extraC558'] = {
  name: 'Трек_1959.exe',
  icon: '💿',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 1959,
};
FS['archive'].children.push('extraC558');
FS['extraC559'] = {
  name: 'Видео_1960.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 1960,
};
FS['backup'].children.push('extraC559');
FS['extraC560'] = {
  name: 'Архив_1961.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 1961,
};
FS['documents'].children.push('extraC560');
FS['extraC561'] = {
  name: 'Программа_1962.jpg',
  icon: '🖼️',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 1962,
};
FS['pictures'].children.push('extraC561');
FS['extraC562'] = {
  name: 'Инструкция_1963.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 1963,
};
FS['music'].children.push('extraC562');
FS['extraC563'] = {
  name: 'Список_1964.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 1964,
};
FS['downloads'].children.push('extraC563');
FS['extraC564'] = {
  name: 'Черновик_1965.mp4',
  icon: '🎬',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 1965,
};
FS['videos'].children.push('extraC564');
FS['extraC565'] = {
  name: 'Финал_1966.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 1966,
};
FS['projects'].children.push('extraC565');
FS['extraC566'] = {
  name: 'Копия_1967.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 1967,
};
FS['school'].children.push('extraC566');
FS['extraC567'] = {
  name: 'Резерв_1968.xlsx',
  icon: '📗',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 1968,
};
FS['work'].children.push('extraC567');
FS['extraC568'] = {
  name: 'Материал_1969.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 1969,
};
FS['archive'].children.push('extraC568');
FS['extraC569'] = {
  name: 'Запись_1970.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 1970,
};
FS['backup'].children.push('extraC569');
FS['extraC570'] = {
  name: 'Данные_1971.html',
  icon: '🌐',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 1971,
};
FS['documents'].children.push('extraC570');
FS['extraC571'] = {
  name: 'Файл_1972.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 1972,
};
FS['pictures'].children.push('extraC571');
FS['extraC572'] = {
  name: 'Элемент_1973.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 1973,
};
FS['music'].children.push('extraC572');
FS['extraC573'] = {
  name: 'Заготовка_1974.md',
  icon: '📝',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 1974,
};
FS['downloads'].children.push('extraC573');
FS['extraC574'] = {
  name: 'Шаблон_1975.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 1975,
};
FS['videos'].children.push('extraC574');
FS['extraC575'] = {
  name: 'Документ_1976.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 1976,
};
FS['projects'].children.push('extraC575');
FS['extraC576'] = {
  name: 'Отчёт_1977.txt',
  icon: '📝',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 1977,
};
FS['school'].children.push('extraC576');
FS['extraC577'] = {
  name: 'Заметка_1978.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 1978,
};
FS['work'].children.push('extraC577');
FS['extraC578'] = {
  name: 'Проект_1979.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 1979,
};
FS['archive'].children.push('extraC578');
FS['extraC579'] = {
  name: 'Презентация_1980.mp3',
  icon: '🎵',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 1980,
};
FS['backup'].children.push('extraC579');
FS['extraC580'] = {
  name: 'Таблица_1981.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 1981,
};
FS['documents'].children.push('extraC580');
FS['extraC581'] = {
  name: 'Фото_1982.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 1982,
};
FS['pictures'].children.push('extraC581');
FS['extraC582'] = {
  name: 'Рисунок_1983.docx',
  icon: '📘',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 1983,
};
FS['music'].children.push('extraC582');
FS['extraC583'] = {
  name: 'Трек_1984.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 1984,
};
FS['downloads'].children.push('extraC583');
FS['extraC584'] = {
  name: 'Видео_1985.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 1985,
};
FS['videos'].children.push('extraC584');
FS['extraC585'] = {
  name: 'Архив_1986.css',
  icon: '🎨',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 1986,
};
FS['projects'].children.push('extraC585');
FS['extraC586'] = {
  name: 'Программа_1987.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 1987,
};
FS['school'].children.push('extraC586');
FS['extraC587'] = {
  name: 'Инструкция_1988.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 1988,
};
FS['work'].children.push('extraC587');
FS['extraC588'] = {
  name: 'Список_1989.zip',
  icon: '🗜️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 1989,
};
FS['archive'].children.push('extraC588');
FS['extraC589'] = {
  name: 'Черновик_1990.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 1990,
};
FS['backup'].children.push('extraC589');
FS['extraC590'] = {
  name: 'Финал_1991.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 1991,
};
FS['documents'].children.push('extraC590');
FS['extraC591'] = {
  name: 'Копия_1992.pptx',
  icon: '📊',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 1992,
};
FS['pictures'].children.push('extraC591');
FS['extraC592'] = {
  name: 'Резерв_1993.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 1993,
};
FS['music'].children.push('extraC592');
FS['extraC593'] = {
  name: 'Материал_1994.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 1994,
};
FS['downloads'].children.push('extraC593');
FS['extraC594'] = {
  name: 'Запись_1995.png',
  icon: '🖼️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 1995,
};
FS['videos'].children.push('extraC594');
FS['extraC595'] = {
  name: 'Данные_1996.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 1996,
};
FS['projects'].children.push('extraC595');
FS['extraC596'] = {
  name: 'Файл_1997.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 1997,
};
FS['school'].children.push('extraC596');
FS['extraC597'] = {
  name: 'Элемент_1998.pdf',
  icon: '📕',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 1998,
};
FS['work'].children.push('extraC597');
FS['extraC598'] = {
  name: 'Заготовка_1999.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 1999,
};
FS['archive'].children.push('extraC598');
FS['extraC599'] = {
  name: 'Шаблон_2000.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2000,
};
FS['backup'].children.push('extraC599');
FS['extraC600'] = {
  name: 'Документ_2001.js',
  icon: '💻',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2001,
};
FS['documents'].children.push('extraC600');
FS['extraC601'] = {
  name: 'Отчёт_2002.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2002,
};
FS['pictures'].children.push('extraC601');
FS['extraC602'] = {
  name: 'Заметка_2003.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2003,
};
FS['music'].children.push('extraC602');
FS['extraC603'] = {
  name: 'Проект_2004.py',
  icon: '🐍',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2004,
};
FS['downloads'].children.push('extraC603');
FS['extraC604'] = {
  name: 'Презентация_2005.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2005,
};
FS['videos'].children.push('extraC604');
FS['extraC605'] = {
  name: 'Таблица_2006.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2006,
};
FS['projects'].children.push('extraC605');
FS['extraC606'] = {
  name: 'Фото_2007.exe',
  icon: '💿',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2007,
};
FS['school'].children.push('extraC606');
FS['extraC607'] = {
  name: 'Рисунок_2008.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2008,
};
FS['work'].children.push('extraC607');
FS['extraC608'] = {
  name: 'Трек_2009.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2009,
};
FS['archive'].children.push('extraC608');
FS['extraC609'] = {
  name: 'Видео_2010.jpg',
  icon: '🖼️',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2010,
};
FS['backup'].children.push('extraC609');
FS['extraC610'] = {
  name: 'Архив_2011.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2011,
};
FS['documents'].children.push('extraC610');
FS['extraC611'] = {
  name: 'Программа_2012.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2012,
};
FS['pictures'].children.push('extraC611');
FS['extraC612'] = {
  name: 'Инструкция_2013.mp4',
  icon: '🎬',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2013,
};
FS['music'].children.push('extraC612');
FS['extraC613'] = {
  name: 'Список_2014.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2014,
};
FS['downloads'].children.push('extraC613');
FS['extraC614'] = {
  name: 'Черновик_2015.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2015,
};
FS['videos'].children.push('extraC614');
FS['extraC615'] = {
  name: 'Финал_2016.xlsx',
  icon: '📗',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2016,
};
FS['projects'].children.push('extraC615');
FS['extraC616'] = {
  name: 'Копия_2017.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2017,
};
FS['school'].children.push('extraC616');
FS['extraC617'] = {
  name: 'Резерв_2018.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2018,
};
FS['work'].children.push('extraC617');
FS['extraC618'] = {
  name: 'Материал_2019.html',
  icon: '🌐',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2019,
};
FS['archive'].children.push('extraC618');
FS['extraC619'] = {
  name: 'Запись_2020.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2020,
};
FS['backup'].children.push('extraC619');
FS['extraC620'] = {
  name: 'Данные_2021.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2021,
};
FS['documents'].children.push('extraC620');
FS['extraC621'] = {
  name: 'Файл_2022.md',
  icon: '📝',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2022,
};
FS['pictures'].children.push('extraC621');
FS['extraC622'] = {
  name: 'Элемент_2023.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2023,
};
FS['music'].children.push('extraC622');
FS['extraC623'] = {
  name: 'Заготовка_2024.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2024,
};
FS['downloads'].children.push('extraC623');
FS['extraC624'] = {
  name: 'Шаблон_2025.txt',
  icon: '📝',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2025,
};
FS['videos'].children.push('extraC624');
FS['extraC625'] = {
  name: 'Документ_2026.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2026,
};
FS['projects'].children.push('extraC625');
FS['extraC626'] = {
  name: 'Отчёт_2027.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2027,
};
FS['school'].children.push('extraC626');
FS['extraC627'] = {
  name: 'Заметка_2028.mp3',
  icon: '🎵',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2028,
};
FS['work'].children.push('extraC627');
FS['extraC628'] = {
  name: 'Проект_2029.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2029,
};
FS['archive'].children.push('extraC628');
FS['extraC629'] = {
  name: 'Презентация_2030.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2030,
};
FS['backup'].children.push('extraC629');
FS['extraC630'] = {
  name: 'Таблица_2031.docx',
  icon: '📘',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2031,
};
FS['documents'].children.push('extraC630');
FS['extraC631'] = {
  name: 'Фото_2032.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2032,
};
FS['pictures'].children.push('extraC631');
FS['extraC632'] = {
  name: 'Рисунок_2033.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2033,
};
FS['music'].children.push('extraC632');
FS['extraC633'] = {
  name: 'Трек_2034.css',
  icon: '🎨',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2034,
};
FS['downloads'].children.push('extraC633');
FS['extraC634'] = {
  name: 'Видео_2035.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2035,
};
FS['videos'].children.push('extraC634');
FS['extraC635'] = {
  name: 'Архив_2036.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2036,
};
FS['projects'].children.push('extraC635');
FS['extraC636'] = {
  name: 'Программа_2037.zip',
  icon: '🗜️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2037,
};
FS['school'].children.push('extraC636');
FS['extraC637'] = {
  name: 'Инструкция_2038.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2038,
};
FS['work'].children.push('extraC637');
FS['extraC638'] = {
  name: 'Список_2039.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2039,
};
FS['archive'].children.push('extraC638');
FS['extraC639'] = {
  name: 'Черновик_2040.pptx',
  icon: '📊',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2040,
};
FS['backup'].children.push('extraC639');
FS['extraC640'] = {
  name: 'Финал_2041.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2041,
};
FS['documents'].children.push('extraC640');
FS['extraC641'] = {
  name: 'Копия_2042.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2042,
};
FS['pictures'].children.push('extraC641');
FS['extraC642'] = {
  name: 'Резерв_2043.png',
  icon: '🖼️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2043,
};
FS['music'].children.push('extraC642');
FS['extraC643'] = {
  name: 'Материал_2044.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2044,
};
FS['downloads'].children.push('extraC643');
FS['extraC644'] = {
  name: 'Запись_2045.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2045,
};
FS['videos'].children.push('extraC644');
FS['extraC645'] = {
  name: 'Данные_2046.pdf',
  icon: '📕',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2046,
};
FS['projects'].children.push('extraC645');
FS['extraC646'] = {
  name: 'Файл_2047.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2047,
};
FS['school'].children.push('extraC646');
FS['extraC647'] = {
  name: 'Элемент_2048.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2048,
};
FS['work'].children.push('extraC647');
FS['extraC648'] = {
  name: 'Заготовка_2049.js',
  icon: '💻',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2049,
};
FS['archive'].children.push('extraC648');
FS['extraC649'] = {
  name: 'Шаблон_2050.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2050,
};
FS['backup'].children.push('extraC649');
FS['extraC650'] = {
  name: 'Документ_2051.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2051,
};
FS['documents'].children.push('extraC650');
FS['extraC651'] = {
  name: 'Отчёт_2052.py',
  icon: '🐍',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2052,
};
FS['pictures'].children.push('extraC651');
FS['extraC652'] = {
  name: 'Заметка_2053.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2053,
};
FS['music'].children.push('extraC652');
FS['extraC653'] = {
  name: 'Проект_2054.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2054,
};
FS['downloads'].children.push('extraC653');
FS['extraC654'] = {
  name: 'Презентация_2055.exe',
  icon: '💿',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2055,
};
FS['videos'].children.push('extraC654');
FS['extraC655'] = {
  name: 'Таблица_2056.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2056,
};
FS['projects'].children.push('extraC655');
FS['extraC656'] = {
  name: 'Фото_2057.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2057,
};
FS['school'].children.push('extraC656');
FS['extraC657'] = {
  name: 'Рисунок_2058.jpg',
  icon: '🖼️',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2058,
};
FS['work'].children.push('extraC657');
FS['extraC658'] = {
  name: 'Трек_2059.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2059,
};
FS['archive'].children.push('extraC658');
FS['extraC659'] = {
  name: 'Видео_2060.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2060,
};
FS['backup'].children.push('extraC659');
FS['extraC660'] = {
  name: 'Архив_2061.mp4',
  icon: '🎬',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2061,
};
FS['documents'].children.push('extraC660');
FS['extraC661'] = {
  name: 'Программа_2062.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2062,
};
FS['pictures'].children.push('extraC661');
FS['extraC662'] = {
  name: 'Инструкция_2063.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2063,
};
FS['music'].children.push('extraC662');
FS['extraC663'] = {
  name: 'Список_2064.xlsx',
  icon: '📗',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2064,
};
FS['downloads'].children.push('extraC663');
FS['extraC664'] = {
  name: 'Черновик_2065.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2065,
};
FS['videos'].children.push('extraC664');
FS['extraC665'] = {
  name: 'Финал_2066.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2066,
};
FS['projects'].children.push('extraC665');
FS['extraC666'] = {
  name: 'Копия_2067.html',
  icon: '🌐',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2067,
};
FS['school'].children.push('extraC666');
FS['extraC667'] = {
  name: 'Резерв_2068.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2068,
};
FS['work'].children.push('extraC667');
FS['extraC668'] = {
  name: 'Материал_2069.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2069,
};
FS['archive'].children.push('extraC668');
FS['extraC669'] = {
  name: 'Запись_2070.md',
  icon: '📝',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2070,
};
FS['backup'].children.push('extraC669');
FS['extraC670'] = {
  name: 'Данные_2071.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2071,
};
FS['documents'].children.push('extraC670');
FS['extraC671'] = {
  name: 'Файл_2072.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2072,
};
FS['pictures'].children.push('extraC671');
FS['extraC672'] = {
  name: 'Элемент_2073.txt',
  icon: '📝',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2073,
};
FS['music'].children.push('extraC672');
FS['extraC673'] = {
  name: 'Заготовка_2074.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2074,
};
FS['downloads'].children.push('extraC673');
FS['extraC674'] = {
  name: 'Шаблон_2075.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2075,
};
FS['videos'].children.push('extraC674');
FS['extraC675'] = {
  name: 'Документ_2076.mp3',
  icon: '🎵',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2076,
};
FS['projects'].children.push('extraC675');
FS['extraC676'] = {
  name: 'Отчёт_2077.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2077,
};
FS['school'].children.push('extraC676');
FS['extraC677'] = {
  name: 'Заметка_2078.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2078,
};
FS['work'].children.push('extraC677');
FS['extraC678'] = {
  name: 'Проект_2079.docx',
  icon: '📘',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2079,
};
FS['archive'].children.push('extraC678');
FS['extraC679'] = {
  name: 'Презентация_2080.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2080,
};
FS['backup'].children.push('extraC679');
FS['extraC680'] = {
  name: 'Таблица_2081.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2081,
};
FS['documents'].children.push('extraC680');
FS['extraC681'] = {
  name: 'Фото_2082.css',
  icon: '🎨',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2082,
};
FS['pictures'].children.push('extraC681');
FS['extraC682'] = {
  name: 'Рисунок_2083.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2083,
};
FS['music'].children.push('extraC682');
FS['extraC683'] = {
  name: 'Трек_2084.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2084,
};
FS['downloads'].children.push('extraC683');
FS['extraC684'] = {
  name: 'Видео_2085.zip',
  icon: '🗜️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2085,
};
FS['videos'].children.push('extraC684');
FS['extraC685'] = {
  name: 'Архив_2086.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2086,
};
FS['projects'].children.push('extraC685');
FS['extraC686'] = {
  name: 'Программа_2087.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2087,
};
FS['school'].children.push('extraC686');
FS['extraC687'] = {
  name: 'Инструкция_2088.pptx',
  icon: '📊',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2088,
};
FS['work'].children.push('extraC687');
FS['extraC688'] = {
  name: 'Список_2089.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2089,
};
FS['archive'].children.push('extraC688');
FS['extraC689'] = {
  name: 'Черновик_2090.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2090,
};
FS['backup'].children.push('extraC689');
FS['extraC690'] = {
  name: 'Финал_2091.png',
  icon: '🖼️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2091,
};
FS['documents'].children.push('extraC690');
FS['extraC691'] = {
  name: 'Копия_2092.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2092,
};
FS['pictures'].children.push('extraC691');
FS['extraC692'] = {
  name: 'Резерв_2093.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2093,
};
FS['music'].children.push('extraC692');
FS['extraC693'] = {
  name: 'Материал_2094.pdf',
  icon: '📕',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2094,
};
FS['downloads'].children.push('extraC693');
FS['extraC694'] = {
  name: 'Запись_2095.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2095,
};
FS['videos'].children.push('extraC694');
FS['extraC695'] = {
  name: 'Данные_2096.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2096,
};
FS['projects'].children.push('extraC695');
FS['extraC696'] = {
  name: 'Файл_2097.js',
  icon: '💻',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2097,
};
FS['school'].children.push('extraC696');
FS['extraC697'] = {
  name: 'Элемент_2098.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2098,
};
FS['work'].children.push('extraC697');
FS['extraC698'] = {
  name: 'Заготовка_2099.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2099,
};
FS['archive'].children.push('extraC698');
FS['extraC699'] = {
  name: 'Шаблон_2100.py',
  icon: '🐍',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2100,
};
FS['backup'].children.push('extraC699');
FS['extraC700'] = {
  name: 'Документ_2101.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2101,
};
FS['documents'].children.push('extraC700');
FS['extraC701'] = {
  name: 'Отчёт_2102.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2102,
};
FS['pictures'].children.push('extraC701');
FS['extraC702'] = {
  name: 'Заметка_2103.exe',
  icon: '💿',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2103,
};
FS['music'].children.push('extraC702');
FS['extraC703'] = {
  name: 'Проект_2104.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2104,
};
FS['downloads'].children.push('extraC703');
FS['extraC704'] = {
  name: 'Презентация_2105.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2105,
};
FS['videos'].children.push('extraC704');
FS['extraC705'] = {
  name: 'Таблица_2106.jpg',
  icon: '🖼️',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2106,
};
FS['projects'].children.push('extraC705');
FS['extraC706'] = {
  name: 'Фото_2107.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2107,
};
FS['school'].children.push('extraC706');
FS['extraC707'] = {
  name: 'Рисунок_2108.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2108,
};
FS['work'].children.push('extraC707');
FS['extraC708'] = {
  name: 'Трек_2109.mp4',
  icon: '🎬',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2109,
};
FS['archive'].children.push('extraC708');
FS['extraC709'] = {
  name: 'Видео_2110.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2110,
};
FS['backup'].children.push('extraC709');
FS['extraC710'] = {
  name: 'Архив_2111.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2111,
};
FS['documents'].children.push('extraC710');
FS['extraC711'] = {
  name: 'Программа_2112.xlsx',
  icon: '📗',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2112,
};
FS['pictures'].children.push('extraC711');
FS['extraC712'] = {
  name: 'Инструкция_2113.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2113,
};
FS['music'].children.push('extraC712');
FS['extraC713'] = {
  name: 'Список_2114.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2114,
};
FS['downloads'].children.push('extraC713');
FS['extraC714'] = {
  name: 'Черновик_2115.html',
  icon: '🌐',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2115,
};
FS['videos'].children.push('extraC714');
FS['extraC715'] = {
  name: 'Финал_2116.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2116,
};
FS['projects'].children.push('extraC715');
FS['extraC716'] = {
  name: 'Копия_2117.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2117,
};
FS['school'].children.push('extraC716');
FS['extraC717'] = {
  name: 'Резерв_2118.md',
  icon: '📝',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2118,
};
FS['work'].children.push('extraC717');
FS['extraC718'] = {
  name: 'Материал_2119.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2119,
};
FS['archive'].children.push('extraC718');
FS['extraC719'] = {
  name: 'Запись_2120.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2120,
};
FS['backup'].children.push('extraC719');
FS['extraC720'] = {
  name: 'Данные_2121.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2121,
};
FS['documents'].children.push('extraC720');
FS['extraC721'] = {
  name: 'Файл_2122.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2122,
};
FS['pictures'].children.push('extraC721');
FS['extraC722'] = {
  name: 'Элемент_2123.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2123,
};
FS['music'].children.push('extraC722');
FS['extraC723'] = {
  name: 'Заготовка_2124.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2124,
};
FS['downloads'].children.push('extraC723');
FS['extraC724'] = {
  name: 'Шаблон_2125.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2125,
};
FS['videos'].children.push('extraC724');
FS['extraC725'] = {
  name: 'Документ_2126.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2126,
};
FS['projects'].children.push('extraC725');
FS['extraC726'] = {
  name: 'Отчёт_2127.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2127,
};
FS['school'].children.push('extraC726');
FS['extraC727'] = {
  name: 'Заметка_2128.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2128,
};
FS['work'].children.push('extraC727');
FS['extraC728'] = {
  name: 'Проект_2129.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2129,
};
FS['archive'].children.push('extraC728');
FS['extraC729'] = {
  name: 'Презентация_2130.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2130,
};
FS['backup'].children.push('extraC729');
FS['extraC730'] = {
  name: 'Таблица_2131.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2131,
};
FS['documents'].children.push('extraC730');
FS['extraC731'] = {
  name: 'Фото_2132.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2132,
};
FS['pictures'].children.push('extraC731');
FS['extraC732'] = {
  name: 'Рисунок_2133.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2133,
};
FS['music'].children.push('extraC732');
FS['extraC733'] = {
  name: 'Трек_2134.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2134,
};
FS['downloads'].children.push('extraC733');
FS['extraC734'] = {
  name: 'Видео_2135.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2135,
};
FS['videos'].children.push('extraC734');
FS['extraC735'] = {
  name: 'Архив_2136.pptx',
  icon: '📊',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2136,
};
FS['projects'].children.push('extraC735');
FS['extraC736'] = {
  name: 'Программа_2137.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2137,
};
FS['school'].children.push('extraC736');
FS['extraC737'] = {
  name: 'Инструкция_2138.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2138,
};
FS['work'].children.push('extraC737');
FS['extraC738'] = {
  name: 'Список_2139.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2139,
};
FS['archive'].children.push('extraC738');
FS['extraC739'] = {
  name: 'Черновик_2140.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2140,
};
FS['backup'].children.push('extraC739');
FS['extraC740'] = {
  name: 'Финал_2141.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2141,
};
FS['documents'].children.push('extraC740');
FS['extraC741'] = {
  name: 'Копия_2142.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2142,
};
FS['pictures'].children.push('extraC741');
FS['extraC742'] = {
  name: 'Резерв_2143.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2143,
};
FS['music'].children.push('extraC742');
FS['extraC743'] = {
  name: 'Материал_2144.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2144,
};
FS['downloads'].children.push('extraC743');
FS['extraC744'] = {
  name: 'Запись_2145.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2145,
};
FS['videos'].children.push('extraC744');
FS['extraC745'] = {
  name: 'Данные_2146.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2146,
};
FS['projects'].children.push('extraC745');
FS['extraC746'] = {
  name: 'Файл_2147.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2147,
};
FS['school'].children.push('extraC746');
FS['extraC747'] = {
  name: 'Элемент_2148.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2148,
};
FS['work'].children.push('extraC747');
FS['extraC748'] = {
  name: 'Заготовка_2149.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2149,
};
FS['archive'].children.push('extraC748');
FS['extraC749'] = {
  name: 'Шаблон_2150.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2150,
};
FS['backup'].children.push('extraC749');
FS['extraC750'] = {
  name: 'Документ_2151.exe',
  icon: '💿',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2151,
};
FS['documents'].children.push('extraC750');
FS['extraC751'] = {
  name: 'Отчёт_2152.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2152,
};
FS['pictures'].children.push('extraC751');
FS['extraC752'] = {
  name: 'Заметка_2153.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2153,
};
FS['music'].children.push('extraC752');
FS['extraC753'] = {
  name: 'Проект_2154.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2154,
};
FS['downloads'].children.push('extraC753');
FS['extraC754'] = {
  name: 'Презентация_2155.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2155,
};
FS['videos'].children.push('extraC754');
FS['extraC755'] = {
  name: 'Таблица_2156.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2156,
};
FS['projects'].children.push('extraC755');
FS['extraC756'] = {
  name: 'Фото_2157.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2157,
};
FS['school'].children.push('extraC756');
FS['extraC757'] = {
  name: 'Рисунок_2158.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2158,
};
FS['work'].children.push('extraC757');
FS['extraC758'] = {
  name: 'Трек_2159.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2159,
};
FS['archive'].children.push('extraC758');
FS['extraC759'] = {
  name: 'Видео_2160.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2160,
};
FS['backup'].children.push('extraC759');
FS['extraC760'] = {
  name: 'Архив_2161.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2161,
};
FS['documents'].children.push('extraC760');
FS['extraC761'] = {
  name: 'Программа_2162.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2162,
};
FS['pictures'].children.push('extraC761');
FS['extraC762'] = {
  name: 'Инструкция_2163.html',
  icon: '🌐',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2163,
};
FS['music'].children.push('extraC762');
FS['extraC763'] = {
  name: 'Список_2164.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2164,
};
FS['downloads'].children.push('extraC763');
FS['extraC764'] = {
  name: 'Черновик_2165.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2165,
};
FS['videos'].children.push('extraC764');
FS['extraC765'] = {
  name: 'Финал_2166.md',
  icon: '📝',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2166,
};
FS['projects'].children.push('extraC765');
FS['extraC766'] = {
  name: 'Копия_2167.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2167,
};
FS['school'].children.push('extraC766');
FS['extraC767'] = {
  name: 'Резерв_2168.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2168,
};
FS['work'].children.push('extraC767');
FS['extraC768'] = {
  name: 'Материал_2169.txt',
  icon: '📝',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2169,
};
FS['archive'].children.push('extraC768');
FS['extraC769'] = {
  name: 'Запись_2170.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2170,
};
FS['backup'].children.push('extraC769');
FS['extraC770'] = {
  name: 'Данные_2171.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2171,
};
FS['documents'].children.push('extraC770');
FS['extraC771'] = {
  name: 'Файл_2172.mp3',
  icon: '🎵',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2172,
};
FS['pictures'].children.push('extraC771');
FS['extraC772'] = {
  name: 'Элемент_2173.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2173,
};
FS['music'].children.push('extraC772');
FS['extraC773'] = {
  name: 'Заготовка_2174.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2174,
};
FS['downloads'].children.push('extraC773');
FS['extraC774'] = {
  name: 'Шаблон_2175.docx',
  icon: '📘',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2175,
};
FS['videos'].children.push('extraC774');
FS['extraC775'] = {
  name: 'Документ_2176.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2176,
};
FS['projects'].children.push('extraC775');
FS['extraC776'] = {
  name: 'Отчёт_2177.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2177,
};
FS['school'].children.push('extraC776');
FS['extraC777'] = {
  name: 'Заметка_2178.css',
  icon: '🎨',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2178,
};
FS['work'].children.push('extraC777');
FS['extraC778'] = {
  name: 'Проект_2179.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2179,
};
FS['archive'].children.push('extraC778');
FS['extraC779'] = {
  name: 'Презентация_2180.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2180,
};
FS['backup'].children.push('extraC779');
FS['extraC780'] = {
  name: 'Таблица_2181.zip',
  icon: '🗜️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2181,
};
FS['documents'].children.push('extraC780');
FS['extraC781'] = {
  name: 'Фото_2182.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2182,
};
FS['pictures'].children.push('extraC781');
FS['extraC782'] = {
  name: 'Рисунок_2183.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2183,
};
FS['music'].children.push('extraC782');
FS['extraC783'] = {
  name: 'Трек_2184.pptx',
  icon: '📊',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2184,
};
FS['downloads'].children.push('extraC783');
FS['extraC784'] = {
  name: 'Видео_2185.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2185,
};
FS['videos'].children.push('extraC784');
FS['extraC785'] = {
  name: 'Архив_2186.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2186,
};
FS['projects'].children.push('extraC785');
FS['extraC786'] = {
  name: 'Программа_2187.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2187,
};
FS['school'].children.push('extraC786');
FS['extraC787'] = {
  name: 'Инструкция_2188.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2188,
};
FS['work'].children.push('extraC787');
FS['extraC788'] = {
  name: 'Список_2189.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2189,
};
FS['archive'].children.push('extraC788');
FS['extraC789'] = {
  name: 'Черновик_2190.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2190,
};
FS['backup'].children.push('extraC789');
FS['extraC790'] = {
  name: 'Финал_2191.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2191,
};
FS['documents'].children.push('extraC790');
FS['extraC791'] = {
  name: 'Копия_2192.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2192,
};
FS['pictures'].children.push('extraC791');
FS['extraC792'] = {
  name: 'Резерв_2193.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2193,
};
FS['music'].children.push('extraC792');
FS['extraC793'] = {
  name: 'Материал_2194.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2194,
};
FS['downloads'].children.push('extraC793');
FS['extraC794'] = {
  name: 'Запись_2195.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2195,
};
FS['videos'].children.push('extraC794');
FS['extraC795'] = {
  name: 'Данные_2196.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2196,
};
FS['projects'].children.push('extraC795');
FS['extraC796'] = {
  name: 'Файл_2197.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2197,
};
FS['school'].children.push('extraC796');
FS['extraC797'] = {
  name: 'Элемент_2198.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2198,
};
FS['work'].children.push('extraC797');
FS['extraC798'] = {
  name: 'Заготовка_2199.exe',
  icon: '💿',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2199,
};
FS['archive'].children.push('extraC798');
FS['extraC799'] = {
  name: 'Шаблон_2200.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2200,
};
FS['backup'].children.push('extraC799');
FS['extraC800'] = {
  name: 'Документ_2201.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2201,
};
FS['documents'].children.push('extraC800');
FS['extraC801'] = {
  name: 'Отчёт_2202.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2202,
};
FS['pictures'].children.push('extraC801');
FS['extraC802'] = {
  name: 'Заметка_2203.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2203,
};
FS['music'].children.push('extraC802');
FS['extraC803'] = {
  name: 'Проект_2204.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2204,
};
FS['downloads'].children.push('extraC803');
FS['extraC804'] = {
  name: 'Презентация_2205.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2205,
};
FS['videos'].children.push('extraC804');
FS['extraC805'] = {
  name: 'Таблица_2206.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2206,
};
FS['projects'].children.push('extraC805');
FS['extraC806'] = {
  name: 'Фото_2207.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2207,
};
FS['school'].children.push('extraC806');
FS['extraC807'] = {
  name: 'Рисунок_2208.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2208,
};
FS['work'].children.push('extraC807');
FS['extraC808'] = {
  name: 'Трек_2209.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2209,
};
FS['archive'].children.push('extraC808');
FS['extraC809'] = {
  name: 'Видео_2210.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2210,
};
FS['backup'].children.push('extraC809');
FS['extraC810'] = {
  name: 'Архив_2211.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2211,
};
FS['documents'].children.push('extraC810');
FS['extraC811'] = {
  name: 'Программа_2212.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2212,
};
FS['pictures'].children.push('extraC811');
FS['extraC812'] = {
  name: 'Инструкция_2213.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2213,
};
FS['music'].children.push('extraC812');
FS['extraC813'] = {
  name: 'Список_2214.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2214,
};
FS['downloads'].children.push('extraC813');
FS['extraC814'] = {
  name: 'Черновик_2215.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2215,
};
FS['videos'].children.push('extraC814');
FS['extraC815'] = {
  name: 'Финал_2216.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2216,
};
FS['projects'].children.push('extraC815');
FS['extraC816'] = {
  name: 'Копия_2217.txt',
  icon: '📝',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2217,
};
FS['school'].children.push('extraC816');
FS['extraC817'] = {
  name: 'Резерв_2218.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2218,
};
FS['work'].children.push('extraC817');
FS['extraC818'] = {
  name: 'Материал_2219.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2219,
};
FS['archive'].children.push('extraC818');
FS['extraC819'] = {
  name: 'Запись_2220.mp3',
  icon: '🎵',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2220,
};
FS['backup'].children.push('extraC819');
FS['extraC820'] = {
  name: 'Данные_2221.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2221,
};
FS['documents'].children.push('extraC820');
FS['extraC821'] = {
  name: 'Файл_2222.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2222,
};
FS['pictures'].children.push('extraC821');
FS['extraC822'] = {
  name: 'Элемент_2223.docx',
  icon: '📘',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2223,
};
FS['music'].children.push('extraC822');
FS['extraC823'] = {
  name: 'Заготовка_2224.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2224,
};
FS['downloads'].children.push('extraC823');
FS['extraC824'] = {
  name: 'Шаблон_2225.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2225,
};
FS['videos'].children.push('extraC824');
FS['extraC825'] = {
  name: 'Документ_2226.css',
  icon: '🎨',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2226,
};
FS['projects'].children.push('extraC825');
FS['extraC826'] = {
  name: 'Отчёт_2227.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2227,
};
FS['school'].children.push('extraC826');
FS['extraC827'] = {
  name: 'Заметка_2228.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2228,
};
FS['work'].children.push('extraC827');
FS['extraC828'] = {
  name: 'Проект_2229.zip',
  icon: '🗜️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2229,
};
FS['archive'].children.push('extraC828');
FS['extraC829'] = {
  name: 'Презентация_2230.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2230,
};
FS['backup'].children.push('extraC829');
FS['extraC830'] = {
  name: 'Таблица_2231.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2231,
};
FS['documents'].children.push('extraC830');
FS['extraC831'] = {
  name: 'Фото_2232.pptx',
  icon: '📊',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2232,
};
FS['pictures'].children.push('extraC831');
FS['extraC832'] = {
  name: 'Рисунок_2233.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2233,
};
FS['music'].children.push('extraC832');
FS['extraC833'] = {
  name: 'Трек_2234.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2234,
};
FS['downloads'].children.push('extraC833');
FS['extraC834'] = {
  name: 'Видео_2235.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2235,
};
FS['videos'].children.push('extraC834');
FS['extraC835'] = {
  name: 'Архив_2236.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2236,
};
FS['projects'].children.push('extraC835');
FS['extraC836'] = {
  name: 'Программа_2237.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2237,
};
FS['school'].children.push('extraC836');
FS['extraC837'] = {
  name: 'Инструкция_2238.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2238,
};
FS['work'].children.push('extraC837');
FS['extraC838'] = {
  name: 'Список_2239.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2239,
};
FS['archive'].children.push('extraC838');
FS['extraC839'] = {
  name: 'Черновик_2240.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2240,
};
FS['backup'].children.push('extraC839');
FS['extraC840'] = {
  name: 'Финал_2241.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2241,
};
FS['documents'].children.push('extraC840');
FS['extraC841'] = {
  name: 'Копия_2242.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2242,
};
FS['pictures'].children.push('extraC841');
FS['extraC842'] = {
  name: 'Резерв_2243.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2243,
};
FS['music'].children.push('extraC842');
FS['extraC843'] = {
  name: 'Материал_2244.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2244,
};
FS['downloads'].children.push('extraC843');
FS['extraC844'] = {
  name: 'Запись_2245.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2245,
};
FS['videos'].children.push('extraC844');
FS['extraC845'] = {
  name: 'Данные_2246.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2246,
};
FS['projects'].children.push('extraC845');
FS['extraC846'] = {
  name: 'Файл_2247.exe',
  icon: '💿',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2247,
};
FS['school'].children.push('extraC846');
FS['extraC847'] = {
  name: 'Элемент_2248.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2248,
};
FS['work'].children.push('extraC847');
FS['extraC848'] = {
  name: 'Заготовка_2249.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2249,
};
FS['archive'].children.push('extraC848');
FS['extraC849'] = {
  name: 'Шаблон_2250.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2250,
};
FS['backup'].children.push('extraC849');
FS['extraC850'] = {
  name: 'Документ_2251.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2251,
};
FS['documents'].children.push('extraC850');
FS['extraC851'] = {
  name: 'Отчёт_2252.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2252,
};
FS['pictures'].children.push('extraC851');
FS['extraC852'] = {
  name: 'Заметка_2253.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2253,
};
FS['music'].children.push('extraC852');
FS['extraC853'] = {
  name: 'Проект_2254.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2254,
};
FS['downloads'].children.push('extraC853');
FS['extraC854'] = {
  name: 'Презентация_2255.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2255,
};
FS['videos'].children.push('extraC854');
FS['extraC855'] = {
  name: 'Таблица_2256.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2256,
};
FS['projects'].children.push('extraC855');
FS['extraC856'] = {
  name: 'Фото_2257.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2257,
};
FS['school'].children.push('extraC856');
FS['extraC857'] = {
  name: 'Рисунок_2258.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2258,
};
FS['work'].children.push('extraC857');
FS['extraC858'] = {
  name: 'Трек_2259.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2259,
};
FS['archive'].children.push('extraC858');
FS['extraC859'] = {
  name: 'Видео_2260.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2260,
};
FS['backup'].children.push('extraC859');
FS['extraC860'] = {
  name: 'Архив_2261.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2261,
};
FS['documents'].children.push('extraC860');
FS['extraC861'] = {
  name: 'Программа_2262.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2262,
};
FS['pictures'].children.push('extraC861');
FS['extraC862'] = {
  name: 'Инструкция_2263.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2263,
};
FS['music'].children.push('extraC862');
FS['extraC863'] = {
  name: 'Список_2264.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2264,
};
FS['downloads'].children.push('extraC863');
FS['extraC864'] = {
  name: 'Черновик_2265.txt',
  icon: '📝',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2265,
};
FS['videos'].children.push('extraC864');
FS['extraC865'] = {
  name: 'Финал_2266.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2266,
};
FS['projects'].children.push('extraC865');
FS['extraC866'] = {
  name: 'Копия_2267.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2267,
};
FS['school'].children.push('extraC866');
FS['extraC867'] = {
  name: 'Резерв_2268.mp3',
  icon: '🎵',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2268,
};
FS['work'].children.push('extraC867');
FS['extraC868'] = {
  name: 'Материал_2269.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2269,
};
FS['archive'].children.push('extraC868');
FS['extraC869'] = {
  name: 'Запись_2270.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2270,
};
FS['backup'].children.push('extraC869');
FS['extraC870'] = {
  name: 'Данные_2271.docx',
  icon: '📘',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2271,
};
FS['documents'].children.push('extraC870');
FS['extraC871'] = {
  name: 'Файл_2272.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2272,
};
FS['pictures'].children.push('extraC871');
FS['extraC872'] = {
  name: 'Элемент_2273.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2273,
};
FS['music'].children.push('extraC872');
FS['extraC873'] = {
  name: 'Заготовка_2274.css',
  icon: '🎨',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2274,
};
FS['downloads'].children.push('extraC873');
FS['extraC874'] = {
  name: 'Шаблон_2275.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2275,
};
FS['videos'].children.push('extraC874');
FS['extraC875'] = {
  name: 'Документ_2276.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2276,
};
FS['projects'].children.push('extraC875');
FS['extraC876'] = {
  name: 'Отчёт_2277.zip',
  icon: '🗜️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2277,
};
FS['school'].children.push('extraC876');
FS['extraC877'] = {
  name: 'Заметка_2278.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2278,
};
FS['work'].children.push('extraC877');
FS['extraC878'] = {
  name: 'Проект_2279.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2279,
};
FS['archive'].children.push('extraC878');
FS['extraC879'] = {
  name: 'Презентация_2280.pptx',
  icon: '📊',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2280,
};
FS['backup'].children.push('extraC879');
FS['extraC880'] = {
  name: 'Таблица_2281.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2281,
};
FS['documents'].children.push('extraC880');
FS['extraC881'] = {
  name: 'Фото_2282.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2282,
};
FS['pictures'].children.push('extraC881');
FS['extraC882'] = {
  name: 'Рисунок_2283.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2283,
};
FS['music'].children.push('extraC882');
FS['extraC883'] = {
  name: 'Трек_2284.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2284,
};
FS['downloads'].children.push('extraC883');
FS['extraC884'] = {
  name: 'Видео_2285.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2285,
};
FS['videos'].children.push('extraC884');
FS['extraC885'] = {
  name: 'Архив_2286.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2286,
};
FS['projects'].children.push('extraC885');
FS['extraC886'] = {
  name: 'Программа_2287.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2287,
};
FS['school'].children.push('extraC886');
FS['extraC887'] = {
  name: 'Инструкция_2288.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2288,
};
FS['work'].children.push('extraC887');
FS['extraC888'] = {
  name: 'Список_2289.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2289,
};
FS['archive'].children.push('extraC888');
FS['extraC889'] = {
  name: 'Черновик_2290.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2290,
};
FS['backup'].children.push('extraC889');
FS['extraC890'] = {
  name: 'Финал_2291.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2291,
};
FS['documents'].children.push('extraC890');
FS['extraC891'] = {
  name: 'Копия_2292.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2292,
};
FS['pictures'].children.push('extraC891');
FS['extraC892'] = {
  name: 'Резерв_2293.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2293,
};
FS['music'].children.push('extraC892');
FS['extraC893'] = {
  name: 'Материал_2294.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2294,
};
FS['downloads'].children.push('extraC893');
FS['extraC894'] = {
  name: 'Запись_2295.exe',
  icon: '💿',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2295,
};
FS['videos'].children.push('extraC894');
FS['extraC895'] = {
  name: 'Данные_2296.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2296,
};
FS['projects'].children.push('extraC895');
FS['extraC896'] = {
  name: 'Файл_2297.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2297,
};
FS['school'].children.push('extraC896');
FS['extraC897'] = {
  name: 'Элемент_2298.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2298,
};
FS['work'].children.push('extraC897');
FS['extraC898'] = {
  name: 'Заготовка_2299.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2299,
};
FS['archive'].children.push('extraC898');
FS['extraC899'] = {
  name: 'Шаблон_2300.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2300,
};
FS['backup'].children.push('extraC899');
FS['extraC900'] = {
  name: 'Документ_2301.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2301,
};
FS['documents'].children.push('extraC900');
FS['extraC901'] = {
  name: 'Отчёт_2302.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2302,
};
FS['pictures'].children.push('extraC901');
FS['extraC902'] = {
  name: 'Заметка_2303.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2303,
};
FS['music'].children.push('extraC902');
FS['extraC903'] = {
  name: 'Проект_2304.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2304,
};
FS['downloads'].children.push('extraC903');
FS['extraC904'] = {
  name: 'Презентация_2305.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2305,
};
FS['videos'].children.push('extraC904');
FS['extraC905'] = {
  name: 'Таблица_2306.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2306,
};
FS['projects'].children.push('extraC905');
FS['extraC906'] = {
  name: 'Фото_2307.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2307,
};
FS['school'].children.push('extraC906');
FS['extraC907'] = {
  name: 'Рисунок_2308.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2308,
};
FS['work'].children.push('extraC907');
FS['extraC908'] = {
  name: 'Трек_2309.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2309,
};
FS['archive'].children.push('extraC908');
FS['extraC909'] = {
  name: 'Видео_2310.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2310,
};
FS['backup'].children.push('extraC909');
FS['extraC910'] = {
  name: 'Архив_2311.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2311,
};
FS['documents'].children.push('extraC910');
FS['extraC911'] = {
  name: 'Программа_2312.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2312,
};
FS['pictures'].children.push('extraC911');
FS['extraC912'] = {
  name: 'Инструкция_2313.txt',
  icon: '📝',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2313,
};
FS['music'].children.push('extraC912');
FS['extraC913'] = {
  name: 'Список_2314.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2314,
};
FS['downloads'].children.push('extraC913');
FS['extraC914'] = {
  name: 'Черновик_2315.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2315,
};
FS['videos'].children.push('extraC914');
FS['extraC915'] = {
  name: 'Финал_2316.mp3',
  icon: '🎵',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2316,
};
FS['projects'].children.push('extraC915');
FS['extraC916'] = {
  name: 'Копия_2317.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2317,
};
FS['school'].children.push('extraC916');
FS['extraC917'] = {
  name: 'Резерв_2318.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2318,
};
FS['work'].children.push('extraC917');
FS['extraC918'] = {
  name: 'Материал_2319.docx',
  icon: '📘',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2319,
};
FS['archive'].children.push('extraC918');
FS['extraC919'] = {
  name: 'Запись_2320.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2320,
};
FS['backup'].children.push('extraC919');
FS['extraC920'] = {
  name: 'Данные_2321.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2321,
};
FS['documents'].children.push('extraC920');
FS['extraC921'] = {
  name: 'Файл_2322.css',
  icon: '🎨',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2322,
};
FS['pictures'].children.push('extraC921');
FS['extraC922'] = {
  name: 'Элемент_2323.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2323,
};
FS['music'].children.push('extraC922');
FS['extraC923'] = {
  name: 'Заготовка_2324.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2324,
};
FS['downloads'].children.push('extraC923');
FS['extraC924'] = {
  name: 'Шаблон_2325.zip',
  icon: '🗜️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2325,
};
FS['videos'].children.push('extraC924');
FS['extraC925'] = {
  name: 'Документ_2326.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2326,
};
FS['projects'].children.push('extraC925');
FS['extraC926'] = {
  name: 'Отчёт_2327.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2327,
};
FS['school'].children.push('extraC926');
FS['extraC927'] = {
  name: 'Заметка_2328.pptx',
  icon: '📊',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2328,
};
FS['work'].children.push('extraC927');
FS['extraC928'] = {
  name: 'Проект_2329.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2329,
};
FS['archive'].children.push('extraC928');
FS['extraC929'] = {
  name: 'Презентация_2330.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2330,
};
FS['backup'].children.push('extraC929');
FS['extraC930'] = {
  name: 'Таблица_2331.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2331,
};
FS['documents'].children.push('extraC930');
FS['extraC931'] = {
  name: 'Фото_2332.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2332,
};
FS['pictures'].children.push('extraC931');
FS['extraC932'] = {
  name: 'Рисунок_2333.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2333,
};
FS['music'].children.push('extraC932');
FS['extraC933'] = {
  name: 'Трек_2334.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2334,
};
FS['downloads'].children.push('extraC933');
FS['extraC934'] = {
  name: 'Видео_2335.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2335,
};
FS['videos'].children.push('extraC934');
FS['extraC935'] = {
  name: 'Архив_2336.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2336,
};
FS['projects'].children.push('extraC935');
FS['extraC936'] = {
  name: 'Программа_2337.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2337,
};
FS['school'].children.push('extraC936');
FS['extraC937'] = {
  name: 'Инструкция_2338.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2338,
};
FS['work'].children.push('extraC937');
FS['extraC938'] = {
  name: 'Список_2339.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2339,
};
FS['archive'].children.push('extraC938');
FS['extraC939'] = {
  name: 'Черновик_2340.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2340,
};
FS['backup'].children.push('extraC939');
FS['extraC940'] = {
  name: 'Финал_2341.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2341,
};
FS['documents'].children.push('extraC940');
FS['extraC941'] = {
  name: 'Копия_2342.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2342,
};
FS['pictures'].children.push('extraC941');
FS['extraC942'] = {
  name: 'Резерв_2343.exe',
  icon: '💿',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2343,
};
FS['music'].children.push('extraC942');
FS['extraC943'] = {
  name: 'Материал_2344.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2344,
};
FS['downloads'].children.push('extraC943');
FS['extraC944'] = {
  name: 'Запись_2345.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2345,
};
FS['videos'].children.push('extraC944');
FS['extraC945'] = {
  name: 'Данные_2346.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2346,
};
FS['projects'].children.push('extraC945');
FS['extraC946'] = {
  name: 'Файл_2347.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2347,
};
FS['school'].children.push('extraC946');
FS['extraC947'] = {
  name: 'Элемент_2348.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2348,
};
FS['work'].children.push('extraC947');
FS['extraC948'] = {
  name: 'Заготовка_2349.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2349,
};
FS['archive'].children.push('extraC948');
FS['extraC949'] = {
  name: 'Шаблон_2350.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2350,
};
FS['backup'].children.push('extraC949');
FS['extraC950'] = {
  name: 'Документ_2351.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2351,
};
FS['documents'].children.push('extraC950');
FS['extraC951'] = {
  name: 'Отчёт_2352.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2352,
};
FS['pictures'].children.push('extraC951');
FS['extraC952'] = {
  name: 'Заметка_2353.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2353,
};
FS['music'].children.push('extraC952');
FS['extraC953'] = {
  name: 'Проект_2354.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2354,
};
FS['downloads'].children.push('extraC953');
FS['extraC954'] = {
  name: 'Презентация_2355.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2355,
};
FS['videos'].children.push('extraC954');
FS['extraC955'] = {
  name: 'Таблица_2356.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2356,
};
FS['projects'].children.push('extraC955');
FS['extraC956'] = {
  name: 'Фото_2357.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2357,
};
FS['school'].children.push('extraC956');
FS['extraC957'] = {
  name: 'Рисунок_2358.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2358,
};
FS['work'].children.push('extraC957');
FS['extraC958'] = {
  name: 'Трек_2359.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2359,
};
FS['archive'].children.push('extraC958');
FS['extraC959'] = {
  name: 'Видео_2360.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2360,
};
FS['backup'].children.push('extraC959');
FS['extraC960'] = {
  name: 'Архив_2361.txt',
  icon: '📝',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2361,
};
FS['documents'].children.push('extraC960');
FS['extraC961'] = {
  name: 'Программа_2362.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2362,
};
FS['pictures'].children.push('extraC961');
FS['extraC962'] = {
  name: 'Инструкция_2363.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2363,
};
FS['music'].children.push('extraC962');
FS['extraC963'] = {
  name: 'Список_2364.mp3',
  icon: '🎵',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2364,
};
FS['downloads'].children.push('extraC963');
FS['extraC964'] = {
  name: 'Черновик_2365.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2365,
};
FS['videos'].children.push('extraC964');
FS['extraC965'] = {
  name: 'Финал_2366.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2366,
};
FS['projects'].children.push('extraC965');
FS['extraC966'] = {
  name: 'Копия_2367.docx',
  icon: '📘',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2367,
};
FS['school'].children.push('extraC966');
FS['extraC967'] = {
  name: 'Резерв_2368.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2368,
};
FS['work'].children.push('extraC967');
FS['extraC968'] = {
  name: 'Материал_2369.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2369,
};
FS['archive'].children.push('extraC968');
FS['extraC969'] = {
  name: 'Запись_2370.css',
  icon: '🎨',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2370,
};
FS['backup'].children.push('extraC969');
FS['extraC970'] = {
  name: 'Данные_2371.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2371,
};
FS['documents'].children.push('extraC970');
FS['extraC971'] = {
  name: 'Файл_2372.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2372,
};
FS['pictures'].children.push('extraC971');
FS['extraC972'] = {
  name: 'Элемент_2373.zip',
  icon: '🗜️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2373,
};
FS['music'].children.push('extraC972');
FS['extraC973'] = {
  name: 'Заготовка_2374.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2374,
};
FS['downloads'].children.push('extraC973');
FS['extraC974'] = {
  name: 'Шаблон_2375.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2375,
};
FS['videos'].children.push('extraC974');
FS['extraC975'] = {
  name: 'Документ_2376.pptx',
  icon: '📊',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2376,
};
FS['projects'].children.push('extraC975');
FS['extraC976'] = {
  name: 'Отчёт_2377.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2377,
};
FS['school'].children.push('extraC976');
FS['extraC977'] = {
  name: 'Заметка_2378.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2378,
};
FS['work'].children.push('extraC977');
FS['extraC978'] = {
  name: 'Проект_2379.png',
  icon: '🖼️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2379,
};
FS['archive'].children.push('extraC978');
FS['extraC979'] = {
  name: 'Презентация_2380.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2380,
};
FS['backup'].children.push('extraC979');
FS['extraC980'] = {
  name: 'Таблица_2381.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2381,
};
FS['documents'].children.push('extraC980');
FS['extraC981'] = {
  name: 'Фото_2382.pdf',
  icon: '📕',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2382,
};
FS['pictures'].children.push('extraC981');
FS['extraC982'] = {
  name: 'Рисунок_2383.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2383,
};
FS['music'].children.push('extraC982');
FS['extraC983'] = {
  name: 'Трек_2384.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2384,
};
FS['downloads'].children.push('extraC983');
FS['extraC984'] = {
  name: 'Видео_2385.js',
  icon: '💻',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2385,
};
FS['videos'].children.push('extraC984');
FS['extraC985'] = {
  name: 'Архив_2386.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2386,
};
FS['projects'].children.push('extraC985');
FS['extraC986'] = {
  name: 'Программа_2387.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2387,
};
FS['school'].children.push('extraC986');
FS['extraC987'] = {
  name: 'Инструкция_2388.py',
  icon: '🐍',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2388,
};
FS['work'].children.push('extraC987');
FS['extraC988'] = {
  name: 'Список_2389.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2389,
};
FS['archive'].children.push('extraC988');
FS['extraC989'] = {
  name: 'Черновик_2390.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2390,
};
FS['backup'].children.push('extraC989');
FS['extraC990'] = {
  name: 'Финал_2391.exe',
  icon: '💿',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2391,
};
FS['documents'].children.push('extraC990');
FS['extraC991'] = {
  name: 'Копия_2392.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2392,
};
FS['pictures'].children.push('extraC991');
FS['extraC992'] = {
  name: 'Резерв_2393.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2393,
};
FS['music'].children.push('extraC992');
FS['extraC993'] = {
  name: 'Материал_2394.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2394,
};
FS['downloads'].children.push('extraC993');
FS['extraC994'] = {
  name: 'Запись_2395.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2395,
};
FS['videos'].children.push('extraC994');
FS['extraC995'] = {
  name: 'Данные_2396.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2396,
};
FS['projects'].children.push('extraC995');
FS['extraC996'] = {
  name: 'Файл_2397.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2397,
};
FS['school'].children.push('extraC996');
FS['extraC997'] = {
  name: 'Элемент_2398.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2398,
};
FS['work'].children.push('extraC997');
FS['extraC998'] = {
  name: 'Заготовка_2399.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2399,
};
FS['archive'].children.push('extraC998');
FS['extraC999'] = {
  name: 'Шаблон_2400.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2400,
};
FS['backup'].children.push('extraC999');
FS['extraC1000'] = {
  name: 'Документ_2401.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2401,
};
FS['documents'].children.push('extraC1000');
FS['extraC1001'] = {
  name: 'Отчёт_2402.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2402,
};
FS['pictures'].children.push('extraC1001');
FS['extraC1002'] = {
  name: 'Заметка_2403.html',
  icon: '🌐',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2403,
};
FS['music'].children.push('extraC1002');
FS['extraC1003'] = {
  name: 'Проект_2404.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2404,
};
FS['downloads'].children.push('extraC1003');
FS['extraC1004'] = {
  name: 'Презентация_2405.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2405,
};
FS['videos'].children.push('extraC1004');
FS['extraC1005'] = {
  name: 'Таблица_2406.md',
  icon: '📝',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2406,
};
FS['projects'].children.push('extraC1005');
FS['extraC1006'] = {
  name: 'Фото_2407.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2407,
};
FS['school'].children.push('extraC1006');
FS['extraC1007'] = {
  name: 'Рисунок_2408.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2408,
};
FS['work'].children.push('extraC1007');
FS['extraC1008'] = {
  name: 'Трек_2409.txt',
  icon: '📝',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2409,
};
FS['archive'].children.push('extraC1008');
FS['extraC1009'] = {
  name: 'Видео_2410.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2410,
};
FS['backup'].children.push('extraC1009');
FS['extraC1010'] = {
  name: 'Архив_2411.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2411,
};
FS['documents'].children.push('extraC1010');
FS['extraC1011'] = {
  name: 'Программа_2412.mp3',
  icon: '🎵',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2412,
};
FS['pictures'].children.push('extraC1011');
FS['extraC1012'] = {
  name: 'Инструкция_2413.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2413,
};
FS['music'].children.push('extraC1012');
FS['extraC1013'] = {
  name: 'Список_2414.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2414,
};
FS['downloads'].children.push('extraC1013');
FS['extraC1014'] = {
  name: 'Черновик_2415.docx',
  icon: '📘',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2415,
};
FS['videos'].children.push('extraC1014');
FS['extraC1015'] = {
  name: 'Финал_2416.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2416,
};
FS['projects'].children.push('extraC1015');
FS['extraC1016'] = {
  name: 'Копия_2417.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2417,
};
FS['school'].children.push('extraC1016');
FS['extraC1017'] = {
  name: 'Резерв_2418.css',
  icon: '🎨',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2418,
};
FS['work'].children.push('extraC1017');
FS['extraC1018'] = {
  name: 'Материал_2419.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2419,
};
FS['archive'].children.push('extraC1018');
FS['extraC1019'] = {
  name: 'Запись_2420.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2420,
};
FS['backup'].children.push('extraC1019');
FS['extraC1020'] = {
  name: 'Данные_2421.zip',
  icon: '🗜️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2421,
};
FS['documents'].children.push('extraC1020');
FS['extraC1021'] = {
  name: 'Файл_2422.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2422,
};
FS['pictures'].children.push('extraC1021');
FS['extraC1022'] = {
  name: 'Элемент_2423.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2423,
};
FS['music'].children.push('extraC1022');
FS['extraC1023'] = {
  name: 'Заготовка_2424.pptx',
  icon: '📊',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2424,
};
FS['downloads'].children.push('extraC1023');
FS['extraC1024'] = {
  name: 'Шаблон_2425.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2425,
};
FS['videos'].children.push('extraC1024');
FS['extraC1025'] = {
  name: 'Документ_2426.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2426,
};
FS['projects'].children.push('extraC1025');
FS['extraC1026'] = {
  name: 'Отчёт_2427.png',
  icon: '🖼️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2427,
};
FS['school'].children.push('extraC1026');
FS['extraC1027'] = {
  name: 'Заметка_2428.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2428,
};
FS['work'].children.push('extraC1027');
FS['extraC1028'] = {
  name: 'Проект_2429.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2429,
};
FS['archive'].children.push('extraC1028');
FS['extraC1029'] = {
  name: 'Презентация_2430.pdf',
  icon: '📕',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2430,
};
FS['backup'].children.push('extraC1029');
FS['extraC1030'] = {
  name: 'Таблица_2431.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2431,
};
FS['documents'].children.push('extraC1030');
FS['extraC1031'] = {
  name: 'Фото_2432.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2432,
};
FS['pictures'].children.push('extraC1031');
FS['extraC1032'] = {
  name: 'Рисунок_2433.js',
  icon: '💻',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2433,
};
FS['music'].children.push('extraC1032');
FS['extraC1033'] = {
  name: 'Трек_2434.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2434,
};
FS['downloads'].children.push('extraC1033');
FS['extraC1034'] = {
  name: 'Видео_2435.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2435,
};
FS['videos'].children.push('extraC1034');
FS['extraC1035'] = {
  name: 'Архив_2436.py',
  icon: '🐍',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2436,
};
FS['projects'].children.push('extraC1035');
FS['extraC1036'] = {
  name: 'Программа_2437.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2437,
};
FS['school'].children.push('extraC1036');
FS['extraC1037'] = {
  name: 'Инструкция_2438.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2438,
};
FS['work'].children.push('extraC1037');
FS['extraC1038'] = {
  name: 'Список_2439.exe',
  icon: '💿',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2439,
};
FS['archive'].children.push('extraC1038');
FS['extraC1039'] = {
  name: 'Черновик_2440.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2440,
};
FS['backup'].children.push('extraC1039');
FS['extraC1040'] = {
  name: 'Финал_2441.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2441,
};
FS['documents'].children.push('extraC1040');
FS['extraC1041'] = {
  name: 'Копия_2442.jpg',
  icon: '🖼️',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2442,
};
FS['pictures'].children.push('extraC1041');
FS['extraC1042'] = {
  name: 'Резерв_2443.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2443,
};
FS['music'].children.push('extraC1042');
FS['extraC1043'] = {
  name: 'Материал_2444.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2444,
};
FS['downloads'].children.push('extraC1043');
FS['extraC1044'] = {
  name: 'Запись_2445.mp4',
  icon: '🎬',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2445,
};
FS['videos'].children.push('extraC1044');
FS['extraC1045'] = {
  name: 'Данные_2446.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2446,
};
FS['projects'].children.push('extraC1045');
FS['extraC1046'] = {
  name: 'Файл_2447.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2447,
};
FS['school'].children.push('extraC1046');
FS['extraC1047'] = {
  name: 'Элемент_2448.xlsx',
  icon: '📗',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2448,
};
FS['work'].children.push('extraC1047');
FS['extraC1048'] = {
  name: 'Заготовка_2449.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2449,
};
FS['archive'].children.push('extraC1048');
FS['extraC1049'] = {
  name: 'Шаблон_2450.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2450,
};
FS['backup'].children.push('extraC1049');
FS['extraC1050'] = {
  name: 'Документ_2451.html',
  icon: '🌐',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2451,
};
FS['documents'].children.push('extraC1050');
FS['extraC1051'] = {
  name: 'Отчёт_2452.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2452,
};
FS['pictures'].children.push('extraC1051');
FS['extraC1052'] = {
  name: 'Заметка_2453.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2453,
};
FS['music'].children.push('extraC1052');
FS['extraC1053'] = {
  name: 'Проект_2454.md',
  icon: '📝',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2454,
};
FS['downloads'].children.push('extraC1053');
FS['extraC1054'] = {
  name: 'Презентация_2455.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2455,
};
FS['videos'].children.push('extraC1054');
FS['extraC1055'] = {
  name: 'Таблица_2456.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2456,
};
FS['projects'].children.push('extraC1055');
FS['extraC1056'] = {
  name: 'Фото_2457.txt',
  icon: '📝',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2457,
};
FS['school'].children.push('extraC1056');
FS['extraC1057'] = {
  name: 'Рисунок_2458.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2458,
};
FS['work'].children.push('extraC1057');
FS['extraC1058'] = {
  name: 'Трек_2459.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2459,
};
FS['archive'].children.push('extraC1058');
FS['extraC1059'] = {
  name: 'Видео_2460.mp3',
  icon: '🎵',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2460,
};
FS['backup'].children.push('extraC1059');
FS['extraC1060'] = {
  name: 'Архив_2461.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2461,
};
FS['documents'].children.push('extraC1060');
FS['extraC1061'] = {
  name: 'Программа_2462.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2462,
};
FS['pictures'].children.push('extraC1061');
FS['extraC1062'] = {
  name: 'Инструкция_2463.docx',
  icon: '📘',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2463,
};
FS['music'].children.push('extraC1062');
FS['extraC1063'] = {
  name: 'Список_2464.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2464,
};
FS['downloads'].children.push('extraC1063');
FS['extraC1064'] = {
  name: 'Черновик_2465.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2465,
};
FS['videos'].children.push('extraC1064');
FS['extraC1065'] = {
  name: 'Финал_2466.css',
  icon: '🎨',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2466,
};
FS['projects'].children.push('extraC1065');
FS['extraC1066'] = {
  name: 'Копия_2467.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2467,
};
FS['school'].children.push('extraC1066');
FS['extraC1067'] = {
  name: 'Резерв_2468.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2468,
};
FS['work'].children.push('extraC1067');
FS['extraC1068'] = {
  name: 'Материал_2469.zip',
  icon: '🗜️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2469,
};
FS['archive'].children.push('extraC1068');
FS['extraC1069'] = {
  name: 'Запись_2470.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2470,
};
FS['backup'].children.push('extraC1069');
FS['extraC1070'] = {
  name: 'Данные_2471.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2471,
};
FS['documents'].children.push('extraC1070');
FS['extraC1071'] = {
  name: 'Файл_2472.pptx',
  icon: '📊',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2472,
};
FS['pictures'].children.push('extraC1071');
FS['extraC1072'] = {
  name: 'Элемент_2473.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2473,
};
FS['music'].children.push('extraC1072');
FS['extraC1073'] = {
  name: 'Заготовка_2474.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2474,
};
FS['downloads'].children.push('extraC1073');
FS['extraC1074'] = {
  name: 'Шаблон_2475.png',
  icon: '🖼️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2475,
};
FS['videos'].children.push('extraC1074');
FS['extraC1075'] = {
  name: 'Документ_2476.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2476,
};
FS['projects'].children.push('extraC1075');
FS['extraC1076'] = {
  name: 'Отчёт_2477.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2477,
};
FS['school'].children.push('extraC1076');
FS['extraC1077'] = {
  name: 'Заметка_2478.pdf',
  icon: '📕',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2478,
};
FS['work'].children.push('extraC1077');
FS['extraC1078'] = {
  name: 'Проект_2479.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2479,
};
FS['archive'].children.push('extraC1078');
FS['extraC1079'] = {
  name: 'Презентация_2480.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2480,
};
FS['backup'].children.push('extraC1079');
FS['extraC1080'] = {
  name: 'Таблица_2481.js',
  icon: '💻',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2481,
};
FS['documents'].children.push('extraC1080');
FS['extraC1081'] = {
  name: 'Фото_2482.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2482,
};
FS['pictures'].children.push('extraC1081');
FS['extraC1082'] = {
  name: 'Рисунок_2483.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2483,
};
FS['music'].children.push('extraC1082');
FS['extraC1083'] = {
  name: 'Трек_2484.py',
  icon: '🐍',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2484,
};
FS['downloads'].children.push('extraC1083');
FS['extraC1084'] = {
  name: 'Видео_2485.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2485,
};
FS['videos'].children.push('extraC1084');
FS['extraC1085'] = {
  name: 'Архив_2486.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2486,
};
FS['projects'].children.push('extraC1085');
FS['extraC1086'] = {
  name: 'Программа_2487.exe',
  icon: '💿',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2487,
};
FS['school'].children.push('extraC1086');
FS['extraC1087'] = {
  name: 'Инструкция_2488.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2488,
};
FS['work'].children.push('extraC1087');
FS['extraC1088'] = {
  name: 'Список_2489.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2489,
};
FS['archive'].children.push('extraC1088');
FS['extraC1089'] = {
  name: 'Черновик_2490.jpg',
  icon: '🖼️',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2490,
};
FS['backup'].children.push('extraC1089');
FS['extraC1090'] = {
  name: 'Финал_2491.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2491,
};
FS['documents'].children.push('extraC1090');
FS['extraC1091'] = {
  name: 'Копия_2492.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2492,
};
FS['pictures'].children.push('extraC1091');
FS['extraC1092'] = {
  name: 'Резерв_2493.mp4',
  icon: '🎬',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2493,
};
FS['music'].children.push('extraC1092');
FS['extraC1093'] = {
  name: 'Материал_2494.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2494,
};
FS['downloads'].children.push('extraC1093');
FS['extraC1094'] = {
  name: 'Запись_2495.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2495,
};
FS['videos'].children.push('extraC1094');
FS['extraC1095'] = {
  name: 'Данные_2496.xlsx',
  icon: '📗',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2496,
};
FS['projects'].children.push('extraC1095');
FS['extraC1096'] = {
  name: 'Файл_2497.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2497,
};
FS['school'].children.push('extraC1096');
FS['extraC1097'] = {
  name: 'Элемент_2498.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2498,
};
FS['work'].children.push('extraC1097');
FS['extraC1098'] = {
  name: 'Заготовка_2499.html',
  icon: '🌐',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2499,
};
FS['archive'].children.push('extraC1098');
FS['extraC1099'] = {
  name: 'Шаблон_2500.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2500,
};
FS['backup'].children.push('extraC1099');
FS['extraC1100'] = {
  name: 'Документ_2501.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2501,
};
FS['documents'].children.push('extraC1100');
FS['extraC1101'] = {
  name: 'Отчёт_2502.md',
  icon: '📝',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2502,
};
FS['pictures'].children.push('extraC1101');
FS['extraC1102'] = {
  name: 'Заметка_2503.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2503,
};
FS['music'].children.push('extraC1102');
FS['extraC1103'] = {
  name: 'Проект_2504.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2504,
};
FS['downloads'].children.push('extraC1103');
FS['extraC1104'] = {
  name: 'Презентация_2505.txt',
  icon: '📝',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2505,
};
FS['videos'].children.push('extraC1104');
FS['extraC1105'] = {
  name: 'Таблица_2506.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2506,
};
FS['projects'].children.push('extraC1105');
FS['extraC1106'] = {
  name: 'Фото_2507.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2507,
};
FS['school'].children.push('extraC1106');
FS['extraC1107'] = {
  name: 'Рисунок_2508.mp3',
  icon: '🎵',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2508,
};
FS['work'].children.push('extraC1107');
FS['extraC1108'] = {
  name: 'Трек_2509.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2509,
};
FS['archive'].children.push('extraC1108');
FS['extraC1109'] = {
  name: 'Видео_2510.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2510,
};
FS['backup'].children.push('extraC1109');
FS['extraC1110'] = {
  name: 'Архив_2511.docx',
  icon: '📘',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2511,
};
FS['documents'].children.push('extraC1110');
FS['extraC1111'] = {
  name: 'Программа_2512.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2512,
};
FS['pictures'].children.push('extraC1111');
FS['extraC1112'] = {
  name: 'Инструкция_2513.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2513,
};
FS['music'].children.push('extraC1112');
FS['extraC1113'] = {
  name: 'Список_2514.css',
  icon: '🎨',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2514,
};
FS['downloads'].children.push('extraC1113');
FS['extraC1114'] = {
  name: 'Черновик_2515.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2515,
};
FS['videos'].children.push('extraC1114');
FS['extraC1115'] = {
  name: 'Финал_2516.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2516,
};
FS['projects'].children.push('extraC1115');
FS['extraC1116'] = {
  name: 'Копия_2517.zip',
  icon: '🗜️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2517,
};
FS['school'].children.push('extraC1116');
FS['extraC1117'] = {
  name: 'Резерв_2518.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2518,
};
FS['work'].children.push('extraC1117');
FS['extraC1118'] = {
  name: 'Материал_2519.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2519,
};
FS['archive'].children.push('extraC1118');
FS['extraC1119'] = {
  name: 'Запись_2520.pptx',
  icon: '📊',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2520,
};
FS['backup'].children.push('extraC1119');
FS['extraC1120'] = {
  name: 'Данные_2521.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2521,
};
FS['documents'].children.push('extraC1120');
FS['extraC1121'] = {
  name: 'Файл_2522.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2522,
};
FS['pictures'].children.push('extraC1121');
FS['extraC1122'] = {
  name: 'Элемент_2523.png',
  icon: '🖼️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2523,
};
FS['music'].children.push('extraC1122');
FS['extraC1123'] = {
  name: 'Заготовка_2524.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2524,
};
FS['downloads'].children.push('extraC1123');
FS['extraC1124'] = {
  name: 'Шаблон_2525.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2525,
};
FS['videos'].children.push('extraC1124');
FS['extraC1125'] = {
  name: 'Документ_2526.pdf',
  icon: '📕',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2526,
};
FS['projects'].children.push('extraC1125');
FS['extraC1126'] = {
  name: 'Отчёт_2527.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2527,
};
FS['school'].children.push('extraC1126');
FS['extraC1127'] = {
  name: 'Заметка_2528.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2528,
};
FS['work'].children.push('extraC1127');
FS['extraC1128'] = {
  name: 'Проект_2529.js',
  icon: '💻',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2529,
};
FS['archive'].children.push('extraC1128');
FS['extraC1129'] = {
  name: 'Презентация_2530.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2530,
};
FS['backup'].children.push('extraC1129');
FS['extraC1130'] = {
  name: 'Таблица_2531.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2531,
};
FS['documents'].children.push('extraC1130');
FS['extraC1131'] = {
  name: 'Фото_2532.py',
  icon: '🐍',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2532,
};
FS['pictures'].children.push('extraC1131');
FS['extraC1132'] = {
  name: 'Рисунок_2533.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2533,
};
FS['music'].children.push('extraC1132');
FS['extraC1133'] = {
  name: 'Трек_2534.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2534,
};
FS['downloads'].children.push('extraC1133');
FS['extraC1134'] = {
  name: 'Видео_2535.exe',
  icon: '💿',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2535,
};
FS['videos'].children.push('extraC1134');
FS['extraC1135'] = {
  name: 'Архив_2536.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2536,
};
FS['projects'].children.push('extraC1135');
FS['extraC1136'] = {
  name: 'Программа_2537.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2537,
};
FS['school'].children.push('extraC1136');
FS['extraC1137'] = {
  name: 'Инструкция_2538.jpg',
  icon: '🖼️',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2538,
};
FS['work'].children.push('extraC1137');
FS['extraC1138'] = {
  name: 'Список_2539.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2539,
};
FS['archive'].children.push('extraC1138');
FS['extraC1139'] = {
  name: 'Черновик_2540.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2540,
};
FS['backup'].children.push('extraC1139');
FS['extraC1140'] = {
  name: 'Финал_2541.mp4',
  icon: '🎬',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2541,
};
FS['documents'].children.push('extraC1140');
FS['extraC1141'] = {
  name: 'Копия_2542.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2542,
};
FS['pictures'].children.push('extraC1141');
FS['extraC1142'] = {
  name: 'Резерв_2543.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2543,
};
FS['music'].children.push('extraC1142');
FS['extraC1143'] = {
  name: 'Материал_2544.xlsx',
  icon: '📗',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2544,
};
FS['downloads'].children.push('extraC1143');
FS['extraC1144'] = {
  name: 'Запись_2545.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2545,
};
FS['videos'].children.push('extraC1144');
FS['extraC1145'] = {
  name: 'Данные_2546.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2546,
};
FS['projects'].children.push('extraC1145');
FS['extraC1146'] = {
  name: 'Файл_2547.html',
  icon: '🌐',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2547,
};
FS['school'].children.push('extraC1146');
FS['extraC1147'] = {
  name: 'Элемент_2548.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2548,
};
FS['work'].children.push('extraC1147');
FS['extraC1148'] = {
  name: 'Заготовка_2549.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2549,
};
FS['archive'].children.push('extraC1148');
FS['extraC1149'] = {
  name: 'Шаблон_2550.md',
  icon: '📝',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2550,
};
FS['backup'].children.push('extraC1149');
FS['extraC1150'] = {
  name: 'Документ_2551.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2551,
};
FS['documents'].children.push('extraC1150');
FS['extraC1151'] = {
  name: 'Отчёт_2552.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2552,
};
FS['pictures'].children.push('extraC1151');
FS['extraC1152'] = {
  name: 'Заметка_2553.txt',
  icon: '📝',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2553,
};
FS['music'].children.push('extraC1152');
FS['extraC1153'] = {
  name: 'Проект_2554.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2554,
};
FS['downloads'].children.push('extraC1153');
FS['extraC1154'] = {
  name: 'Презентация_2555.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2555,
};
FS['videos'].children.push('extraC1154');
FS['extraC1155'] = {
  name: 'Таблица_2556.mp3',
  icon: '🎵',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2556,
};
FS['projects'].children.push('extraC1155');
FS['extraC1156'] = {
  name: 'Фото_2557.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2557,
};
FS['school'].children.push('extraC1156');
FS['extraC1157'] = {
  name: 'Рисунок_2558.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2558,
};
FS['work'].children.push('extraC1157');
FS['extraC1158'] = {
  name: 'Трек_2559.docx',
  icon: '📘',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2559,
};
FS['archive'].children.push('extraC1158');
FS['extraC1159'] = {
  name: 'Видео_2560.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2560,
};
FS['backup'].children.push('extraC1159');
FS['extraC1160'] = {
  name: 'Архив_2561.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2561,
};
FS['documents'].children.push('extraC1160');
FS['extraC1161'] = {
  name: 'Программа_2562.css',
  icon: '🎨',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2562,
};
FS['pictures'].children.push('extraC1161');
FS['extraC1162'] = {
  name: 'Инструкция_2563.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2563,
};
FS['music'].children.push('extraC1162');
FS['extraC1163'] = {
  name: 'Список_2564.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2564,
};
FS['downloads'].children.push('extraC1163');
FS['extraC1164'] = {
  name: 'Черновик_2565.zip',
  icon: '🗜️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2565,
};
FS['videos'].children.push('extraC1164');
FS['extraC1165'] = {
  name: 'Финал_2566.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2566,
};
FS['projects'].children.push('extraC1165');
FS['extraC1166'] = {
  name: 'Копия_2567.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2567,
};
FS['school'].children.push('extraC1166');
FS['extraC1167'] = {
  name: 'Резерв_2568.pptx',
  icon: '📊',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2568,
};
FS['work'].children.push('extraC1167');
FS['extraC1168'] = {
  name: 'Материал_2569.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2569,
};
FS['archive'].children.push('extraC1168');
FS['extraC1169'] = {
  name: 'Запись_2570.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2570,
};
FS['backup'].children.push('extraC1169');
FS['extraC1170'] = {
  name: 'Данные_2571.png',
  icon: '🖼️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2571,
};
FS['documents'].children.push('extraC1170');
FS['extraC1171'] = {
  name: 'Файл_2572.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2572,
};
FS['pictures'].children.push('extraC1171');
FS['extraC1172'] = {
  name: 'Элемент_2573.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2573,
};
FS['music'].children.push('extraC1172');
FS['extraC1173'] = {
  name: 'Заготовка_2574.pdf',
  icon: '📕',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2574,
};
FS['downloads'].children.push('extraC1173');
FS['extraC1174'] = {
  name: 'Шаблон_2575.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2575,
};
FS['videos'].children.push('extraC1174');
FS['extraC1175'] = {
  name: 'Документ_2576.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2576,
};
FS['projects'].children.push('extraC1175');
FS['extraC1176'] = {
  name: 'Отчёт_2577.js',
  icon: '💻',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2577,
};
FS['school'].children.push('extraC1176');
FS['extraC1177'] = {
  name: 'Заметка_2578.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2578,
};
FS['work'].children.push('extraC1177');
FS['extraC1178'] = {
  name: 'Проект_2579.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2579,
};
FS['archive'].children.push('extraC1178');
FS['extraC1179'] = {
  name: 'Презентация_2580.py',
  icon: '🐍',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2580,
};
FS['backup'].children.push('extraC1179');
FS['extraC1180'] = {
  name: 'Таблица_2581.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2581,
};
FS['documents'].children.push('extraC1180');
FS['extraC1181'] = {
  name: 'Фото_2582.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2582,
};
FS['pictures'].children.push('extraC1181');
FS['extraC1182'] = {
  name: 'Рисунок_2583.exe',
  icon: '💿',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2583,
};
FS['music'].children.push('extraC1182');
FS['extraC1183'] = {
  name: 'Трек_2584.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2584,
};
FS['downloads'].children.push('extraC1183');
FS['extraC1184'] = {
  name: 'Видео_2585.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2585,
};
FS['videos'].children.push('extraC1184');
FS['extraC1185'] = {
  name: 'Архив_2586.jpg',
  icon: '🖼️',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2586,
};
FS['projects'].children.push('extraC1185');
FS['extraC1186'] = {
  name: 'Программа_2587.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2587,
};
FS['school'].children.push('extraC1186');
FS['extraC1187'] = {
  name: 'Инструкция_2588.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2588,
};
FS['work'].children.push('extraC1187');
FS['extraC1188'] = {
  name: 'Список_2589.mp4',
  icon: '🎬',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2589,
};
FS['archive'].children.push('extraC1188');
FS['extraC1189'] = {
  name: 'Черновик_2590.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2590,
};
FS['backup'].children.push('extraC1189');
FS['extraC1190'] = {
  name: 'Финал_2591.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2591,
};
FS['documents'].children.push('extraC1190');
FS['extraC1191'] = {
  name: 'Копия_2592.xlsx',
  icon: '📗',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2592,
};
FS['pictures'].children.push('extraC1191');
FS['extraC1192'] = {
  name: 'Резерв_2593.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2593,
};
FS['music'].children.push('extraC1192');
FS['extraC1193'] = {
  name: 'Материал_2594.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2594,
};
FS['downloads'].children.push('extraC1193');
FS['extraC1194'] = {
  name: 'Запись_2595.html',
  icon: '🌐',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2595,
};
FS['videos'].children.push('extraC1194');
FS['extraC1195'] = {
  name: 'Данные_2596.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2596,
};
FS['projects'].children.push('extraC1195');
FS['extraC1196'] = {
  name: 'Файл_2597.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2597,
};
FS['school'].children.push('extraC1196');
FS['extraC1197'] = {
  name: 'Элемент_2598.md',
  icon: '📝',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2598,
};
FS['work'].children.push('extraC1197');
FS['extraC1198'] = {
  name: 'Заготовка_2599.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2599,
};
FS['archive'].children.push('extraC1198');
FS['extraC1199'] = {
  name: 'Шаблон_2600.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2600,
};
FS['backup'].children.push('extraC1199');
FS['extraC1200'] = {
  name: 'Документ_2601.txt',
  icon: '📝',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2601,
};
FS['documents'].children.push('extraC1200');
FS['extraC1201'] = {
  name: 'Отчёт_2602.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2602,
};
FS['pictures'].children.push('extraC1201');
FS['extraC1202'] = {
  name: 'Заметка_2603.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2603,
};
FS['music'].children.push('extraC1202');
FS['extraC1203'] = {
  name: 'Проект_2604.mp3',
  icon: '🎵',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2604,
};
FS['downloads'].children.push('extraC1203');
FS['extraC1204'] = {
  name: 'Презентация_2605.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2605,
};
FS['videos'].children.push('extraC1204');
FS['extraC1205'] = {
  name: 'Таблица_2606.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2606,
};
FS['projects'].children.push('extraC1205');
FS['extraC1206'] = {
  name: 'Фото_2607.docx',
  icon: '📘',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2607,
};
FS['school'].children.push('extraC1206');
FS['extraC1207'] = {
  name: 'Рисунок_2608.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2608,
};
FS['work'].children.push('extraC1207');
FS['extraC1208'] = {
  name: 'Трек_2609.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2609,
};
FS['archive'].children.push('extraC1208');
FS['extraC1209'] = {
  name: 'Видео_2610.css',
  icon: '🎨',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2610,
};
FS['backup'].children.push('extraC1209');
FS['extraC1210'] = {
  name: 'Архив_2611.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2611,
};
FS['documents'].children.push('extraC1210');
FS['extraC1211'] = {
  name: 'Программа_2612.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2612,
};
FS['pictures'].children.push('extraC1211');
FS['extraC1212'] = {
  name: 'Инструкция_2613.zip',
  icon: '🗜️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2613,
};
FS['music'].children.push('extraC1212');
FS['extraC1213'] = {
  name: 'Список_2614.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2614,
};
FS['downloads'].children.push('extraC1213');
FS['extraC1214'] = {
  name: 'Черновик_2615.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2615,
};
FS['videos'].children.push('extraC1214');
FS['extraC1215'] = {
  name: 'Финал_2616.pptx',
  icon: '📊',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2616,
};
FS['projects'].children.push('extraC1215');
FS['extraC1216'] = {
  name: 'Копия_2617.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2617,
};
FS['school'].children.push('extraC1216');
FS['extraC1217'] = {
  name: 'Резерв_2618.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2618,
};
FS['work'].children.push('extraC1217');
FS['extraC1218'] = {
  name: 'Материал_2619.png',
  icon: '🖼️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2619,
};
FS['archive'].children.push('extraC1218');
FS['extraC1219'] = {
  name: 'Запись_2620.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2620,
};
FS['backup'].children.push('extraC1219');
FS['extraC1220'] = {
  name: 'Данные_2621.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2621,
};
FS['documents'].children.push('extraC1220');
FS['extraC1221'] = {
  name: 'Файл_2622.pdf',
  icon: '📕',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2622,
};
FS['pictures'].children.push('extraC1221');
FS['extraC1222'] = {
  name: 'Элемент_2623.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2623,
};
FS['music'].children.push('extraC1222');
FS['extraC1223'] = {
  name: 'Заготовка_2624.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2624,
};
FS['downloads'].children.push('extraC1223');
FS['extraC1224'] = {
  name: 'Шаблон_2625.js',
  icon: '💻',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2625,
};
FS['videos'].children.push('extraC1224');
FS['extraC1225'] = {
  name: 'Документ_2626.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2626,
};
FS['projects'].children.push('extraC1225');
FS['extraC1226'] = {
  name: 'Отчёт_2627.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2627,
};
FS['school'].children.push('extraC1226');
FS['extraC1227'] = {
  name: 'Заметка_2628.py',
  icon: '🐍',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2628,
};
FS['work'].children.push('extraC1227');
FS['extraC1228'] = {
  name: 'Проект_2629.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2629,
};
FS['archive'].children.push('extraC1228');
FS['extraC1229'] = {
  name: 'Презентация_2630.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2630,
};
FS['backup'].children.push('extraC1229');
FS['extraC1230'] = {
  name: 'Таблица_2631.exe',
  icon: '💿',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2631,
};
FS['documents'].children.push('extraC1230');
FS['extraC1231'] = {
  name: 'Фото_2632.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2632,
};
FS['pictures'].children.push('extraC1231');
FS['extraC1232'] = {
  name: 'Рисунок_2633.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2633,
};
FS['music'].children.push('extraC1232');
FS['extraC1233'] = {
  name: 'Трек_2634.jpg',
  icon: '🖼️',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2634,
};
FS['downloads'].children.push('extraC1233');
FS['extraC1234'] = {
  name: 'Видео_2635.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2635,
};
FS['videos'].children.push('extraC1234');
FS['extraC1235'] = {
  name: 'Архив_2636.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2636,
};
FS['projects'].children.push('extraC1235');
FS['extraC1236'] = {
  name: 'Программа_2637.mp4',
  icon: '🎬',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2637,
};
FS['school'].children.push('extraC1236');
FS['extraC1237'] = {
  name: 'Инструкция_2638.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2638,
};
FS['work'].children.push('extraC1237');
FS['extraC1238'] = {
  name: 'Список_2639.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2639,
};
FS['archive'].children.push('extraC1238');
FS['extraC1239'] = {
  name: 'Черновик_2640.xlsx',
  icon: '📗',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2640,
};
FS['backup'].children.push('extraC1239');
FS['extraC1240'] = {
  name: 'Финал_2641.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2641,
};
FS['documents'].children.push('extraC1240');
FS['extraC1241'] = {
  name: 'Копия_2642.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2642,
};
FS['pictures'].children.push('extraC1241');
FS['extraC1242'] = {
  name: 'Резерв_2643.html',
  icon: '🌐',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2643,
};
FS['music'].children.push('extraC1242');
FS['extraC1243'] = {
  name: 'Материал_2644.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2644,
};
FS['downloads'].children.push('extraC1243');
FS['extraC1244'] = {
  name: 'Запись_2645.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2645,
};
FS['videos'].children.push('extraC1244');
FS['extraC1245'] = {
  name: 'Данные_2646.md',
  icon: '📝',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2646,
};
FS['projects'].children.push('extraC1245');
FS['extraC1246'] = {
  name: 'Файл_2647.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2647,
};
FS['school'].children.push('extraC1246');
FS['extraC1247'] = {
  name: 'Элемент_2648.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2648,
};
FS['work'].children.push('extraC1247');
FS['extraC1248'] = {
  name: 'Заготовка_2649.txt',
  icon: '📝',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2649,
};
FS['archive'].children.push('extraC1248');
FS['extraC1249'] = {
  name: 'Шаблон_2650.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2650,
};
FS['backup'].children.push('extraC1249');
FS['extraC1250'] = {
  name: 'Документ_2651.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2651,
};
FS['documents'].children.push('extraC1250');
FS['extraC1251'] = {
  name: 'Отчёт_2652.mp3',
  icon: '🎵',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2652,
};
FS['pictures'].children.push('extraC1251');
FS['extraC1252'] = {
  name: 'Заметка_2653.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2653,
};
FS['music'].children.push('extraC1252');
FS['extraC1253'] = {
  name: 'Проект_2654.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2654,
};
FS['downloads'].children.push('extraC1253');
FS['extraC1254'] = {
  name: 'Презентация_2655.docx',
  icon: '📘',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2655,
};
FS['videos'].children.push('extraC1254');
FS['extraC1255'] = {
  name: 'Таблица_2656.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2656,
};
FS['projects'].children.push('extraC1255');
FS['extraC1256'] = {
  name: 'Фото_2657.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2657,
};
FS['school'].children.push('extraC1256');
FS['extraC1257'] = {
  name: 'Рисунок_2658.css',
  icon: '🎨',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2658,
};
FS['work'].children.push('extraC1257');
FS['extraC1258'] = {
  name: 'Трек_2659.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2659,
};
FS['archive'].children.push('extraC1258');
FS['extraC1259'] = {
  name: 'Видео_2660.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2660,
};
FS['backup'].children.push('extraC1259');
FS['extraC1260'] = {
  name: 'Архив_2661.zip',
  icon: '🗜️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2661,
};
FS['documents'].children.push('extraC1260');
FS['extraC1261'] = {
  name: 'Программа_2662.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2662,
};
FS['pictures'].children.push('extraC1261');
FS['extraC1262'] = {
  name: 'Инструкция_2663.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2663,
};
FS['music'].children.push('extraC1262');
FS['extraC1263'] = {
  name: 'Список_2664.pptx',
  icon: '📊',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2664,
};
FS['downloads'].children.push('extraC1263');
FS['extraC1264'] = {
  name: 'Черновик_2665.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2665,
};
FS['videos'].children.push('extraC1264');
FS['extraC1265'] = {
  name: 'Финал_2666.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2666,
};
FS['projects'].children.push('extraC1265');
FS['extraC1266'] = {
  name: 'Копия_2667.png',
  icon: '🖼️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2667,
};
FS['school'].children.push('extraC1266');
FS['extraC1267'] = {
  name: 'Резерв_2668.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2668,
};
FS['work'].children.push('extraC1267');
FS['extraC1268'] = {
  name: 'Материал_2669.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2669,
};
FS['archive'].children.push('extraC1268');
FS['extraC1269'] = {
  name: 'Запись_2670.pdf',
  icon: '📕',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2670,
};
FS['backup'].children.push('extraC1269');
FS['extraC1270'] = {
  name: 'Данные_2671.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2671,
};
FS['documents'].children.push('extraC1270');
FS['extraC1271'] = {
  name: 'Файл_2672.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2672,
};
FS['pictures'].children.push('extraC1271');
FS['extraC1272'] = {
  name: 'Элемент_2673.js',
  icon: '💻',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2673,
};
FS['music'].children.push('extraC1272');
FS['extraC1273'] = {
  name: 'Заготовка_2674.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2674,
};
FS['downloads'].children.push('extraC1273');
FS['extraC1274'] = {
  name: 'Шаблон_2675.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2675,
};
FS['videos'].children.push('extraC1274');
FS['extraC1275'] = {
  name: 'Документ_2676.py',
  icon: '🐍',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2676,
};
FS['projects'].children.push('extraC1275');
FS['extraC1276'] = {
  name: 'Отчёт_2677.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2677,
};
FS['school'].children.push('extraC1276');
FS['extraC1277'] = {
  name: 'Заметка_2678.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2678,
};
FS['work'].children.push('extraC1277');
FS['extraC1278'] = {
  name: 'Проект_2679.exe',
  icon: '💿',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2679,
};
FS['archive'].children.push('extraC1278');
FS['extraC1279'] = {
  name: 'Презентация_2680.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2680,
};
FS['backup'].children.push('extraC1279');
FS['extraC1280'] = {
  name: 'Таблица_2681.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2681,
};
FS['documents'].children.push('extraC1280');
FS['extraC1281'] = {
  name: 'Фото_2682.jpg',
  icon: '🖼️',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2682,
};
FS['pictures'].children.push('extraC1281');
FS['extraC1282'] = {
  name: 'Рисунок_2683.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2683,
};
FS['music'].children.push('extraC1282');
FS['extraC1283'] = {
  name: 'Трек_2684.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2684,
};
FS['downloads'].children.push('extraC1283');
FS['extraC1284'] = {
  name: 'Видео_2685.mp4',
  icon: '🎬',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2685,
};
FS['videos'].children.push('extraC1284');
FS['extraC1285'] = {
  name: 'Архив_2686.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2686,
};
FS['projects'].children.push('extraC1285');
FS['extraC1286'] = {
  name: 'Программа_2687.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2687,
};
FS['school'].children.push('extraC1286');
FS['extraC1287'] = {
  name: 'Инструкция_2688.xlsx',
  icon: '📗',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2688,
};
FS['work'].children.push('extraC1287');
FS['extraC1288'] = {
  name: 'Список_2689.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2689,
};
FS['archive'].children.push('extraC1288');
FS['extraC1289'] = {
  name: 'Черновик_2690.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2690,
};
FS['backup'].children.push('extraC1289');
FS['extraC1290'] = {
  name: 'Финал_2691.html',
  icon: '🌐',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2691,
};
FS['documents'].children.push('extraC1290');
FS['extraC1291'] = {
  name: 'Копия_2692.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2692,
};
FS['pictures'].children.push('extraC1291');
FS['extraC1292'] = {
  name: 'Резерв_2693.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2693,
};
FS['music'].children.push('extraC1292');
FS['extraC1293'] = {
  name: 'Материал_2694.md',
  icon: '📝',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2694,
};
FS['downloads'].children.push('extraC1293');
FS['extraC1294'] = {
  name: 'Запись_2695.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2695,
};
FS['videos'].children.push('extraC1294');
FS['extraC1295'] = {
  name: 'Данные_2696.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2696,
};
FS['projects'].children.push('extraC1295');
FS['extraC1296'] = {
  name: 'Файл_2697.txt',
  icon: '📝',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2697,
};
FS['school'].children.push('extraC1296');
FS['extraC1297'] = {
  name: 'Элемент_2698.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2698,
};
FS['work'].children.push('extraC1297');
FS['extraC1298'] = {
  name: 'Заготовка_2699.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2699,
};
FS['archive'].children.push('extraC1298');
FS['extraC1299'] = {
  name: 'Шаблон_2700.mp3',
  icon: '🎵',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2700,
};
FS['backup'].children.push('extraC1299');
FS['extraC1300'] = {
  name: 'Документ_2701.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2701,
};
FS['documents'].children.push('extraC1300');
FS['extraC1301'] = {
  name: 'Отчёт_2702.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2702,
};
FS['pictures'].children.push('extraC1301');
FS['extraC1302'] = {
  name: 'Заметка_2703.docx',
  icon: '📘',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2703,
};
FS['music'].children.push('extraC1302');
FS['extraC1303'] = {
  name: 'Проект_2704.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2704,
};
FS['downloads'].children.push('extraC1303');
FS['extraC1304'] = {
  name: 'Презентация_2705.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2705,
};
FS['videos'].children.push('extraC1304');
FS['extraC1305'] = {
  name: 'Таблица_2706.css',
  icon: '🎨',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2706,
};
FS['projects'].children.push('extraC1305');
FS['extraC1306'] = {
  name: 'Фото_2707.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2707,
};
FS['school'].children.push('extraC1306');
FS['extraC1307'] = {
  name: 'Рисунок_2708.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2708,
};
FS['work'].children.push('extraC1307');
FS['extraC1308'] = {
  name: 'Трек_2709.zip',
  icon: '🗜️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2709,
};
FS['archive'].children.push('extraC1308');
FS['extraC1309'] = {
  name: 'Видео_2710.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2710,
};
FS['backup'].children.push('extraC1309');
FS['extraC1310'] = {
  name: 'Архив_2711.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2711,
};
FS['documents'].children.push('extraC1310');
FS['extraC1311'] = {
  name: 'Программа_2712.pptx',
  icon: '📊',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2712,
};
FS['pictures'].children.push('extraC1311');
FS['extraC1312'] = {
  name: 'Инструкция_2713.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2713,
};
FS['music'].children.push('extraC1312');
FS['extraC1313'] = {
  name: 'Список_2714.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2714,
};
FS['downloads'].children.push('extraC1313');
FS['extraC1314'] = {
  name: 'Черновик_2715.png',
  icon: '🖼️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2715,
};
FS['videos'].children.push('extraC1314');
FS['extraC1315'] = {
  name: 'Финал_2716.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2716,
};
FS['projects'].children.push('extraC1315');
FS['extraC1316'] = {
  name: 'Копия_2717.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2717,
};
FS['school'].children.push('extraC1316');
FS['extraC1317'] = {
  name: 'Резерв_2718.pdf',
  icon: '📕',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2718,
};
FS['work'].children.push('extraC1317');
FS['extraC1318'] = {
  name: 'Материал_2719.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2719,
};
FS['archive'].children.push('extraC1318');
FS['extraC1319'] = {
  name: 'Запись_2720.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2720,
};
FS['backup'].children.push('extraC1319');
FS['extraC1320'] = {
  name: 'Данные_2721.js',
  icon: '💻',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2721,
};
FS['documents'].children.push('extraC1320');
FS['extraC1321'] = {
  name: 'Файл_2722.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2722,
};
FS['pictures'].children.push('extraC1321');
FS['extraC1322'] = {
  name: 'Элемент_2723.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2723,
};
FS['music'].children.push('extraC1322');
FS['extraC1323'] = {
  name: 'Заготовка_2724.py',
  icon: '🐍',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2724,
};
FS['downloads'].children.push('extraC1323');
FS['extraC1324'] = {
  name: 'Шаблон_2725.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2725,
};
FS['videos'].children.push('extraC1324');
FS['extraC1325'] = {
  name: 'Документ_2726.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2726,
};
FS['projects'].children.push('extraC1325');
FS['extraC1326'] = {
  name: 'Отчёт_2727.exe',
  icon: '💿',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2727,
};
FS['school'].children.push('extraC1326');
FS['extraC1327'] = {
  name: 'Заметка_2728.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2728,
};
FS['work'].children.push('extraC1327');
FS['extraC1328'] = {
  name: 'Проект_2729.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2729,
};
FS['archive'].children.push('extraC1328');
FS['extraC1329'] = {
  name: 'Презентация_2730.jpg',
  icon: '🖼️',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2730,
};
FS['backup'].children.push('extraC1329');
FS['extraC1330'] = {
  name: 'Таблица_2731.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2731,
};
FS['documents'].children.push('extraC1330');
FS['extraC1331'] = {
  name: 'Фото_2732.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2732,
};
FS['pictures'].children.push('extraC1331');
FS['extraC1332'] = {
  name: 'Рисунок_2733.mp4',
  icon: '🎬',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2733,
};
FS['music'].children.push('extraC1332');
FS['extraC1333'] = {
  name: 'Трек_2734.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2734,
};
FS['downloads'].children.push('extraC1333');
FS['extraC1334'] = {
  name: 'Видео_2735.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2735,
};
FS['videos'].children.push('extraC1334');
FS['extraC1335'] = {
  name: 'Архив_2736.xlsx',
  icon: '📗',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2736,
};
FS['projects'].children.push('extraC1335');
FS['extraC1336'] = {
  name: 'Программа_2737.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2737,
};
FS['school'].children.push('extraC1336');
FS['extraC1337'] = {
  name: 'Инструкция_2738.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2738,
};
FS['work'].children.push('extraC1337');
FS['extraC1338'] = {
  name: 'Список_2739.html',
  icon: '🌐',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2739,
};
FS['archive'].children.push('extraC1338');
FS['extraC1339'] = {
  name: 'Черновик_2740.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2740,
};
FS['backup'].children.push('extraC1339');
FS['extraC1340'] = {
  name: 'Финал_2741.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2741,
};
FS['documents'].children.push('extraC1340');
FS['extraC1341'] = {
  name: 'Копия_2742.md',
  icon: '📝',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2742,
};
FS['pictures'].children.push('extraC1341');
FS['extraC1342'] = {
  name: 'Резерв_2743.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2743,
};
FS['music'].children.push('extraC1342');
FS['extraC1343'] = {
  name: 'Материал_2744.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2744,
};
FS['downloads'].children.push('extraC1343');
FS['extraC1344'] = {
  name: 'Запись_2745.txt',
  icon: '📝',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2745,
};
FS['videos'].children.push('extraC1344');
FS['extraC1345'] = {
  name: 'Данные_2746.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2746,
};
FS['projects'].children.push('extraC1345');
FS['extraC1346'] = {
  name: 'Файл_2747.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2747,
};
FS['school'].children.push('extraC1346');
FS['extraC1347'] = {
  name: 'Элемент_2748.mp3',
  icon: '🎵',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2748,
};
FS['work'].children.push('extraC1347');
FS['extraC1348'] = {
  name: 'Заготовка_2749.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2749,
};
FS['archive'].children.push('extraC1348');
FS['extraC1349'] = {
  name: 'Шаблон_2750.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2750,
};
FS['backup'].children.push('extraC1349');
FS['extraC1350'] = {
  name: 'Документ_2751.docx',
  icon: '📘',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2751,
};
FS['documents'].children.push('extraC1350');
FS['extraC1351'] = {
  name: 'Отчёт_2752.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2752,
};
FS['pictures'].children.push('extraC1351');
FS['extraC1352'] = {
  name: 'Заметка_2753.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2753,
};
FS['music'].children.push('extraC1352');
FS['extraC1353'] = {
  name: 'Проект_2754.css',
  icon: '🎨',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2754,
};
FS['downloads'].children.push('extraC1353');
FS['extraC1354'] = {
  name: 'Презентация_2755.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2755,
};
FS['videos'].children.push('extraC1354');
FS['extraC1355'] = {
  name: 'Таблица_2756.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2756,
};
FS['projects'].children.push('extraC1355');
FS['extraC1356'] = {
  name: 'Фото_2757.zip',
  icon: '🗜️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2757,
};
FS['school'].children.push('extraC1356');
FS['extraC1357'] = {
  name: 'Рисунок_2758.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2758,
};
FS['work'].children.push('extraC1357');
FS['extraC1358'] = {
  name: 'Трек_2759.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2759,
};
FS['archive'].children.push('extraC1358');
FS['extraC1359'] = {
  name: 'Видео_2760.pptx',
  icon: '📊',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2760,
};
FS['backup'].children.push('extraC1359');
FS['extraC1360'] = {
  name: 'Архив_2761.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2761,
};
FS['documents'].children.push('extraC1360');
FS['extraC1361'] = {
  name: 'Программа_2762.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2762,
};
FS['pictures'].children.push('extraC1361');
FS['extraC1362'] = {
  name: 'Инструкция_2763.png',
  icon: '🖼️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2763,
};
FS['music'].children.push('extraC1362');
FS['extraC1363'] = {
  name: 'Список_2764.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2764,
};
FS['downloads'].children.push('extraC1363');
FS['extraC1364'] = {
  name: 'Черновик_2765.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2765,
};
FS['videos'].children.push('extraC1364');
FS['extraC1365'] = {
  name: 'Финал_2766.pdf',
  icon: '📕',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2766,
};
FS['projects'].children.push('extraC1365');
FS['extraC1366'] = {
  name: 'Копия_2767.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2767,
};
FS['school'].children.push('extraC1366');
FS['extraC1367'] = {
  name: 'Резерв_2768.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2768,
};
FS['work'].children.push('extraC1367');
FS['extraC1368'] = {
  name: 'Материал_2769.js',
  icon: '💻',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2769,
};
FS['archive'].children.push('extraC1368');
FS['extraC1369'] = {
  name: 'Запись_2770.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2770,
};
FS['backup'].children.push('extraC1369');
FS['extraC1370'] = {
  name: 'Данные_2771.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2771,
};
FS['documents'].children.push('extraC1370');
FS['extraC1371'] = {
  name: 'Файл_2772.py',
  icon: '🐍',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2772,
};
FS['pictures'].children.push('extraC1371');
FS['extraC1372'] = {
  name: 'Элемент_2773.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2773,
};
FS['music'].children.push('extraC1372');
FS['extraC1373'] = {
  name: 'Заготовка_2774.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2774,
};
FS['downloads'].children.push('extraC1373');
FS['extraC1374'] = {
  name: 'Шаблон_2775.exe',
  icon: '💿',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2775,
};
FS['videos'].children.push('extraC1374');
FS['extraC1375'] = {
  name: 'Документ_2776.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2776,
};
FS['projects'].children.push('extraC1375');
FS['extraC1376'] = {
  name: 'Отчёт_2777.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2777,
};
FS['school'].children.push('extraC1376');
FS['extraC1377'] = {
  name: 'Заметка_2778.jpg',
  icon: '🖼️',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2778,
};
FS['work'].children.push('extraC1377');
FS['extraC1378'] = {
  name: 'Проект_2779.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2779,
};
FS['archive'].children.push('extraC1378');
FS['extraC1379'] = {
  name: 'Презентация_2780.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2780,
};
FS['backup'].children.push('extraC1379');
FS['extraC1380'] = {
  name: 'Таблица_2781.mp4',
  icon: '🎬',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2781,
};
FS['documents'].children.push('extraC1380');
FS['extraC1381'] = {
  name: 'Фото_2782.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2782,
};
FS['pictures'].children.push('extraC1381');
FS['extraC1382'] = {
  name: 'Рисунок_2783.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2783,
};
FS['music'].children.push('extraC1382');
FS['extraC1383'] = {
  name: 'Трек_2784.xlsx',
  icon: '📗',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2784,
};
FS['downloads'].children.push('extraC1383');
FS['extraC1384'] = {
  name: 'Видео_2785.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2785,
};
FS['videos'].children.push('extraC1384');
FS['extraC1385'] = {
  name: 'Архив_2786.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2786,
};
FS['projects'].children.push('extraC1385');
FS['extraC1386'] = {
  name: 'Программа_2787.html',
  icon: '🌐',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2787,
};
FS['school'].children.push('extraC1386');
FS['extraC1387'] = {
  name: 'Инструкция_2788.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2788,
};
FS['work'].children.push('extraC1387');
FS['extraC1388'] = {
  name: 'Список_2789.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2789,
};
FS['archive'].children.push('extraC1388');
FS['extraC1389'] = {
  name: 'Черновик_2790.md',
  icon: '📝',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2790,
};
FS['backup'].children.push('extraC1389');
FS['extraC1390'] = {
  name: 'Финал_2791.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2791,
};
FS['documents'].children.push('extraC1390');
FS['extraC1391'] = {
  name: 'Копия_2792.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2792,
};
FS['pictures'].children.push('extraC1391');
FS['extraC1392'] = {
  name: 'Резерв_2793.txt',
  icon: '📝',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2793,
};
FS['music'].children.push('extraC1392');
FS['extraC1393'] = {
  name: 'Материал_2794.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2794,
};
FS['downloads'].children.push('extraC1393');
FS['extraC1394'] = {
  name: 'Запись_2795.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2795,
};
FS['videos'].children.push('extraC1394');
FS['extraC1395'] = {
  name: 'Данные_2796.mp3',
  icon: '🎵',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2796,
};
FS['projects'].children.push('extraC1395');
FS['extraC1396'] = {
  name: 'Файл_2797.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2797,
};
FS['school'].children.push('extraC1396');
FS['extraC1397'] = {
  name: 'Элемент_2798.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2798,
};
FS['work'].children.push('extraC1397');
FS['extraC1398'] = {
  name: 'Заготовка_2799.docx',
  icon: '📘',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2799,
};
FS['archive'].children.push('extraC1398');
FS['extraC1399'] = {
  name: 'Шаблон_2800.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2800,
};
FS['backup'].children.push('extraC1399');
FS['extraC1400'] = {
  name: 'Документ_2801.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2801,
};
FS['documents'].children.push('extraC1400');
FS['extraC1401'] = {
  name: 'Отчёт_2802.css',
  icon: '🎨',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2802,
};
FS['pictures'].children.push('extraC1401');
FS['extraC1402'] = {
  name: 'Заметка_2803.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2803,
};
FS['music'].children.push('extraC1402');
FS['extraC1403'] = {
  name: 'Проект_2804.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2804,
};
FS['downloads'].children.push('extraC1403');
FS['extraC1404'] = {
  name: 'Презентация_2805.zip',
  icon: '🗜️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2805,
};
FS['videos'].children.push('extraC1404');
FS['extraC1405'] = {
  name: 'Таблица_2806.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2806,
};
FS['projects'].children.push('extraC1405');
FS['extraC1406'] = {
  name: 'Фото_2807.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2807,
};
FS['school'].children.push('extraC1406');
FS['extraC1407'] = {
  name: 'Рисунок_2808.pptx',
  icon: '📊',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2808,
};
FS['work'].children.push('extraC1407');
FS['extraC1408'] = {
  name: 'Трек_2809.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2809,
};
FS['archive'].children.push('extraC1408');
FS['extraC1409'] = {
  name: 'Видео_2810.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2810,
};
FS['backup'].children.push('extraC1409');
FS['extraC1410'] = {
  name: 'Архив_2811.png',
  icon: '🖼️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2811,
};
FS['documents'].children.push('extraC1410');
FS['extraC1411'] = {
  name: 'Программа_2812.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2812,
};
FS['pictures'].children.push('extraC1411');
FS['extraC1412'] = {
  name: 'Инструкция_2813.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2813,
};
FS['music'].children.push('extraC1412');
FS['extraC1413'] = {
  name: 'Список_2814.pdf',
  icon: '📕',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2814,
};
FS['downloads'].children.push('extraC1413');
FS['extraC1414'] = {
  name: 'Черновик_2815.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2815,
};
FS['videos'].children.push('extraC1414');
FS['extraC1415'] = {
  name: 'Финал_2816.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2816,
};
FS['projects'].children.push('extraC1415');
FS['extraC1416'] = {
  name: 'Копия_2817.js',
  icon: '💻',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2817,
};
FS['school'].children.push('extraC1416');
FS['extraC1417'] = {
  name: 'Резерв_2818.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2818,
};
FS['work'].children.push('extraC1417');
FS['extraC1418'] = {
  name: 'Материал_2819.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2819,
};
FS['archive'].children.push('extraC1418');
FS['extraC1419'] = {
  name: 'Запись_2820.py',
  icon: '🐍',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2820,
};
FS['backup'].children.push('extraC1419');
FS['extraC1420'] = {
  name: 'Данные_2821.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2821,
};
FS['documents'].children.push('extraC1420');
FS['extraC1421'] = {
  name: 'Файл_2822.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2822,
};
FS['pictures'].children.push('extraC1421');
FS['extraC1422'] = {
  name: 'Элемент_2823.exe',
  icon: '💿',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2823,
};
FS['music'].children.push('extraC1422');
FS['extraC1423'] = {
  name: 'Заготовка_2824.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2824,
};
FS['downloads'].children.push('extraC1423');
FS['extraC1424'] = {
  name: 'Шаблон_2825.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2825,
};
FS['videos'].children.push('extraC1424');
FS['extraC1425'] = {
  name: 'Документ_2826.jpg',
  icon: '🖼️',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2826,
};
FS['projects'].children.push('extraC1425');
FS['extraC1426'] = {
  name: 'Отчёт_2827.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2827,
};
FS['school'].children.push('extraC1426');
FS['extraC1427'] = {
  name: 'Заметка_2828.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2828,
};
FS['work'].children.push('extraC1427');
FS['extraC1428'] = {
  name: 'Проект_2829.mp4',
  icon: '🎬',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2829,
};
FS['archive'].children.push('extraC1428');
FS['extraC1429'] = {
  name: 'Презентация_2830.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2830,
};
FS['backup'].children.push('extraC1429');
FS['extraC1430'] = {
  name: 'Таблица_2831.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2831,
};
FS['documents'].children.push('extraC1430');
FS['extraC1431'] = {
  name: 'Фото_2832.xlsx',
  icon: '📗',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2832,
};
FS['pictures'].children.push('extraC1431');
FS['extraC1432'] = {
  name: 'Рисунок_2833.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2833,
};
FS['music'].children.push('extraC1432');
FS['extraC1433'] = {
  name: 'Трек_2834.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2834,
};
FS['downloads'].children.push('extraC1433');
FS['extraC1434'] = {
  name: 'Видео_2835.html',
  icon: '🌐',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2835,
};
FS['videos'].children.push('extraC1434');
FS['extraC1435'] = {
  name: 'Архив_2836.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2836,
};
FS['projects'].children.push('extraC1435');
FS['extraC1436'] = {
  name: 'Программа_2837.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2837,
};
FS['school'].children.push('extraC1436');
FS['extraC1437'] = {
  name: 'Инструкция_2838.md',
  icon: '📝',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2838,
};
FS['work'].children.push('extraC1437');
FS['extraC1438'] = {
  name: 'Список_2839.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2839,
};
FS['archive'].children.push('extraC1438');
FS['extraC1439'] = {
  name: 'Черновик_2840.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2840,
};
FS['backup'].children.push('extraC1439');
FS['extraC1440'] = {
  name: 'Финал_2841.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2841,
};
FS['documents'].children.push('extraC1440');
FS['extraC1441'] = {
  name: 'Копия_2842.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2842,
};
FS['pictures'].children.push('extraC1441');
FS['extraC1442'] = {
  name: 'Резерв_2843.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2843,
};
FS['music'].children.push('extraC1442');
FS['extraC1443'] = {
  name: 'Материал_2844.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2844,
};
FS['downloads'].children.push('extraC1443');
FS['extraC1444'] = {
  name: 'Запись_2845.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2845,
};
FS['videos'].children.push('extraC1444');
FS['extraC1445'] = {
  name: 'Данные_2846.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2846,
};
FS['projects'].children.push('extraC1445');
FS['extraC1446'] = {
  name: 'Файл_2847.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2847,
};
FS['school'].children.push('extraC1446');
FS['extraC1447'] = {
  name: 'Элемент_2848.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2848,
};
FS['work'].children.push('extraC1447');
FS['extraC1448'] = {
  name: 'Заготовка_2849.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2849,
};
FS['archive'].children.push('extraC1448');
FS['extraC1449'] = {
  name: 'Шаблон_2850.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2850,
};
FS['backup'].children.push('extraC1449');
FS['extraC1450'] = {
  name: 'Документ_2851.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2851,
};
FS['documents'].children.push('extraC1450');
FS['extraC1451'] = {
  name: 'Отчёт_2852.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2852,
};
FS['pictures'].children.push('extraC1451');
FS['extraC1452'] = {
  name: 'Заметка_2853.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2853,
};
FS['music'].children.push('extraC1452');
FS['extraC1453'] = {
  name: 'Проект_2854.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2854,
};
FS['downloads'].children.push('extraC1453');
FS['extraC1454'] = {
  name: 'Презентация_2855.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2855,
};
FS['videos'].children.push('extraC1454');
FS['extraC1455'] = {
  name: 'Таблица_2856.pptx',
  icon: '📊',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2856,
};
FS['projects'].children.push('extraC1455');
FS['extraC1456'] = {
  name: 'Фото_2857.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2857,
};
FS['school'].children.push('extraC1456');
FS['extraC1457'] = {
  name: 'Рисунок_2858.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2858,
};
FS['work'].children.push('extraC1457');
FS['extraC1458'] = {
  name: 'Трек_2859.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2859,
};
FS['archive'].children.push('extraC1458');
FS['extraC1459'] = {
  name: 'Видео_2860.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2860,
};
FS['backup'].children.push('extraC1459');
FS['extraC1460'] = {
  name: 'Архив_2861.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2861,
};
FS['documents'].children.push('extraC1460');
FS['extraC1461'] = {
  name: 'Программа_2862.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2862,
};
FS['pictures'].children.push('extraC1461');
FS['extraC1462'] = {
  name: 'Инструкция_2863.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2863,
};
FS['music'].children.push('extraC1462');
FS['extraC1463'] = {
  name: 'Список_2864.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2864,
};
FS['downloads'].children.push('extraC1463');
FS['extraC1464'] = {
  name: 'Черновик_2865.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2865,
};
FS['videos'].children.push('extraC1464');
FS['extraC1465'] = {
  name: 'Финал_2866.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2866,
};
FS['projects'].children.push('extraC1465');
FS['extraC1466'] = {
  name: 'Копия_2867.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2867,
};
FS['school'].children.push('extraC1466');
FS['extraC1467'] = {
  name: 'Резерв_2868.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2868,
};
FS['work'].children.push('extraC1467');
FS['extraC1468'] = {
  name: 'Материал_2869.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2869,
};
FS['archive'].children.push('extraC1468');
FS['extraC1469'] = {
  name: 'Запись_2870.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2870,
};
FS['backup'].children.push('extraC1469');
FS['extraC1470'] = {
  name: 'Данные_2871.exe',
  icon: '💿',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2871,
};
FS['documents'].children.push('extraC1470');
FS['extraC1471'] = {
  name: 'Файл_2872.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2872,
};
FS['pictures'].children.push('extraC1471');
FS['extraC1472'] = {
  name: 'Элемент_2873.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2873,
};
FS['music'].children.push('extraC1472');
FS['extraC1473'] = {
  name: 'Заготовка_2874.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2874,
};
FS['downloads'].children.push('extraC1473');
FS['extraC1474'] = {
  name: 'Шаблон_2875.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2875,
};
FS['videos'].children.push('extraC1474');
FS['extraC1475'] = {
  name: 'Документ_2876.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2876,
};
FS['projects'].children.push('extraC1475');
FS['extraC1476'] = {
  name: 'Отчёт_2877.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2877,
};
FS['school'].children.push('extraC1476');
FS['extraC1477'] = {
  name: 'Заметка_2878.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2878,
};
FS['work'].children.push('extraC1477');
FS['extraC1478'] = {
  name: 'Проект_2879.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2879,
};
FS['archive'].children.push('extraC1478');
FS['extraC1479'] = {
  name: 'Презентация_2880.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2880,
};
FS['backup'].children.push('extraC1479');
FS['extraC1480'] = {
  name: 'Таблица_2881.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2881,
};
FS['documents'].children.push('extraC1480');
FS['extraC1481'] = {
  name: 'Фото_2882.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2882,
};
FS['pictures'].children.push('extraC1481');
FS['extraC1482'] = {
  name: 'Рисунок_2883.html',
  icon: '🌐',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2883,
};
FS['music'].children.push('extraC1482');
FS['extraC1483'] = {
  name: 'Трек_2884.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2884,
};
FS['downloads'].children.push('extraC1483');
FS['extraC1484'] = {
  name: 'Видео_2885.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2885,
};
FS['videos'].children.push('extraC1484');
FS['extraC1485'] = {
  name: 'Архив_2886.md',
  icon: '📝',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2886,
};
FS['projects'].children.push('extraC1485');
FS['extraC1486'] = {
  name: 'Программа_2887.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2887,
};
FS['school'].children.push('extraC1486');
FS['extraC1487'] = {
  name: 'Инструкция_2888.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2888,
};
FS['work'].children.push('extraC1487');
FS['extraC1488'] = {
  name: 'Список_2889.txt',
  icon: '📝',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2889,
};
FS['archive'].children.push('extraC1488');
FS['extraC1489'] = {
  name: 'Черновик_2890.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2890,
};
FS['backup'].children.push('extraC1489');
FS['extraC1490'] = {
  name: 'Финал_2891.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2891,
};
FS['documents'].children.push('extraC1490');
FS['extraC1491'] = {
  name: 'Копия_2892.mp3',
  icon: '🎵',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2892,
};
FS['pictures'].children.push('extraC1491');
FS['extraC1492'] = {
  name: 'Резерв_2893.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2893,
};
FS['music'].children.push('extraC1492');
FS['extraC1493'] = {
  name: 'Материал_2894.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2894,
};
FS['downloads'].children.push('extraC1493');
FS['extraC1494'] = {
  name: 'Запись_2895.docx',
  icon: '📘',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2895,
};
FS['videos'].children.push('extraC1494');
FS['extraC1495'] = {
  name: 'Данные_2896.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2896,
};
FS['projects'].children.push('extraC1495');
FS['extraC1496'] = {
  name: 'Файл_2897.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2897,
};
FS['school'].children.push('extraC1496');
FS['extraC1497'] = {
  name: 'Элемент_2898.css',
  icon: '🎨',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2898,
};
FS['work'].children.push('extraC1497');
FS['extraC1498'] = {
  name: 'Заготовка_2899.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2899,
};
FS['archive'].children.push('extraC1498');
FS['extraC1499'] = {
  name: 'Шаблон_2900.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2900,
};
FS['backup'].children.push('extraC1499');
FS['extraC1500'] = {
  name: 'Документ_2901.zip',
  icon: '🗜️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2901,
};
FS['documents'].children.push('extraC1500');
FS['extraC1501'] = {
  name: 'Отчёт_2902.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2902,
};
FS['pictures'].children.push('extraC1501');
FS['extraC1502'] = {
  name: 'Заметка_2903.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2903,
};
FS['music'].children.push('extraC1502');
FS['extraC1503'] = {
  name: 'Проект_2904.pptx',
  icon: '📊',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2904,
};
FS['downloads'].children.push('extraC1503');
FS['extraC1504'] = {
  name: 'Презентация_2905.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2905,
};
FS['videos'].children.push('extraC1504');
FS['extraC1505'] = {
  name: 'Таблица_2906.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2906,
};
FS['projects'].children.push('extraC1505');
FS['extraC1506'] = {
  name: 'Фото_2907.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2907,
};
FS['school'].children.push('extraC1506');
FS['extraC1507'] = {
  name: 'Рисунок_2908.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2908,
};
FS['work'].children.push('extraC1507');
FS['extraC1508'] = {
  name: 'Трек_2909.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2909,
};
FS['archive'].children.push('extraC1508');
FS['extraC1509'] = {
  name: 'Видео_2910.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 2910,
};
FS['backup'].children.push('extraC1509');
FS['extraC1510'] = {
  name: 'Архив_2911.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 2911,
};
FS['documents'].children.push('extraC1510');
FS['extraC1511'] = {
  name: 'Программа_2912.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 2912,
};
FS['pictures'].children.push('extraC1511');
FS['extraC1512'] = {
  name: 'Инструкция_2913.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 2913,
};
FS['music'].children.push('extraC1512');
FS['extraC1513'] = {
  name: 'Список_2914.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 2914,
};
FS['downloads'].children.push('extraC1513');
FS['extraC1514'] = {
  name: 'Черновик_2915.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 2915,
};
FS['videos'].children.push('extraC1514');
FS['extraC1515'] = {
  name: 'Финал_2916.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 2916,
};
FS['projects'].children.push('extraC1515');
FS['extraC1516'] = {
  name: 'Копия_2917.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 2917,
};
FS['school'].children.push('extraC1516');
FS['extraC1517'] = {
  name: 'Резерв_2918.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 2918,
};
FS['work'].children.push('extraC1517');
FS['extraC1518'] = {
  name: 'Материал_2919.exe',
  icon: '💿',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 2919,
};
FS['archive'].children.push('extraC1518');
FS['extraC1519'] = {
  name: 'Запись_2920.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 2920,
};
FS['backup'].children.push('extraC1519');
FS['extraC1520'] = {
  name: 'Данные_2921.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 2921,
};
FS['documents'].children.push('extraC1520');
FS['extraC1521'] = {
  name: 'Файл_2922.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 2922,
};
FS['pictures'].children.push('extraC1521');
FS['extraC1522'] = {
  name: 'Элемент_2923.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 2923,
};
FS['music'].children.push('extraC1522');
FS['extraC1523'] = {
  name: 'Заготовка_2924.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 2924,
};
FS['downloads'].children.push('extraC1523');
FS['extraC1524'] = {
  name: 'Шаблон_2925.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 2925,
};
FS['videos'].children.push('extraC1524');
FS['extraC1525'] = {
  name: 'Документ_2926.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 2926,
};
FS['projects'].children.push('extraC1525');
FS['extraC1526'] = {
  name: 'Отчёт_2927.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 2927,
};
FS['school'].children.push('extraC1526');
FS['extraC1527'] = {
  name: 'Заметка_2928.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 2928,
};
FS['work'].children.push('extraC1527');
FS['extraC1528'] = {
  name: 'Проект_2929.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 2929,
};
FS['archive'].children.push('extraC1528');
FS['extraC1529'] = {
  name: 'Презентация_2930.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 2930,
};
FS['backup'].children.push('extraC1529');
FS['extraC1530'] = {
  name: 'Таблица_2931.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 2931,
};
FS['documents'].children.push('extraC1530');
FS['extraC1531'] = {
  name: 'Фото_2932.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 2932,
};
FS['pictures'].children.push('extraC1531');
FS['extraC1532'] = {
  name: 'Рисунок_2933.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 2933,
};
FS['music'].children.push('extraC1532');
FS['extraC1533'] = {
  name: 'Трек_2934.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 2934,
};
FS['downloads'].children.push('extraC1533');
FS['extraC1534'] = {
  name: 'Видео_2935.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 2935,
};
FS['videos'].children.push('extraC1534');
FS['extraC1535'] = {
  name: 'Архив_2936.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 2936,
};
FS['projects'].children.push('extraC1535');
FS['extraC1536'] = {
  name: 'Программа_2937.txt',
  icon: '📝',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 2937,
};
FS['school'].children.push('extraC1536');
FS['extraC1537'] = {
  name: 'Инструкция_2938.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 2938,
};
FS['work'].children.push('extraC1537');
FS['extraC1538'] = {
  name: 'Список_2939.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 2939,
};
FS['archive'].children.push('extraC1538');
FS['extraC1539'] = {
  name: 'Черновик_2940.mp3',
  icon: '🎵',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 2940,
};
FS['backup'].children.push('extraC1539');
FS['extraC1540'] = {
  name: 'Финал_2941.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 2941,
};
FS['documents'].children.push('extraC1540');
FS['extraC1541'] = {
  name: 'Копия_2942.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 2942,
};
FS['pictures'].children.push('extraC1541');
FS['extraC1542'] = {
  name: 'Резерв_2943.docx',
  icon: '📘',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 2943,
};
FS['music'].children.push('extraC1542');
FS['extraC1543'] = {
  name: 'Материал_2944.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 2944,
};
FS['downloads'].children.push('extraC1543');
FS['extraC1544'] = {
  name: 'Запись_2945.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 2945,
};
FS['videos'].children.push('extraC1544');
FS['extraC1545'] = {
  name: 'Данные_2946.css',
  icon: '🎨',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 2946,
};
FS['projects'].children.push('extraC1545');
FS['extraC1546'] = {
  name: 'Файл_2947.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 2947,
};
FS['school'].children.push('extraC1546');
FS['extraC1547'] = {
  name: 'Элемент_2948.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 2948,
};
FS['work'].children.push('extraC1547');
FS['extraC1548'] = {
  name: 'Заготовка_2949.zip',
  icon: '🗜️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 2949,
};
FS['archive'].children.push('extraC1548');
FS['extraC1549'] = {
  name: 'Шаблон_2950.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 2950,
};
FS['backup'].children.push('extraC1549');
FS['extraC1550'] = {
  name: 'Документ_2951.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 2951,
};
FS['documents'].children.push('extraC1550');
FS['extraC1551'] = {
  name: 'Отчёт_2952.pptx',
  icon: '📊',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 2952,
};
FS['pictures'].children.push('extraC1551');
FS['extraC1552'] = {
  name: 'Заметка_2953.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 2953,
};
FS['music'].children.push('extraC1552');
FS['extraC1553'] = {
  name: 'Проект_2954.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 2954,
};
FS['downloads'].children.push('extraC1553');
FS['extraC1554'] = {
  name: 'Презентация_2955.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 2955,
};
FS['videos'].children.push('extraC1554');
FS['extraC1555'] = {
  name: 'Таблица_2956.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 2956,
};
FS['projects'].children.push('extraC1555');
FS['extraC1556'] = {
  name: 'Фото_2957.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 2957,
};
FS['school'].children.push('extraC1556');
FS['extraC1557'] = {
  name: 'Рисунок_2958.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 2958,
};
FS['work'].children.push('extraC1557');
FS['extraC1558'] = {
  name: 'Трек_2959.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 2959,
};
FS['archive'].children.push('extraC1558');
FS['extraC1559'] = {
  name: 'Видео_2960.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 2960,
};
FS['backup'].children.push('extraC1559');
FS['extraC1560'] = {
  name: 'Архив_2961.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 2961,
};
FS['documents'].children.push('extraC1560');
FS['extraC1561'] = {
  name: 'Программа_2962.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 2962,
};
FS['pictures'].children.push('extraC1561');
FS['extraC1562'] = {
  name: 'Инструкция_2963.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 2963,
};
FS['music'].children.push('extraC1562');
FS['extraC1563'] = {
  name: 'Список_2964.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 2964,
};
FS['downloads'].children.push('extraC1563');
FS['extraC1564'] = {
  name: 'Черновик_2965.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 2965,
};
FS['videos'].children.push('extraC1564');
FS['extraC1565'] = {
  name: 'Финал_2966.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 2966,
};
FS['projects'].children.push('extraC1565');
FS['extraC1566'] = {
  name: 'Копия_2967.exe',
  icon: '💿',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 2967,
};
FS['school'].children.push('extraC1566');
FS['extraC1567'] = {
  name: 'Резерв_2968.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 2968,
};
FS['work'].children.push('extraC1567');
FS['extraC1568'] = {
  name: 'Материал_2969.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 2969,
};
FS['archive'].children.push('extraC1568');
FS['extraC1569'] = {
  name: 'Запись_2970.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 2970,
};
FS['backup'].children.push('extraC1569');
FS['extraC1570'] = {
  name: 'Данные_2971.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 2971,
};
FS['documents'].children.push('extraC1570');
FS['extraC1571'] = {
  name: 'Файл_2972.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 2972,
};
FS['pictures'].children.push('extraC1571');
FS['extraC1572'] = {
  name: 'Элемент_2973.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 2973,
};
FS['music'].children.push('extraC1572');
FS['extraC1573'] = {
  name: 'Заготовка_2974.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 2974,
};
FS['downloads'].children.push('extraC1573');
FS['extraC1574'] = {
  name: 'Шаблон_2975.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 2975,
};
FS['videos'].children.push('extraC1574');
FS['extraC1575'] = {
  name: 'Документ_2976.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 2976,
};
FS['projects'].children.push('extraC1575');
FS['extraC1576'] = {
  name: 'Отчёт_2977.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 2977,
};
FS['school'].children.push('extraC1576');
FS['extraC1577'] = {
  name: 'Заметка_2978.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 2978,
};
FS['work'].children.push('extraC1577');
FS['extraC1578'] = {
  name: 'Проект_2979.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 2979,
};
FS['archive'].children.push('extraC1578');
FS['extraC1579'] = {
  name: 'Презентация_2980.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 2980,
};
FS['backup'].children.push('extraC1579');
FS['extraC1580'] = {
  name: 'Таблица_2981.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 2981,
};
FS['documents'].children.push('extraC1580');
FS['extraC1581'] = {
  name: 'Фото_2982.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 2982,
};
FS['pictures'].children.push('extraC1581');
FS['extraC1582'] = {
  name: 'Рисунок_2983.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 2983,
};
FS['music'].children.push('extraC1582');
FS['extraC1583'] = {
  name: 'Трек_2984.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 2984,
};
FS['downloads'].children.push('extraC1583');
FS['extraC1584'] = {
  name: 'Видео_2985.txt',
  icon: '📝',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 2985,
};
FS['videos'].children.push('extraC1584');
FS['extraC1585'] = {
  name: 'Архив_2986.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 2986,
};
FS['projects'].children.push('extraC1585');
FS['extraC1586'] = {
  name: 'Программа_2987.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 2987,
};
FS['school'].children.push('extraC1586');
FS['extraC1587'] = {
  name: 'Инструкция_2988.mp3',
  icon: '🎵',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 2988,
};
FS['work'].children.push('extraC1587');
FS['extraC1588'] = {
  name: 'Список_2989.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 2989,
};
FS['archive'].children.push('extraC1588');
FS['extraC1589'] = {
  name: 'Черновик_2990.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 2990,
};
FS['backup'].children.push('extraC1589');
FS['extraC1590'] = {
  name: 'Финал_2991.docx',
  icon: '📘',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 2991,
};
FS['documents'].children.push('extraC1590');
FS['extraC1591'] = {
  name: 'Копия_2992.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 2992,
};
FS['pictures'].children.push('extraC1591');
FS['extraC1592'] = {
  name: 'Резерв_2993.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 2993,
};
FS['music'].children.push('extraC1592');
FS['extraC1593'] = {
  name: 'Материал_2994.css',
  icon: '🎨',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 2994,
};
FS['downloads'].children.push('extraC1593');
FS['extraC1594'] = {
  name: 'Запись_2995.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 2995,
};
FS['videos'].children.push('extraC1594');
FS['extraC1595'] = {
  name: 'Данные_2996.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 2996,
};
FS['projects'].children.push('extraC1595');
FS['extraC1596'] = {
  name: 'Файл_2997.zip',
  icon: '🗜️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 2997,
};
FS['school'].children.push('extraC1596');
FS['extraC1597'] = {
  name: 'Элемент_2998.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 2998,
};
FS['work'].children.push('extraC1597');
FS['extraC1598'] = {
  name: 'Заготовка_2999.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 2999,
};
FS['archive'].children.push('extraC1598');
FS['extraC1599'] = {
  name: 'Шаблон_3000.pptx',
  icon: '📊',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3000,
};
FS['backup'].children.push('extraC1599');
FS['extraC1600'] = {
  name: 'Документ_3001.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3001,
};
FS['documents'].children.push('extraC1600');
FS['extraC1601'] = {
  name: 'Отчёт_3002.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3002,
};
FS['pictures'].children.push('extraC1601');
FS['extraC1602'] = {
  name: 'Заметка_3003.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3003,
};
FS['music'].children.push('extraC1602');
FS['extraC1603'] = {
  name: 'Проект_3004.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3004,
};
FS['downloads'].children.push('extraC1603');
FS['extraC1604'] = {
  name: 'Презентация_3005.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3005,
};
FS['videos'].children.push('extraC1604');
FS['extraC1605'] = {
  name: 'Таблица_3006.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3006,
};
FS['projects'].children.push('extraC1605');
FS['extraC1606'] = {
  name: 'Фото_3007.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3007,
};
FS['school'].children.push('extraC1606');
FS['extraC1607'] = {
  name: 'Рисунок_3008.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3008,
};
FS['work'].children.push('extraC1607');
FS['extraC1608'] = {
  name: 'Трек_3009.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3009,
};
FS['archive'].children.push('extraC1608');
FS['extraC1609'] = {
  name: 'Видео_3010.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3010,
};
FS['backup'].children.push('extraC1609');
FS['extraC1610'] = {
  name: 'Архив_3011.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3011,
};
FS['documents'].children.push('extraC1610');
FS['extraC1611'] = {
  name: 'Программа_3012.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3012,
};
FS['pictures'].children.push('extraC1611');
FS['extraC1612'] = {
  name: 'Инструкция_3013.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3013,
};
FS['music'].children.push('extraC1612');
FS['extraC1613'] = {
  name: 'Список_3014.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3014,
};
FS['downloads'].children.push('extraC1613');
FS['extraC1614'] = {
  name: 'Черновик_3015.exe',
  icon: '💿',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3015,
};
FS['videos'].children.push('extraC1614');
FS['extraC1615'] = {
  name: 'Финал_3016.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3016,
};
FS['projects'].children.push('extraC1615');
FS['extraC1616'] = {
  name: 'Копия_3017.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3017,
};
FS['school'].children.push('extraC1616');
FS['extraC1617'] = {
  name: 'Резерв_3018.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3018,
};
FS['work'].children.push('extraC1617');
FS['extraC1618'] = {
  name: 'Материал_3019.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3019,
};
FS['archive'].children.push('extraC1618');
FS['extraC1619'] = {
  name: 'Запись_3020.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3020,
};
FS['backup'].children.push('extraC1619');
FS['extraC1620'] = {
  name: 'Данные_3021.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3021,
};
FS['documents'].children.push('extraC1620');
FS['extraC1621'] = {
  name: 'Файл_3022.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3022,
};
FS['pictures'].children.push('extraC1621');
FS['extraC1622'] = {
  name: 'Элемент_3023.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3023,
};
FS['music'].children.push('extraC1622');
FS['extraC1623'] = {
  name: 'Заготовка_3024.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3024,
};
FS['downloads'].children.push('extraC1623');
FS['extraC1624'] = {
  name: 'Шаблон_3025.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3025,
};
FS['videos'].children.push('extraC1624');
FS['extraC1625'] = {
  name: 'Документ_3026.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3026,
};
FS['projects'].children.push('extraC1625');
FS['extraC1626'] = {
  name: 'Отчёт_3027.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3027,
};
FS['school'].children.push('extraC1626');
FS['extraC1627'] = {
  name: 'Заметка_3028.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3028,
};
FS['work'].children.push('extraC1627');
FS['extraC1628'] = {
  name: 'Проект_3029.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3029,
};
FS['archive'].children.push('extraC1628');
FS['extraC1629'] = {
  name: 'Презентация_3030.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3030,
};
FS['backup'].children.push('extraC1629');
FS['extraC1630'] = {
  name: 'Таблица_3031.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3031,
};
FS['documents'].children.push('extraC1630');
FS['extraC1631'] = {
  name: 'Фото_3032.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3032,
};
FS['pictures'].children.push('extraC1631');
FS['extraC1632'] = {
  name: 'Рисунок_3033.txt',
  icon: '📝',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3033,
};
FS['music'].children.push('extraC1632');
FS['extraC1633'] = {
  name: 'Трек_3034.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3034,
};
FS['downloads'].children.push('extraC1633');
FS['extraC1634'] = {
  name: 'Видео_3035.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3035,
};
FS['videos'].children.push('extraC1634');
FS['extraC1635'] = {
  name: 'Архив_3036.mp3',
  icon: '🎵',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3036,
};
FS['projects'].children.push('extraC1635');
FS['extraC1636'] = {
  name: 'Программа_3037.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3037,
};
FS['school'].children.push('extraC1636');
FS['extraC1637'] = {
  name: 'Инструкция_3038.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3038,
};
FS['work'].children.push('extraC1637');
FS['extraC1638'] = {
  name: 'Список_3039.docx',
  icon: '📘',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3039,
};
FS['archive'].children.push('extraC1638');
FS['extraC1639'] = {
  name: 'Черновик_3040.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3040,
};
FS['backup'].children.push('extraC1639');
FS['extraC1640'] = {
  name: 'Финал_3041.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3041,
};
FS['documents'].children.push('extraC1640');
FS['extraC1641'] = {
  name: 'Копия_3042.css',
  icon: '🎨',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3042,
};
FS['pictures'].children.push('extraC1641');
FS['extraC1642'] = {
  name: 'Резерв_3043.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3043,
};
FS['music'].children.push('extraC1642');
FS['extraC1643'] = {
  name: 'Материал_3044.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3044,
};
FS['downloads'].children.push('extraC1643');
FS['extraC1644'] = {
  name: 'Запись_3045.zip',
  icon: '🗜️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3045,
};
FS['videos'].children.push('extraC1644');
FS['extraC1645'] = {
  name: 'Данные_3046.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3046,
};
FS['projects'].children.push('extraC1645');
FS['extraC1646'] = {
  name: 'Файл_3047.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3047,
};
FS['school'].children.push('extraC1646');
FS['extraC1647'] = {
  name: 'Элемент_3048.pptx',
  icon: '📊',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3048,
};
FS['work'].children.push('extraC1647');
FS['extraC1648'] = {
  name: 'Заготовка_3049.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3049,
};
FS['archive'].children.push('extraC1648');
FS['extraC1649'] = {
  name: 'Шаблон_3050.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3050,
};
FS['backup'].children.push('extraC1649');
FS['extraC1650'] = {
  name: 'Документ_3051.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3051,
};
FS['documents'].children.push('extraC1650');
FS['extraC1651'] = {
  name: 'Отчёт_3052.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3052,
};
FS['pictures'].children.push('extraC1651');
FS['extraC1652'] = {
  name: 'Заметка_3053.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3053,
};
FS['music'].children.push('extraC1652');
FS['extraC1653'] = {
  name: 'Проект_3054.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3054,
};
FS['downloads'].children.push('extraC1653');
FS['extraC1654'] = {
  name: 'Презентация_3055.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3055,
};
FS['videos'].children.push('extraC1654');
FS['extraC1655'] = {
  name: 'Таблица_3056.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3056,
};
FS['projects'].children.push('extraC1655');
FS['extraC1656'] = {
  name: 'Фото_3057.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3057,
};
FS['school'].children.push('extraC1656');
FS['extraC1657'] = {
  name: 'Рисунок_3058.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3058,
};
FS['work'].children.push('extraC1657');
FS['extraC1658'] = {
  name: 'Трек_3059.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3059,
};
FS['archive'].children.push('extraC1658');
FS['extraC1659'] = {
  name: 'Видео_3060.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3060,
};
FS['backup'].children.push('extraC1659');
FS['extraC1660'] = {
  name: 'Архив_3061.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3061,
};
FS['documents'].children.push('extraC1660');
FS['extraC1661'] = {
  name: 'Программа_3062.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3062,
};
FS['pictures'].children.push('extraC1661');
FS['extraC1662'] = {
  name: 'Инструкция_3063.exe',
  icon: '💿',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3063,
};
FS['music'].children.push('extraC1662');
FS['extraC1663'] = {
  name: 'Список_3064.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3064,
};
FS['downloads'].children.push('extraC1663');
FS['extraC1664'] = {
  name: 'Черновик_3065.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3065,
};
FS['videos'].children.push('extraC1664');
FS['extraC1665'] = {
  name: 'Финал_3066.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3066,
};
FS['projects'].children.push('extraC1665');
FS['extraC1666'] = {
  name: 'Копия_3067.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3067,
};
FS['school'].children.push('extraC1666');
FS['extraC1667'] = {
  name: 'Резерв_3068.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3068,
};
FS['work'].children.push('extraC1667');
FS['extraC1668'] = {
  name: 'Материал_3069.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3069,
};
FS['archive'].children.push('extraC1668');
FS['extraC1669'] = {
  name: 'Запись_3070.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3070,
};
FS['backup'].children.push('extraC1669');
FS['extraC1670'] = {
  name: 'Данные_3071.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3071,
};
FS['documents'].children.push('extraC1670');
FS['extraC1671'] = {
  name: 'Файл_3072.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3072,
};
FS['pictures'].children.push('extraC1671');
FS['extraC1672'] = {
  name: 'Элемент_3073.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3073,
};
FS['music'].children.push('extraC1672');
FS['extraC1673'] = {
  name: 'Заготовка_3074.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3074,
};
FS['downloads'].children.push('extraC1673');
FS['extraC1674'] = {
  name: 'Шаблон_3075.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3075,
};
FS['videos'].children.push('extraC1674');
FS['extraC1675'] = {
  name: 'Документ_3076.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3076,
};
FS['projects'].children.push('extraC1675');
FS['extraC1676'] = {
  name: 'Отчёт_3077.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3077,
};
FS['school'].children.push('extraC1676');
FS['extraC1677'] = {
  name: 'Заметка_3078.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3078,
};
FS['work'].children.push('extraC1677');
FS['extraC1678'] = {
  name: 'Проект_3079.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3079,
};
FS['archive'].children.push('extraC1678');
FS['extraC1679'] = {
  name: 'Презентация_3080.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3080,
};
FS['backup'].children.push('extraC1679');
FS['extraC1680'] = {
  name: 'Таблица_3081.txt',
  icon: '📝',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3081,
};
FS['documents'].children.push('extraC1680');
FS['extraC1681'] = {
  name: 'Фото_3082.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3082,
};
FS['pictures'].children.push('extraC1681');
FS['extraC1682'] = {
  name: 'Рисунок_3083.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3083,
};
FS['music'].children.push('extraC1682');
FS['extraC1683'] = {
  name: 'Трек_3084.mp3',
  icon: '🎵',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3084,
};
FS['downloads'].children.push('extraC1683');
FS['extraC1684'] = {
  name: 'Видео_3085.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3085,
};
FS['videos'].children.push('extraC1684');
FS['extraC1685'] = {
  name: 'Архив_3086.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3086,
};
FS['projects'].children.push('extraC1685');
FS['extraC1686'] = {
  name: 'Программа_3087.docx',
  icon: '📘',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3087,
};
FS['school'].children.push('extraC1686');
FS['extraC1687'] = {
  name: 'Инструкция_3088.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3088,
};
FS['work'].children.push('extraC1687');
FS['extraC1688'] = {
  name: 'Список_3089.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3089,
};
FS['archive'].children.push('extraC1688');
FS['extraC1689'] = {
  name: 'Черновик_3090.css',
  icon: '🎨',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3090,
};
FS['backup'].children.push('extraC1689');
FS['extraC1690'] = {
  name: 'Финал_3091.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3091,
};
FS['documents'].children.push('extraC1690');
FS['extraC1691'] = {
  name: 'Копия_3092.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3092,
};
FS['pictures'].children.push('extraC1691');
FS['extraC1692'] = {
  name: 'Резерв_3093.zip',
  icon: '🗜️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3093,
};
FS['music'].children.push('extraC1692');
FS['extraC1693'] = {
  name: 'Материал_3094.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3094,
};
FS['downloads'].children.push('extraC1693');
FS['extraC1694'] = {
  name: 'Запись_3095.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3095,
};
FS['videos'].children.push('extraC1694');
FS['extraC1695'] = {
  name: 'Данные_3096.pptx',
  icon: '📊',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3096,
};
FS['projects'].children.push('extraC1695');
FS['extraC1696'] = {
  name: 'Файл_3097.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3097,
};
FS['school'].children.push('extraC1696');
FS['extraC1697'] = {
  name: 'Элемент_3098.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3098,
};
FS['work'].children.push('extraC1697');
FS['extraC1698'] = {
  name: 'Заготовка_3099.png',
  icon: '🖼️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3099,
};
FS['archive'].children.push('extraC1698');
FS['extraC1699'] = {
  name: 'Шаблон_3100.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3100,
};
FS['backup'].children.push('extraC1699');
FS['extraC1700'] = {
  name: 'Документ_3101.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3101,
};
FS['documents'].children.push('extraC1700');
FS['extraC1701'] = {
  name: 'Отчёт_3102.pdf',
  icon: '📕',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3102,
};
FS['pictures'].children.push('extraC1701');
FS['extraC1702'] = {
  name: 'Заметка_3103.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3103,
};
FS['music'].children.push('extraC1702');
FS['extraC1703'] = {
  name: 'Проект_3104.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3104,
};
FS['downloads'].children.push('extraC1703');
FS['extraC1704'] = {
  name: 'Презентация_3105.js',
  icon: '💻',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3105,
};
FS['videos'].children.push('extraC1704');
FS['extraC1705'] = {
  name: 'Таблица_3106.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3106,
};
FS['projects'].children.push('extraC1705');
FS['extraC1706'] = {
  name: 'Фото_3107.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3107,
};
FS['school'].children.push('extraC1706');
FS['extraC1707'] = {
  name: 'Рисунок_3108.py',
  icon: '🐍',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3108,
};
FS['work'].children.push('extraC1707');
FS['extraC1708'] = {
  name: 'Трек_3109.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3109,
};
FS['archive'].children.push('extraC1708');
FS['extraC1709'] = {
  name: 'Видео_3110.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3110,
};
FS['backup'].children.push('extraC1709');
FS['extraC1710'] = {
  name: 'Архив_3111.exe',
  icon: '💿',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3111,
};
FS['documents'].children.push('extraC1710');
FS['extraC1711'] = {
  name: 'Программа_3112.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3112,
};
FS['pictures'].children.push('extraC1711');
FS['extraC1712'] = {
  name: 'Инструкция_3113.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3113,
};
FS['music'].children.push('extraC1712');
FS['extraC1713'] = {
  name: 'Список_3114.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3114,
};
FS['downloads'].children.push('extraC1713');
FS['extraC1714'] = {
  name: 'Черновик_3115.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3115,
};
FS['videos'].children.push('extraC1714');
FS['extraC1715'] = {
  name: 'Финал_3116.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3116,
};
FS['projects'].children.push('extraC1715');
FS['extraC1716'] = {
  name: 'Копия_3117.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3117,
};
FS['school'].children.push('extraC1716');
FS['extraC1717'] = {
  name: 'Резерв_3118.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3118,
};
FS['work'].children.push('extraC1717');
FS['extraC1718'] = {
  name: 'Материал_3119.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3119,
};
FS['archive'].children.push('extraC1718');
FS['extraC1719'] = {
  name: 'Запись_3120.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3120,
};
FS['backup'].children.push('extraC1719');
FS['extraC1720'] = {
  name: 'Данные_3121.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3121,
};
FS['documents'].children.push('extraC1720');
FS['extraC1721'] = {
  name: 'Файл_3122.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3122,
};
FS['pictures'].children.push('extraC1721');
FS['extraC1722'] = {
  name: 'Элемент_3123.html',
  icon: '🌐',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3123,
};
FS['music'].children.push('extraC1722');
FS['extraC1723'] = {
  name: 'Заготовка_3124.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3124,
};
FS['downloads'].children.push('extraC1723');
FS['extraC1724'] = {
  name: 'Шаблон_3125.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3125,
};
FS['videos'].children.push('extraC1724');
FS['extraC1725'] = {
  name: 'Документ_3126.md',
  icon: '📝',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3126,
};
FS['projects'].children.push('extraC1725');
FS['extraC1726'] = {
  name: 'Отчёт_3127.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3127,
};
FS['school'].children.push('extraC1726');
FS['extraC1727'] = {
  name: 'Заметка_3128.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3128,
};
FS['work'].children.push('extraC1727');
FS['extraC1728'] = {
  name: 'Проект_3129.txt',
  icon: '📝',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3129,
};
FS['archive'].children.push('extraC1728');
FS['extraC1729'] = {
  name: 'Презентация_3130.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3130,
};
FS['backup'].children.push('extraC1729');
FS['extraC1730'] = {
  name: 'Таблица_3131.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3131,
};
FS['documents'].children.push('extraC1730');
FS['extraC1731'] = {
  name: 'Фото_3132.mp3',
  icon: '🎵',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3132,
};
FS['pictures'].children.push('extraC1731');
FS['extraC1732'] = {
  name: 'Рисунок_3133.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3133,
};
FS['music'].children.push('extraC1732');
FS['extraC1733'] = {
  name: 'Трек_3134.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3134,
};
FS['downloads'].children.push('extraC1733');
FS['extraC1734'] = {
  name: 'Видео_3135.docx',
  icon: '📘',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3135,
};
FS['videos'].children.push('extraC1734');
FS['extraC1735'] = {
  name: 'Архив_3136.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3136,
};
FS['projects'].children.push('extraC1735');
FS['extraC1736'] = {
  name: 'Программа_3137.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3137,
};
FS['school'].children.push('extraC1736');
FS['extraC1737'] = {
  name: 'Инструкция_3138.css',
  icon: '🎨',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3138,
};
FS['work'].children.push('extraC1737');
FS['extraC1738'] = {
  name: 'Список_3139.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3139,
};
FS['archive'].children.push('extraC1738');
FS['extraC1739'] = {
  name: 'Черновик_3140.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3140,
};
FS['backup'].children.push('extraC1739');
FS['extraC1740'] = {
  name: 'Финал_3141.zip',
  icon: '🗜️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3141,
};
FS['documents'].children.push('extraC1740');
FS['extraC1741'] = {
  name: 'Копия_3142.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3142,
};
FS['pictures'].children.push('extraC1741');
FS['extraC1742'] = {
  name: 'Резерв_3143.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3143,
};
FS['music'].children.push('extraC1742');
FS['extraC1743'] = {
  name: 'Материал_3144.pptx',
  icon: '📊',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3144,
};
FS['downloads'].children.push('extraC1743');
FS['extraC1744'] = {
  name: 'Запись_3145.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3145,
};
FS['videos'].children.push('extraC1744');
FS['extraC1745'] = {
  name: 'Данные_3146.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3146,
};
FS['projects'].children.push('extraC1745');
FS['extraC1746'] = {
  name: 'Файл_3147.png',
  icon: '🖼️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3147,
};
FS['school'].children.push('extraC1746');
FS['extraC1747'] = {
  name: 'Элемент_3148.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3148,
};
FS['work'].children.push('extraC1747');
FS['extraC1748'] = {
  name: 'Заготовка_3149.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3149,
};
FS['archive'].children.push('extraC1748');
FS['extraC1749'] = {
  name: 'Шаблон_3150.pdf',
  icon: '📕',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3150,
};
FS['backup'].children.push('extraC1749');
FS['extraC1750'] = {
  name: 'Документ_3151.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3151,
};
FS['documents'].children.push('extraC1750');
FS['extraC1751'] = {
  name: 'Отчёт_3152.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3152,
};
FS['pictures'].children.push('extraC1751');
FS['extraC1752'] = {
  name: 'Заметка_3153.js',
  icon: '💻',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3153,
};
FS['music'].children.push('extraC1752');
FS['extraC1753'] = {
  name: 'Проект_3154.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3154,
};
FS['downloads'].children.push('extraC1753');
FS['extraC1754'] = {
  name: 'Презентация_3155.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3155,
};
FS['videos'].children.push('extraC1754');
FS['extraC1755'] = {
  name: 'Таблица_3156.py',
  icon: '🐍',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3156,
};
FS['projects'].children.push('extraC1755');
FS['extraC1756'] = {
  name: 'Фото_3157.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3157,
};
FS['school'].children.push('extraC1756');
FS['extraC1757'] = {
  name: 'Рисунок_3158.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3158,
};
FS['work'].children.push('extraC1757');
FS['extraC1758'] = {
  name: 'Трек_3159.exe',
  icon: '💿',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3159,
};
FS['archive'].children.push('extraC1758');
FS['extraC1759'] = {
  name: 'Видео_3160.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3160,
};
FS['backup'].children.push('extraC1759');
FS['extraC1760'] = {
  name: 'Архив_3161.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3161,
};
FS['documents'].children.push('extraC1760');
FS['extraC1761'] = {
  name: 'Программа_3162.jpg',
  icon: '🖼️',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3162,
};
FS['pictures'].children.push('extraC1761');
FS['extraC1762'] = {
  name: 'Инструкция_3163.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3163,
};
FS['music'].children.push('extraC1762');
FS['extraC1763'] = {
  name: 'Список_3164.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3164,
};
FS['downloads'].children.push('extraC1763');
FS['extraC1764'] = {
  name: 'Черновик_3165.mp4',
  icon: '🎬',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3165,
};
FS['videos'].children.push('extraC1764');
FS['extraC1765'] = {
  name: 'Финал_3166.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3166,
};
FS['projects'].children.push('extraC1765');
FS['extraC1766'] = {
  name: 'Копия_3167.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3167,
};
FS['school'].children.push('extraC1766');
FS['extraC1767'] = {
  name: 'Резерв_3168.xlsx',
  icon: '📗',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3168,
};
FS['work'].children.push('extraC1767');
FS['extraC1768'] = {
  name: 'Материал_3169.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3169,
};
FS['archive'].children.push('extraC1768');
FS['extraC1769'] = {
  name: 'Запись_3170.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3170,
};
FS['backup'].children.push('extraC1769');
FS['extraC1770'] = {
  name: 'Данные_3171.html',
  icon: '🌐',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3171,
};
FS['documents'].children.push('extraC1770');
FS['extraC1771'] = {
  name: 'Файл_3172.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3172,
};
FS['pictures'].children.push('extraC1771');
FS['extraC1772'] = {
  name: 'Элемент_3173.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3173,
};
FS['music'].children.push('extraC1772');
FS['extraC1773'] = {
  name: 'Заготовка_3174.md',
  icon: '📝',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3174,
};
FS['downloads'].children.push('extraC1773');
FS['extraC1774'] = {
  name: 'Шаблон_3175.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3175,
};
FS['videos'].children.push('extraC1774');
FS['extraC1775'] = {
  name: 'Документ_3176.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3176,
};
FS['projects'].children.push('extraC1775');
FS['extraC1776'] = {
  name: 'Отчёт_3177.txt',
  icon: '📝',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3177,
};
FS['school'].children.push('extraC1776');
FS['extraC1777'] = {
  name: 'Заметка_3178.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3178,
};
FS['work'].children.push('extraC1777');
FS['extraC1778'] = {
  name: 'Проект_3179.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3179,
};
FS['archive'].children.push('extraC1778');
FS['extraC1779'] = {
  name: 'Презентация_3180.mp3',
  icon: '🎵',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3180,
};
FS['backup'].children.push('extraC1779');
FS['extraC1780'] = {
  name: 'Таблица_3181.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3181,
};
FS['documents'].children.push('extraC1780');
FS['extraC1781'] = {
  name: 'Фото_3182.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3182,
};
FS['pictures'].children.push('extraC1781');
FS['extraC1782'] = {
  name: 'Рисунок_3183.docx',
  icon: '📘',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3183,
};
FS['music'].children.push('extraC1782');
FS['extraC1783'] = {
  name: 'Трек_3184.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3184,
};
FS['downloads'].children.push('extraC1783');
FS['extraC1784'] = {
  name: 'Видео_3185.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3185,
};
FS['videos'].children.push('extraC1784');
FS['extraC1785'] = {
  name: 'Архив_3186.css',
  icon: '🎨',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3186,
};
FS['projects'].children.push('extraC1785');
FS['extraC1786'] = {
  name: 'Программа_3187.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3187,
};
FS['school'].children.push('extraC1786');
FS['extraC1787'] = {
  name: 'Инструкция_3188.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3188,
};
FS['work'].children.push('extraC1787');
FS['extraC1788'] = {
  name: 'Список_3189.zip',
  icon: '🗜️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3189,
};
FS['archive'].children.push('extraC1788');
FS['extraC1789'] = {
  name: 'Черновик_3190.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3190,
};
FS['backup'].children.push('extraC1789');
FS['extraC1790'] = {
  name: 'Финал_3191.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3191,
};
FS['documents'].children.push('extraC1790');
FS['extraC1791'] = {
  name: 'Копия_3192.pptx',
  icon: '📊',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3192,
};
FS['pictures'].children.push('extraC1791');
FS['extraC1792'] = {
  name: 'Резерв_3193.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3193,
};
FS['music'].children.push('extraC1792');
FS['extraC1793'] = {
  name: 'Материал_3194.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3194,
};
FS['downloads'].children.push('extraC1793');
FS['extraC1794'] = {
  name: 'Запись_3195.png',
  icon: '🖼️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3195,
};
FS['videos'].children.push('extraC1794');
FS['extraC1795'] = {
  name: 'Данные_3196.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3196,
};
FS['projects'].children.push('extraC1795');
FS['extraC1796'] = {
  name: 'Файл_3197.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3197,
};
FS['school'].children.push('extraC1796');
FS['extraC1797'] = {
  name: 'Элемент_3198.pdf',
  icon: '📕',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3198,
};
FS['work'].children.push('extraC1797');
FS['extraC1798'] = {
  name: 'Заготовка_3199.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3199,
};
FS['archive'].children.push('extraC1798');
FS['extraC1799'] = {
  name: 'Шаблон_3200.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3200,
};
FS['backup'].children.push('extraC1799');
FS['extraC1800'] = {
  name: 'Документ_3201.js',
  icon: '💻',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3201,
};
FS['documents'].children.push('extraC1800');
FS['extraC1801'] = {
  name: 'Отчёт_3202.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3202,
};
FS['pictures'].children.push('extraC1801');
FS['extraC1802'] = {
  name: 'Заметка_3203.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3203,
};
FS['music'].children.push('extraC1802');
FS['extraC1803'] = {
  name: 'Проект_3204.py',
  icon: '🐍',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3204,
};
FS['downloads'].children.push('extraC1803');
FS['extraC1804'] = {
  name: 'Презентация_3205.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3205,
};
FS['videos'].children.push('extraC1804');
FS['extraC1805'] = {
  name: 'Таблица_3206.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3206,
};
FS['projects'].children.push('extraC1805');
FS['extraC1806'] = {
  name: 'Фото_3207.exe',
  icon: '💿',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3207,
};
FS['school'].children.push('extraC1806');
FS['extraC1807'] = {
  name: 'Рисунок_3208.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3208,
};
FS['work'].children.push('extraC1807');
FS['extraC1808'] = {
  name: 'Трек_3209.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3209,
};
FS['archive'].children.push('extraC1808');
FS['extraC1809'] = {
  name: 'Видео_3210.jpg',
  icon: '🖼️',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3210,
};
FS['backup'].children.push('extraC1809');
FS['extraC1810'] = {
  name: 'Архив_3211.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3211,
};
FS['documents'].children.push('extraC1810');
FS['extraC1811'] = {
  name: 'Программа_3212.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3212,
};
FS['pictures'].children.push('extraC1811');
FS['extraC1812'] = {
  name: 'Инструкция_3213.mp4',
  icon: '🎬',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3213,
};
FS['music'].children.push('extraC1812');
FS['extraC1813'] = {
  name: 'Список_3214.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3214,
};
FS['downloads'].children.push('extraC1813');
FS['extraC1814'] = {
  name: 'Черновик_3215.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3215,
};
FS['videos'].children.push('extraC1814');
FS['extraC1815'] = {
  name: 'Финал_3216.xlsx',
  icon: '📗',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3216,
};
FS['projects'].children.push('extraC1815');
FS['extraC1816'] = {
  name: 'Копия_3217.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3217,
};
FS['school'].children.push('extraC1816');
FS['extraC1817'] = {
  name: 'Резерв_3218.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3218,
};
FS['work'].children.push('extraC1817');
FS['extraC1818'] = {
  name: 'Материал_3219.html',
  icon: '🌐',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3219,
};
FS['archive'].children.push('extraC1818');
FS['extraC1819'] = {
  name: 'Запись_3220.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3220,
};
FS['backup'].children.push('extraC1819');
FS['extraC1820'] = {
  name: 'Данные_3221.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3221,
};
FS['documents'].children.push('extraC1820');
FS['extraC1821'] = {
  name: 'Файл_3222.md',
  icon: '📝',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3222,
};
FS['pictures'].children.push('extraC1821');
FS['extraC1822'] = {
  name: 'Элемент_3223.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3223,
};
FS['music'].children.push('extraC1822');
FS['extraC1823'] = {
  name: 'Заготовка_3224.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3224,
};
FS['downloads'].children.push('extraC1823');
FS['extraC1824'] = {
  name: 'Шаблон_3225.txt',
  icon: '📝',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3225,
};
FS['videos'].children.push('extraC1824');
FS['extraC1825'] = {
  name: 'Документ_3226.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3226,
};
FS['projects'].children.push('extraC1825');
FS['extraC1826'] = {
  name: 'Отчёт_3227.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3227,
};
FS['school'].children.push('extraC1826');
FS['extraC1827'] = {
  name: 'Заметка_3228.mp3',
  icon: '🎵',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3228,
};
FS['work'].children.push('extraC1827');
FS['extraC1828'] = {
  name: 'Проект_3229.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3229,
};
FS['archive'].children.push('extraC1828');
FS['extraC1829'] = {
  name: 'Презентация_3230.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3230,
};
FS['backup'].children.push('extraC1829');
FS['extraC1830'] = {
  name: 'Таблица_3231.docx',
  icon: '📘',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3231,
};
FS['documents'].children.push('extraC1830');
FS['extraC1831'] = {
  name: 'Фото_3232.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3232,
};
FS['pictures'].children.push('extraC1831');
FS['extraC1832'] = {
  name: 'Рисунок_3233.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3233,
};
FS['music'].children.push('extraC1832');
FS['extraC1833'] = {
  name: 'Трек_3234.css',
  icon: '🎨',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3234,
};
FS['downloads'].children.push('extraC1833');
FS['extraC1834'] = {
  name: 'Видео_3235.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3235,
};
FS['videos'].children.push('extraC1834');
FS['extraC1835'] = {
  name: 'Архив_3236.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3236,
};
FS['projects'].children.push('extraC1835');
FS['extraC1836'] = {
  name: 'Программа_3237.zip',
  icon: '🗜️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3237,
};
FS['school'].children.push('extraC1836');
FS['extraC1837'] = {
  name: 'Инструкция_3238.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3238,
};
FS['work'].children.push('extraC1837');
FS['extraC1838'] = {
  name: 'Список_3239.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3239,
};
FS['archive'].children.push('extraC1838');
FS['extraC1839'] = {
  name: 'Черновик_3240.pptx',
  icon: '📊',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3240,
};
FS['backup'].children.push('extraC1839');
FS['extraC1840'] = {
  name: 'Финал_3241.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3241,
};
FS['documents'].children.push('extraC1840');
FS['extraC1841'] = {
  name: 'Копия_3242.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3242,
};
FS['pictures'].children.push('extraC1841');
FS['extraC1842'] = {
  name: 'Резерв_3243.png',
  icon: '🖼️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3243,
};
FS['music'].children.push('extraC1842');
FS['extraC1843'] = {
  name: 'Материал_3244.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3244,
};
FS['downloads'].children.push('extraC1843');
FS['extraC1844'] = {
  name: 'Запись_3245.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3245,
};
FS['videos'].children.push('extraC1844');
FS['extraC1845'] = {
  name: 'Данные_3246.pdf',
  icon: '📕',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3246,
};
FS['projects'].children.push('extraC1845');
FS['extraC1846'] = {
  name: 'Файл_3247.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3247,
};
FS['school'].children.push('extraC1846');
FS['extraC1847'] = {
  name: 'Элемент_3248.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3248,
};
FS['work'].children.push('extraC1847');
FS['extraC1848'] = {
  name: 'Заготовка_3249.js',
  icon: '💻',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3249,
};
FS['archive'].children.push('extraC1848');
FS['extraC1849'] = {
  name: 'Шаблон_3250.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3250,
};
FS['backup'].children.push('extraC1849');
FS['extraC1850'] = {
  name: 'Документ_3251.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3251,
};
FS['documents'].children.push('extraC1850');
FS['extraC1851'] = {
  name: 'Отчёт_3252.py',
  icon: '🐍',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3252,
};
FS['pictures'].children.push('extraC1851');
FS['extraC1852'] = {
  name: 'Заметка_3253.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3253,
};
FS['music'].children.push('extraC1852');
FS['extraC1853'] = {
  name: 'Проект_3254.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3254,
};
FS['downloads'].children.push('extraC1853');
FS['extraC1854'] = {
  name: 'Презентация_3255.exe',
  icon: '💿',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3255,
};
FS['videos'].children.push('extraC1854');
FS['extraC1855'] = {
  name: 'Таблица_3256.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3256,
};
FS['projects'].children.push('extraC1855');
FS['extraC1856'] = {
  name: 'Фото_3257.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3257,
};
FS['school'].children.push('extraC1856');
FS['extraC1857'] = {
  name: 'Рисунок_3258.jpg',
  icon: '🖼️',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3258,
};
FS['work'].children.push('extraC1857');
FS['extraC1858'] = {
  name: 'Трек_3259.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3259,
};
FS['archive'].children.push('extraC1858');
FS['extraC1859'] = {
  name: 'Видео_3260.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3260,
};
FS['backup'].children.push('extraC1859');
FS['extraC1860'] = {
  name: 'Архив_3261.mp4',
  icon: '🎬',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3261,
};
FS['documents'].children.push('extraC1860');
FS['extraC1861'] = {
  name: 'Программа_3262.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3262,
};
FS['pictures'].children.push('extraC1861');
FS['extraC1862'] = {
  name: 'Инструкция_3263.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3263,
};
FS['music'].children.push('extraC1862');
FS['extraC1863'] = {
  name: 'Список_3264.xlsx',
  icon: '📗',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3264,
};
FS['downloads'].children.push('extraC1863');
FS['extraC1864'] = {
  name: 'Черновик_3265.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3265,
};
FS['videos'].children.push('extraC1864');
FS['extraC1865'] = {
  name: 'Финал_3266.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3266,
};
FS['projects'].children.push('extraC1865');
FS['extraC1866'] = {
  name: 'Копия_3267.html',
  icon: '🌐',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3267,
};
FS['school'].children.push('extraC1866');
FS['extraC1867'] = {
  name: 'Резерв_3268.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3268,
};
FS['work'].children.push('extraC1867');
FS['extraC1868'] = {
  name: 'Материал_3269.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3269,
};
FS['archive'].children.push('extraC1868');
FS['extraC1869'] = {
  name: 'Запись_3270.md',
  icon: '📝',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3270,
};
FS['backup'].children.push('extraC1869');
FS['extraC1870'] = {
  name: 'Данные_3271.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3271,
};
FS['documents'].children.push('extraC1870');
FS['extraC1871'] = {
  name: 'Файл_3272.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3272,
};
FS['pictures'].children.push('extraC1871');
FS['extraC1872'] = {
  name: 'Элемент_3273.txt',
  icon: '📝',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3273,
};
FS['music'].children.push('extraC1872');
FS['extraC1873'] = {
  name: 'Заготовка_3274.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3274,
};
FS['downloads'].children.push('extraC1873');
FS['extraC1874'] = {
  name: 'Шаблон_3275.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3275,
};
FS['videos'].children.push('extraC1874');
FS['extraC1875'] = {
  name: 'Документ_3276.mp3',
  icon: '🎵',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3276,
};
FS['projects'].children.push('extraC1875');
FS['extraC1876'] = {
  name: 'Отчёт_3277.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3277,
};
FS['school'].children.push('extraC1876');
FS['extraC1877'] = {
  name: 'Заметка_3278.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3278,
};
FS['work'].children.push('extraC1877');
FS['extraC1878'] = {
  name: 'Проект_3279.docx',
  icon: '📘',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3279,
};
FS['archive'].children.push('extraC1878');
FS['extraC1879'] = {
  name: 'Презентация_3280.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3280,
};
FS['backup'].children.push('extraC1879');
FS['extraC1880'] = {
  name: 'Таблица_3281.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3281,
};
FS['documents'].children.push('extraC1880');
FS['extraC1881'] = {
  name: 'Фото_3282.css',
  icon: '🎨',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3282,
};
FS['pictures'].children.push('extraC1881');
FS['extraC1882'] = {
  name: 'Рисунок_3283.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3283,
};
FS['music'].children.push('extraC1882');
FS['extraC1883'] = {
  name: 'Трек_3284.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3284,
};
FS['downloads'].children.push('extraC1883');
FS['extraC1884'] = {
  name: 'Видео_3285.zip',
  icon: '🗜️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3285,
};
FS['videos'].children.push('extraC1884');
FS['extraC1885'] = {
  name: 'Архив_3286.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3286,
};
FS['projects'].children.push('extraC1885');
FS['extraC1886'] = {
  name: 'Программа_3287.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3287,
};
FS['school'].children.push('extraC1886');
FS['extraC1887'] = {
  name: 'Инструкция_3288.pptx',
  icon: '📊',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3288,
};
FS['work'].children.push('extraC1887');
FS['extraC1888'] = {
  name: 'Список_3289.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3289,
};
FS['archive'].children.push('extraC1888');
FS['extraC1889'] = {
  name: 'Черновик_3290.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3290,
};
FS['backup'].children.push('extraC1889');
FS['extraC1890'] = {
  name: 'Финал_3291.png',
  icon: '🖼️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3291,
};
FS['documents'].children.push('extraC1890');
FS['extraC1891'] = {
  name: 'Копия_3292.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3292,
};
FS['pictures'].children.push('extraC1891');
FS['extraC1892'] = {
  name: 'Резерв_3293.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3293,
};
FS['music'].children.push('extraC1892');
FS['extraC1893'] = {
  name: 'Материал_3294.pdf',
  icon: '📕',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3294,
};
FS['downloads'].children.push('extraC1893');
FS['extraC1894'] = {
  name: 'Запись_3295.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3295,
};
FS['videos'].children.push('extraC1894');
FS['extraC1895'] = {
  name: 'Данные_3296.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3296,
};
FS['projects'].children.push('extraC1895');
FS['extraC1896'] = {
  name: 'Файл_3297.js',
  icon: '💻',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3297,
};
FS['school'].children.push('extraC1896');
FS['extraC1897'] = {
  name: 'Элемент_3298.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3298,
};
FS['work'].children.push('extraC1897');
FS['extraC1898'] = {
  name: 'Заготовка_3299.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3299,
};
FS['archive'].children.push('extraC1898');
FS['extraC1899'] = {
  name: 'Шаблон_3300.py',
  icon: '🐍',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3300,
};
FS['backup'].children.push('extraC1899');
FS['extraC1900'] = {
  name: 'Документ_3301.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3301,
};
FS['documents'].children.push('extraC1900');
FS['extraC1901'] = {
  name: 'Отчёт_3302.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3302,
};
FS['pictures'].children.push('extraC1901');
FS['extraC1902'] = {
  name: 'Заметка_3303.exe',
  icon: '💿',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3303,
};
FS['music'].children.push('extraC1902');
FS['extraC1903'] = {
  name: 'Проект_3304.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3304,
};
FS['downloads'].children.push('extraC1903');
FS['extraC1904'] = {
  name: 'Презентация_3305.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3305,
};
FS['videos'].children.push('extraC1904');
FS['extraC1905'] = {
  name: 'Таблица_3306.jpg',
  icon: '🖼️',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3306,
};
FS['projects'].children.push('extraC1905');
FS['extraC1906'] = {
  name: 'Фото_3307.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3307,
};
FS['school'].children.push('extraC1906');
FS['extraC1907'] = {
  name: 'Рисунок_3308.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3308,
};
FS['work'].children.push('extraC1907');
FS['extraC1908'] = {
  name: 'Трек_3309.mp4',
  icon: '🎬',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3309,
};
FS['archive'].children.push('extraC1908');
FS['extraC1909'] = {
  name: 'Видео_3310.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3310,
};
FS['backup'].children.push('extraC1909');
FS['extraC1910'] = {
  name: 'Архив_3311.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3311,
};
FS['documents'].children.push('extraC1910');
FS['extraC1911'] = {
  name: 'Программа_3312.xlsx',
  icon: '📗',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3312,
};
FS['pictures'].children.push('extraC1911');
FS['extraC1912'] = {
  name: 'Инструкция_3313.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3313,
};
FS['music'].children.push('extraC1912');
FS['extraC1913'] = {
  name: 'Список_3314.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3314,
};
FS['downloads'].children.push('extraC1913');
FS['extraC1914'] = {
  name: 'Черновик_3315.html',
  icon: '🌐',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3315,
};
FS['videos'].children.push('extraC1914');
FS['extraC1915'] = {
  name: 'Финал_3316.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3316,
};
FS['projects'].children.push('extraC1915');
FS['extraC1916'] = {
  name: 'Копия_3317.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3317,
};
FS['school'].children.push('extraC1916');
FS['extraC1917'] = {
  name: 'Резерв_3318.md',
  icon: '📝',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3318,
};
FS['work'].children.push('extraC1917');
FS['extraC1918'] = {
  name: 'Материал_3319.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3319,
};
FS['archive'].children.push('extraC1918');
FS['extraC1919'] = {
  name: 'Запись_3320.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3320,
};
FS['backup'].children.push('extraC1919');
FS['extraC1920'] = {
  name: 'Данные_3321.txt',
  icon: '📝',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3321,
};
FS['documents'].children.push('extraC1920');
FS['extraC1921'] = {
  name: 'Файл_3322.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3322,
};
FS['pictures'].children.push('extraC1921');
FS['extraC1922'] = {
  name: 'Элемент_3323.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3323,
};
FS['music'].children.push('extraC1922');
FS['extraC1923'] = {
  name: 'Заготовка_3324.mp3',
  icon: '🎵',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3324,
};
FS['downloads'].children.push('extraC1923');
FS['extraC1924'] = {
  name: 'Шаблон_3325.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3325,
};
FS['videos'].children.push('extraC1924');
FS['extraC1925'] = {
  name: 'Документ_3326.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3326,
};
FS['projects'].children.push('extraC1925');
FS['extraC1926'] = {
  name: 'Отчёт_3327.docx',
  icon: '📘',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3327,
};
FS['school'].children.push('extraC1926');
FS['extraC1927'] = {
  name: 'Заметка_3328.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3328,
};
FS['work'].children.push('extraC1927');
FS['extraC1928'] = {
  name: 'Проект_3329.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3329,
};
FS['archive'].children.push('extraC1928');
FS['extraC1929'] = {
  name: 'Презентация_3330.css',
  icon: '🎨',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3330,
};
FS['backup'].children.push('extraC1929');
FS['extraC1930'] = {
  name: 'Таблица_3331.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3331,
};
FS['documents'].children.push('extraC1930');
FS['extraC1931'] = {
  name: 'Фото_3332.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3332,
};
FS['pictures'].children.push('extraC1931');
FS['extraC1932'] = {
  name: 'Рисунок_3333.zip',
  icon: '🗜️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3333,
};
FS['music'].children.push('extraC1932');
FS['extraC1933'] = {
  name: 'Трек_3334.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3334,
};
FS['downloads'].children.push('extraC1933');
FS['extraC1934'] = {
  name: 'Видео_3335.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3335,
};
FS['videos'].children.push('extraC1934');
FS['extraC1935'] = {
  name: 'Архив_3336.pptx',
  icon: '📊',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3336,
};
FS['projects'].children.push('extraC1935');
FS['extraC1936'] = {
  name: 'Программа_3337.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3337,
};
FS['school'].children.push('extraC1936');
FS['extraC1937'] = {
  name: 'Инструкция_3338.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3338,
};
FS['work'].children.push('extraC1937');
FS['extraC1938'] = {
  name: 'Список_3339.png',
  icon: '🖼️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3339,
};
FS['archive'].children.push('extraC1938');
FS['extraC1939'] = {
  name: 'Черновик_3340.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3340,
};
FS['backup'].children.push('extraC1939');
FS['extraC1940'] = {
  name: 'Финал_3341.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3341,
};
FS['documents'].children.push('extraC1940');
FS['extraC1941'] = {
  name: 'Копия_3342.pdf',
  icon: '📕',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3342,
};
FS['pictures'].children.push('extraC1941');
FS['extraC1942'] = {
  name: 'Резерв_3343.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3343,
};
FS['music'].children.push('extraC1942');
FS['extraC1943'] = {
  name: 'Материал_3344.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3344,
};
FS['downloads'].children.push('extraC1943');
FS['extraC1944'] = {
  name: 'Запись_3345.js',
  icon: '💻',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3345,
};
FS['videos'].children.push('extraC1944');
FS['extraC1945'] = {
  name: 'Данные_3346.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3346,
};
FS['projects'].children.push('extraC1945');
FS['extraC1946'] = {
  name: 'Файл_3347.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3347,
};
FS['school'].children.push('extraC1946');
FS['extraC1947'] = {
  name: 'Элемент_3348.py',
  icon: '🐍',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3348,
};
FS['work'].children.push('extraC1947');
FS['extraC1948'] = {
  name: 'Заготовка_3349.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3349,
};
FS['archive'].children.push('extraC1948');
FS['extraC1949'] = {
  name: 'Шаблон_3350.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3350,
};
FS['backup'].children.push('extraC1949');
FS['extraC1950'] = {
  name: 'Документ_3351.exe',
  icon: '💿',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3351,
};
FS['documents'].children.push('extraC1950');
FS['extraC1951'] = {
  name: 'Отчёт_3352.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3352,
};
FS['pictures'].children.push('extraC1951');
FS['extraC1952'] = {
  name: 'Заметка_3353.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3353,
};
FS['music'].children.push('extraC1952');
FS['extraC1953'] = {
  name: 'Проект_3354.jpg',
  icon: '🖼️',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3354,
};
FS['downloads'].children.push('extraC1953');
FS['extraC1954'] = {
  name: 'Презентация_3355.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3355,
};
FS['videos'].children.push('extraC1954');
FS['extraC1955'] = {
  name: 'Таблица_3356.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3356,
};
FS['projects'].children.push('extraC1955');
FS['extraC1956'] = {
  name: 'Фото_3357.mp4',
  icon: '🎬',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3357,
};
FS['school'].children.push('extraC1956');
FS['extraC1957'] = {
  name: 'Рисунок_3358.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3358,
};
FS['work'].children.push('extraC1957');
FS['extraC1958'] = {
  name: 'Трек_3359.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3359,
};
FS['archive'].children.push('extraC1958');
FS['extraC1959'] = {
  name: 'Видео_3360.xlsx',
  icon: '📗',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3360,
};
FS['backup'].children.push('extraC1959');
FS['extraC1960'] = {
  name: 'Архив_3361.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3361,
};
FS['documents'].children.push('extraC1960');
FS['extraC1961'] = {
  name: 'Программа_3362.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3362,
};
FS['pictures'].children.push('extraC1961');
FS['extraC1962'] = {
  name: 'Инструкция_3363.html',
  icon: '🌐',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3363,
};
FS['music'].children.push('extraC1962');
FS['extraC1963'] = {
  name: 'Список_3364.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3364,
};
FS['downloads'].children.push('extraC1963');
FS['extraC1964'] = {
  name: 'Черновик_3365.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3365,
};
FS['videos'].children.push('extraC1964');
FS['extraC1965'] = {
  name: 'Финал_3366.md',
  icon: '📝',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3366,
};
FS['projects'].children.push('extraC1965');
FS['extraC1966'] = {
  name: 'Копия_3367.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3367,
};
FS['school'].children.push('extraC1966');
FS['extraC1967'] = {
  name: 'Резерв_3368.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3368,
};
FS['work'].children.push('extraC1967');
FS['extraC1968'] = {
  name: 'Материал_3369.txt',
  icon: '📝',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3369,
};
FS['archive'].children.push('extraC1968');
FS['extraC1969'] = {
  name: 'Запись_3370.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3370,
};
FS['backup'].children.push('extraC1969');
FS['extraC1970'] = {
  name: 'Данные_3371.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3371,
};
FS['documents'].children.push('extraC1970');
FS['extraC1971'] = {
  name: 'Файл_3372.mp3',
  icon: '🎵',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3372,
};
FS['pictures'].children.push('extraC1971');
FS['extraC1972'] = {
  name: 'Элемент_3373.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3373,
};
FS['music'].children.push('extraC1972');
FS['extraC1973'] = {
  name: 'Заготовка_3374.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3374,
};
FS['downloads'].children.push('extraC1973');
FS['extraC1974'] = {
  name: 'Шаблон_3375.docx',
  icon: '📘',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3375,
};
FS['videos'].children.push('extraC1974');
FS['extraC1975'] = {
  name: 'Документ_3376.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3376,
};
FS['projects'].children.push('extraC1975');
FS['extraC1976'] = {
  name: 'Отчёт_3377.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3377,
};
FS['school'].children.push('extraC1976');
FS['extraC1977'] = {
  name: 'Заметка_3378.css',
  icon: '🎨',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3378,
};
FS['work'].children.push('extraC1977');
FS['extraC1978'] = {
  name: 'Проект_3379.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3379,
};
FS['archive'].children.push('extraC1978');
FS['extraC1979'] = {
  name: 'Презентация_3380.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3380,
};
FS['backup'].children.push('extraC1979');
FS['extraC1980'] = {
  name: 'Таблица_3381.zip',
  icon: '🗜️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3381,
};
FS['documents'].children.push('extraC1980');
FS['extraC1981'] = {
  name: 'Фото_3382.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3382,
};
FS['pictures'].children.push('extraC1981');
FS['extraC1982'] = {
  name: 'Рисунок_3383.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3383,
};
FS['music'].children.push('extraC1982');
FS['extraC1983'] = {
  name: 'Трек_3384.pptx',
  icon: '📊',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3384,
};
FS['downloads'].children.push('extraC1983');
FS['extraC1984'] = {
  name: 'Видео_3385.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3385,
};
FS['videos'].children.push('extraC1984');
FS['extraC1985'] = {
  name: 'Архив_3386.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3386,
};
FS['projects'].children.push('extraC1985');
FS['extraC1986'] = {
  name: 'Программа_3387.png',
  icon: '🖼️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3387,
};
FS['school'].children.push('extraC1986');
FS['extraC1987'] = {
  name: 'Инструкция_3388.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3388,
};
FS['work'].children.push('extraC1987');
FS['extraC1988'] = {
  name: 'Список_3389.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3389,
};
FS['archive'].children.push('extraC1988');
FS['extraC1989'] = {
  name: 'Черновик_3390.pdf',
  icon: '📕',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3390,
};
FS['backup'].children.push('extraC1989');
FS['extraC1990'] = {
  name: 'Финал_3391.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3391,
};
FS['documents'].children.push('extraC1990');
FS['extraC1991'] = {
  name: 'Копия_3392.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3392,
};
FS['pictures'].children.push('extraC1991');
FS['extraC1992'] = {
  name: 'Резерв_3393.js',
  icon: '💻',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3393,
};
FS['music'].children.push('extraC1992');
FS['extraC1993'] = {
  name: 'Материал_3394.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3394,
};
FS['downloads'].children.push('extraC1993');
FS['extraC1994'] = {
  name: 'Запись_3395.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3395,
};
FS['videos'].children.push('extraC1994');
FS['extraC1995'] = {
  name: 'Данные_3396.py',
  icon: '🐍',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3396,
};
FS['projects'].children.push('extraC1995');
FS['extraC1996'] = {
  name: 'Файл_3397.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3397,
};
FS['school'].children.push('extraC1996');
FS['extraC1997'] = {
  name: 'Элемент_3398.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3398,
};
FS['work'].children.push('extraC1997');
FS['extraC1998'] = {
  name: 'Заготовка_3399.exe',
  icon: '💿',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3399,
};
FS['archive'].children.push('extraC1998');
FS['extraC1999'] = {
  name: 'Шаблон_3400.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3400,
};
FS['backup'].children.push('extraC1999');
FS['extraC2000'] = {
  name: 'Документ_3401.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3401,
};
FS['documents'].children.push('extraC2000');
FS['extraC2001'] = {
  name: 'Отчёт_3402.jpg',
  icon: '🖼️',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3402,
};
FS['pictures'].children.push('extraC2001');
FS['extraC2002'] = {
  name: 'Заметка_3403.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3403,
};
FS['music'].children.push('extraC2002');
FS['extraC2003'] = {
  name: 'Проект_3404.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3404,
};
FS['downloads'].children.push('extraC2003');
FS['extraC2004'] = {
  name: 'Презентация_3405.mp4',
  icon: '🎬',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3405,
};
FS['videos'].children.push('extraC2004');
FS['extraC2005'] = {
  name: 'Таблица_3406.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3406,
};
FS['projects'].children.push('extraC2005');
FS['extraC2006'] = {
  name: 'Фото_3407.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3407,
};
FS['school'].children.push('extraC2006');
FS['extraC2007'] = {
  name: 'Рисунок_3408.xlsx',
  icon: '📗',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3408,
};
FS['work'].children.push('extraC2007');
FS['extraC2008'] = {
  name: 'Трек_3409.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3409,
};
FS['archive'].children.push('extraC2008');
FS['extraC2009'] = {
  name: 'Видео_3410.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3410,
};
FS['backup'].children.push('extraC2009');
FS['extraC2010'] = {
  name: 'Архив_3411.html',
  icon: '🌐',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3411,
};
FS['documents'].children.push('extraC2010');
FS['extraC2011'] = {
  name: 'Программа_3412.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3412,
};
FS['pictures'].children.push('extraC2011');
FS['extraC2012'] = {
  name: 'Инструкция_3413.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3413,
};
FS['music'].children.push('extraC2012');
FS['extraC2013'] = {
  name: 'Список_3414.md',
  icon: '📝',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3414,
};
FS['downloads'].children.push('extraC2013');
FS['extraC2014'] = {
  name: 'Черновик_3415.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3415,
};
FS['videos'].children.push('extraC2014');
FS['extraC2015'] = {
  name: 'Финал_3416.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3416,
};
FS['projects'].children.push('extraC2015');
FS['extraC2016'] = {
  name: 'Копия_3417.txt',
  icon: '📝',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3417,
};
FS['school'].children.push('extraC2016');
FS['extraC2017'] = {
  name: 'Резерв_3418.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3418,
};
FS['work'].children.push('extraC2017');
FS['extraC2018'] = {
  name: 'Материал_3419.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3419,
};
FS['archive'].children.push('extraC2018');
FS['extraC2019'] = {
  name: 'Запись_3420.mp3',
  icon: '🎵',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3420,
};
FS['backup'].children.push('extraC2019');
FS['extraC2020'] = {
  name: 'Данные_3421.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3421,
};
FS['documents'].children.push('extraC2020');
FS['extraC2021'] = {
  name: 'Файл_3422.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3422,
};
FS['pictures'].children.push('extraC2021');
FS['extraC2022'] = {
  name: 'Элемент_3423.docx',
  icon: '📘',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3423,
};
FS['music'].children.push('extraC2022');
FS['extraC2023'] = {
  name: 'Заготовка_3424.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3424,
};
FS['downloads'].children.push('extraC2023');
FS['extraC2024'] = {
  name: 'Шаблон_3425.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3425,
};
FS['videos'].children.push('extraC2024');
FS['extraC2025'] = {
  name: 'Документ_3426.css',
  icon: '🎨',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3426,
};
FS['projects'].children.push('extraC2025');
FS['extraC2026'] = {
  name: 'Отчёт_3427.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3427,
};
FS['school'].children.push('extraC2026');
FS['extraC2027'] = {
  name: 'Заметка_3428.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3428,
};
FS['work'].children.push('extraC2027');
FS['extraC2028'] = {
  name: 'Проект_3429.zip',
  icon: '🗜️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3429,
};
FS['archive'].children.push('extraC2028');
FS['extraC2029'] = {
  name: 'Презентация_3430.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3430,
};
FS['backup'].children.push('extraC2029');
FS['extraC2030'] = {
  name: 'Таблица_3431.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3431,
};
FS['documents'].children.push('extraC2030');
FS['extraC2031'] = {
  name: 'Фото_3432.pptx',
  icon: '📊',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3432,
};
FS['pictures'].children.push('extraC2031');
FS['extraC2032'] = {
  name: 'Рисунок_3433.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3433,
};
FS['music'].children.push('extraC2032');
FS['extraC2033'] = {
  name: 'Трек_3434.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3434,
};
FS['downloads'].children.push('extraC2033');
FS['extraC2034'] = {
  name: 'Видео_3435.png',
  icon: '🖼️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3435,
};
FS['videos'].children.push('extraC2034');
FS['extraC2035'] = {
  name: 'Архив_3436.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3436,
};
FS['projects'].children.push('extraC2035');
FS['extraC2036'] = {
  name: 'Программа_3437.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3437,
};
FS['school'].children.push('extraC2036');
FS['extraC2037'] = {
  name: 'Инструкция_3438.pdf',
  icon: '📕',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3438,
};
FS['work'].children.push('extraC2037');
FS['extraC2038'] = {
  name: 'Список_3439.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3439,
};
FS['archive'].children.push('extraC2038');
FS['extraC2039'] = {
  name: 'Черновик_3440.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3440,
};
FS['backup'].children.push('extraC2039');
FS['extraC2040'] = {
  name: 'Финал_3441.js',
  icon: '💻',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3441,
};
FS['documents'].children.push('extraC2040');
FS['extraC2041'] = {
  name: 'Копия_3442.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3442,
};
FS['pictures'].children.push('extraC2041');
FS['extraC2042'] = {
  name: 'Резерв_3443.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3443,
};
FS['music'].children.push('extraC2042');
FS['extraC2043'] = {
  name: 'Материал_3444.py',
  icon: '🐍',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3444,
};
FS['downloads'].children.push('extraC2043');
FS['extraC2044'] = {
  name: 'Запись_3445.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3445,
};
FS['videos'].children.push('extraC2044');
FS['extraC2045'] = {
  name: 'Данные_3446.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3446,
};
FS['projects'].children.push('extraC2045');
FS['extraC2046'] = {
  name: 'Файл_3447.exe',
  icon: '💿',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3447,
};
FS['school'].children.push('extraC2046');
FS['extraC2047'] = {
  name: 'Элемент_3448.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3448,
};
FS['work'].children.push('extraC2047');
FS['extraC2048'] = {
  name: 'Заготовка_3449.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3449,
};
FS['archive'].children.push('extraC2048');
FS['extraC2049'] = {
  name: 'Шаблон_3450.jpg',
  icon: '🖼️',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3450,
};
FS['backup'].children.push('extraC2049');
FS['extraC2050'] = {
  name: 'Документ_3451.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3451,
};
FS['documents'].children.push('extraC2050');
FS['extraC2051'] = {
  name: 'Отчёт_3452.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3452,
};
FS['pictures'].children.push('extraC2051');
FS['extraC2052'] = {
  name: 'Заметка_3453.mp4',
  icon: '🎬',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3453,
};
FS['music'].children.push('extraC2052');
FS['extraC2053'] = {
  name: 'Проект_3454.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3454,
};
FS['downloads'].children.push('extraC2053');
FS['extraC2054'] = {
  name: 'Презентация_3455.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3455,
};
FS['videos'].children.push('extraC2054');
FS['extraC2055'] = {
  name: 'Таблица_3456.xlsx',
  icon: '📗',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3456,
};
FS['projects'].children.push('extraC2055');
FS['extraC2056'] = {
  name: 'Фото_3457.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3457,
};
FS['school'].children.push('extraC2056');
FS['extraC2057'] = {
  name: 'Рисунок_3458.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3458,
};
FS['work'].children.push('extraC2057');
FS['extraC2058'] = {
  name: 'Трек_3459.html',
  icon: '🌐',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3459,
};
FS['archive'].children.push('extraC2058');
FS['extraC2059'] = {
  name: 'Видео_3460.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3460,
};
FS['backup'].children.push('extraC2059');
FS['extraC2060'] = {
  name: 'Архив_3461.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3461,
};
FS['documents'].children.push('extraC2060');
FS['extraC2061'] = {
  name: 'Программа_3462.md',
  icon: '📝',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3462,
};
FS['pictures'].children.push('extraC2061');
FS['extraC2062'] = {
  name: 'Инструкция_3463.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3463,
};
FS['music'].children.push('extraC2062');
FS['extraC2063'] = {
  name: 'Список_3464.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3464,
};
FS['downloads'].children.push('extraC2063');
FS['extraC2064'] = {
  name: 'Черновик_3465.txt',
  icon: '📝',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3465,
};
FS['videos'].children.push('extraC2064');
FS['extraC2065'] = {
  name: 'Финал_3466.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3466,
};
FS['projects'].children.push('extraC2065');
FS['extraC2066'] = {
  name: 'Копия_3467.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3467,
};
FS['school'].children.push('extraC2066');
FS['extraC2067'] = {
  name: 'Резерв_3468.mp3',
  icon: '🎵',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3468,
};
FS['work'].children.push('extraC2067');
FS['extraC2068'] = {
  name: 'Материал_3469.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3469,
};
FS['archive'].children.push('extraC2068');
FS['extraC2069'] = {
  name: 'Запись_3470.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3470,
};
FS['backup'].children.push('extraC2069');
FS['extraC2070'] = {
  name: 'Данные_3471.docx',
  icon: '📘',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3471,
};
FS['documents'].children.push('extraC2070');
FS['extraC2071'] = {
  name: 'Файл_3472.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3472,
};
FS['pictures'].children.push('extraC2071');
FS['extraC2072'] = {
  name: 'Элемент_3473.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3473,
};
FS['music'].children.push('extraC2072');
FS['extraC2073'] = {
  name: 'Заготовка_3474.css',
  icon: '🎨',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3474,
};
FS['downloads'].children.push('extraC2073');
FS['extraC2074'] = {
  name: 'Шаблон_3475.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3475,
};
FS['videos'].children.push('extraC2074');
FS['extraC2075'] = {
  name: 'Документ_3476.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3476,
};
FS['projects'].children.push('extraC2075');
FS['extraC2076'] = {
  name: 'Отчёт_3477.zip',
  icon: '🗜️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3477,
};
FS['school'].children.push('extraC2076');
FS['extraC2077'] = {
  name: 'Заметка_3478.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3478,
};
FS['work'].children.push('extraC2077');
FS['extraC2078'] = {
  name: 'Проект_3479.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3479,
};
FS['archive'].children.push('extraC2078');
FS['extraC2079'] = {
  name: 'Презентация_3480.pptx',
  icon: '📊',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3480,
};
FS['backup'].children.push('extraC2079');
FS['extraC2080'] = {
  name: 'Таблица_3481.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3481,
};
FS['documents'].children.push('extraC2080');
FS['extraC2081'] = {
  name: 'Фото_3482.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3482,
};
FS['pictures'].children.push('extraC2081');
FS['extraC2082'] = {
  name: 'Рисунок_3483.png',
  icon: '🖼️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3483,
};
FS['music'].children.push('extraC2082');
FS['extraC2083'] = {
  name: 'Трек_3484.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3484,
};
FS['downloads'].children.push('extraC2083');
FS['extraC2084'] = {
  name: 'Видео_3485.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3485,
};
FS['videos'].children.push('extraC2084');
FS['extraC2085'] = {
  name: 'Архив_3486.pdf',
  icon: '📕',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3486,
};
FS['projects'].children.push('extraC2085');
FS['extraC2086'] = {
  name: 'Программа_3487.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3487,
};
FS['school'].children.push('extraC2086');
FS['extraC2087'] = {
  name: 'Инструкция_3488.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3488,
};
FS['work'].children.push('extraC2087');
FS['extraC2088'] = {
  name: 'Список_3489.js',
  icon: '💻',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3489,
};
FS['archive'].children.push('extraC2088');
FS['extraC2089'] = {
  name: 'Черновик_3490.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3490,
};
FS['backup'].children.push('extraC2089');
FS['extraC2090'] = {
  name: 'Финал_3491.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3491,
};
FS['documents'].children.push('extraC2090');
FS['extraC2091'] = {
  name: 'Копия_3492.py',
  icon: '🐍',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3492,
};
FS['pictures'].children.push('extraC2091');
FS['extraC2092'] = {
  name: 'Резерв_3493.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3493,
};
FS['music'].children.push('extraC2092');
FS['extraC2093'] = {
  name: 'Материал_3494.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3494,
};
FS['downloads'].children.push('extraC2093');
FS['extraC2094'] = {
  name: 'Запись_3495.exe',
  icon: '💿',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3495,
};
FS['videos'].children.push('extraC2094');
FS['extraC2095'] = {
  name: 'Данные_3496.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3496,
};
FS['projects'].children.push('extraC2095');
FS['extraC2096'] = {
  name: 'Файл_3497.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3497,
};
FS['school'].children.push('extraC2096');
FS['extraC2097'] = {
  name: 'Элемент_3498.jpg',
  icon: '🖼️',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3498,
};
FS['work'].children.push('extraC2097');
FS['extraC2098'] = {
  name: 'Заготовка_3499.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3499,
};
FS['archive'].children.push('extraC2098');
FS['extraC2099'] = {
  name: 'Шаблон_3500.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3500,
};
FS['backup'].children.push('extraC2099');
FS['extraC2100'] = {
  name: 'Документ_3501.mp4',
  icon: '🎬',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3501,
};
FS['documents'].children.push('extraC2100');
FS['extraC2101'] = {
  name: 'Отчёт_3502.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3502,
};
FS['pictures'].children.push('extraC2101');
FS['extraC2102'] = {
  name: 'Заметка_3503.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3503,
};
FS['music'].children.push('extraC2102');
FS['extraC2103'] = {
  name: 'Проект_3504.xlsx',
  icon: '📗',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3504,
};
FS['downloads'].children.push('extraC2103');
FS['extraC2104'] = {
  name: 'Презентация_3505.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3505,
};
FS['videos'].children.push('extraC2104');
FS['extraC2105'] = {
  name: 'Таблица_3506.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3506,
};
FS['projects'].children.push('extraC2105');
FS['extraC2106'] = {
  name: 'Фото_3507.html',
  icon: '🌐',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3507,
};
FS['school'].children.push('extraC2106');
FS['extraC2107'] = {
  name: 'Рисунок_3508.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3508,
};
FS['work'].children.push('extraC2107');
FS['extraC2108'] = {
  name: 'Трек_3509.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3509,
};
FS['archive'].children.push('extraC2108');
FS['extraC2109'] = {
  name: 'Видео_3510.md',
  icon: '📝',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3510,
};
FS['backup'].children.push('extraC2109');
FS['extraC2110'] = {
  name: 'Архив_3511.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3511,
};
FS['documents'].children.push('extraC2110');
FS['extraC2111'] = {
  name: 'Программа_3512.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3512,
};
FS['pictures'].children.push('extraC2111');
FS['extraC2112'] = {
  name: 'Инструкция_3513.txt',
  icon: '📝',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3513,
};
FS['music'].children.push('extraC2112');
FS['extraC2113'] = {
  name: 'Список_3514.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3514,
};
FS['downloads'].children.push('extraC2113');
FS['extraC2114'] = {
  name: 'Черновик_3515.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3515,
};
FS['videos'].children.push('extraC2114');
FS['extraC2115'] = {
  name: 'Финал_3516.mp3',
  icon: '🎵',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3516,
};
FS['projects'].children.push('extraC2115');
FS['extraC2116'] = {
  name: 'Копия_3517.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3517,
};
FS['school'].children.push('extraC2116');
FS['extraC2117'] = {
  name: 'Резерв_3518.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3518,
};
FS['work'].children.push('extraC2117');
FS['extraC2118'] = {
  name: 'Материал_3519.docx',
  icon: '📘',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3519,
};
FS['archive'].children.push('extraC2118');
FS['extraC2119'] = {
  name: 'Запись_3520.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3520,
};
FS['backup'].children.push('extraC2119');
FS['extraC2120'] = {
  name: 'Данные_3521.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3521,
};
FS['documents'].children.push('extraC2120');
FS['extraC2121'] = {
  name: 'Файл_3522.css',
  icon: '🎨',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3522,
};
FS['pictures'].children.push('extraC2121');
FS['extraC2122'] = {
  name: 'Элемент_3523.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3523,
};
FS['music'].children.push('extraC2122');
FS['extraC2123'] = {
  name: 'Заготовка_3524.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3524,
};
FS['downloads'].children.push('extraC2123');
FS['extraC2124'] = {
  name: 'Шаблон_3525.zip',
  icon: '🗜️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3525,
};
FS['videos'].children.push('extraC2124');
FS['extraC2125'] = {
  name: 'Документ_3526.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3526,
};
FS['projects'].children.push('extraC2125');
FS['extraC2126'] = {
  name: 'Отчёт_3527.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3527,
};
FS['school'].children.push('extraC2126');
FS['extraC2127'] = {
  name: 'Заметка_3528.pptx',
  icon: '📊',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3528,
};
FS['work'].children.push('extraC2127');
FS['extraC2128'] = {
  name: 'Проект_3529.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3529,
};
FS['archive'].children.push('extraC2128');
FS['extraC2129'] = {
  name: 'Презентация_3530.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3530,
};
FS['backup'].children.push('extraC2129');
FS['extraC2130'] = {
  name: 'Таблица_3531.png',
  icon: '🖼️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3531,
};
FS['documents'].children.push('extraC2130');
FS['extraC2131'] = {
  name: 'Фото_3532.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3532,
};
FS['pictures'].children.push('extraC2131');
FS['extraC2132'] = {
  name: 'Рисунок_3533.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3533,
};
FS['music'].children.push('extraC2132');
FS['extraC2133'] = {
  name: 'Трек_3534.pdf',
  icon: '📕',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3534,
};
FS['downloads'].children.push('extraC2133');
FS['extraC2134'] = {
  name: 'Видео_3535.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3535,
};
FS['videos'].children.push('extraC2134');
FS['extraC2135'] = {
  name: 'Архив_3536.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3536,
};
FS['projects'].children.push('extraC2135');
FS['extraC2136'] = {
  name: 'Программа_3537.js',
  icon: '💻',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3537,
};
FS['school'].children.push('extraC2136');
FS['extraC2137'] = {
  name: 'Инструкция_3538.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3538,
};
FS['work'].children.push('extraC2137');
FS['extraC2138'] = {
  name: 'Список_3539.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3539,
};
FS['archive'].children.push('extraC2138');
FS['extraC2139'] = {
  name: 'Черновик_3540.py',
  icon: '🐍',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3540,
};
FS['backup'].children.push('extraC2139');
FS['extraC2140'] = {
  name: 'Финал_3541.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3541,
};
FS['documents'].children.push('extraC2140');
FS['extraC2141'] = {
  name: 'Копия_3542.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3542,
};
FS['pictures'].children.push('extraC2141');
FS['extraC2142'] = {
  name: 'Резерв_3543.exe',
  icon: '💿',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3543,
};
FS['music'].children.push('extraC2142');
FS['extraC2143'] = {
  name: 'Материал_3544.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3544,
};
FS['downloads'].children.push('extraC2143');
FS['extraC2144'] = {
  name: 'Запись_3545.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3545,
};
FS['videos'].children.push('extraC2144');
FS['extraC2145'] = {
  name: 'Данные_3546.jpg',
  icon: '🖼️',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3546,
};
FS['projects'].children.push('extraC2145');
FS['extraC2146'] = {
  name: 'Файл_3547.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3547,
};
FS['school'].children.push('extraC2146');
FS['extraC2147'] = {
  name: 'Элемент_3548.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3548,
};
FS['work'].children.push('extraC2147');
FS['extraC2148'] = {
  name: 'Заготовка_3549.mp4',
  icon: '🎬',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3549,
};
FS['archive'].children.push('extraC2148');
FS['extraC2149'] = {
  name: 'Шаблон_3550.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3550,
};
FS['backup'].children.push('extraC2149');
FS['extraC2150'] = {
  name: 'Документ_3551.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3551,
};
FS['documents'].children.push('extraC2150');
FS['extraC2151'] = {
  name: 'Отчёт_3552.xlsx',
  icon: '📗',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3552,
};
FS['pictures'].children.push('extraC2151');
FS['extraC2152'] = {
  name: 'Заметка_3553.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3553,
};
FS['music'].children.push('extraC2152');
FS['extraC2153'] = {
  name: 'Проект_3554.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3554,
};
FS['downloads'].children.push('extraC2153');
FS['extraC2154'] = {
  name: 'Презентация_3555.html',
  icon: '🌐',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3555,
};
FS['videos'].children.push('extraC2154');
FS['extraC2155'] = {
  name: 'Таблица_3556.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3556,
};
FS['projects'].children.push('extraC2155');
FS['extraC2156'] = {
  name: 'Фото_3557.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3557,
};
FS['school'].children.push('extraC2156');
FS['extraC2157'] = {
  name: 'Рисунок_3558.md',
  icon: '📝',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3558,
};
FS['work'].children.push('extraC2157');
FS['extraC2158'] = {
  name: 'Трек_3559.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3559,
};
FS['archive'].children.push('extraC2158');
FS['extraC2159'] = {
  name: 'Видео_3560.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3560,
};
FS['backup'].children.push('extraC2159');
FS['extraC2160'] = {
  name: 'Архив_3561.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3561,
};
FS['documents'].children.push('extraC2160');
FS['extraC2161'] = {
  name: 'Программа_3562.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3562,
};
FS['pictures'].children.push('extraC2161');
FS['extraC2162'] = {
  name: 'Инструкция_3563.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3563,
};
FS['music'].children.push('extraC2162');
FS['extraC2163'] = {
  name: 'Список_3564.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3564,
};
FS['downloads'].children.push('extraC2163');
FS['extraC2164'] = {
  name: 'Черновик_3565.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3565,
};
FS['videos'].children.push('extraC2164');
FS['extraC2165'] = {
  name: 'Финал_3566.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3566,
};
FS['projects'].children.push('extraC2165');
FS['extraC2166'] = {
  name: 'Копия_3567.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3567,
};
FS['school'].children.push('extraC2166');
FS['extraC2167'] = {
  name: 'Резерв_3568.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3568,
};
FS['work'].children.push('extraC2167');
FS['extraC2168'] = {
  name: 'Материал_3569.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3569,
};
FS['archive'].children.push('extraC2168');
FS['extraC2169'] = {
  name: 'Запись_3570.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3570,
};
FS['backup'].children.push('extraC2169');
FS['extraC2170'] = {
  name: 'Данные_3571.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3571,
};
FS['documents'].children.push('extraC2170');
FS['extraC2171'] = {
  name: 'Файл_3572.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3572,
};
FS['pictures'].children.push('extraC2171');
FS['extraC2172'] = {
  name: 'Элемент_3573.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3573,
};
FS['music'].children.push('extraC2172');
FS['extraC2173'] = {
  name: 'Заготовка_3574.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3574,
};
FS['downloads'].children.push('extraC2173');
FS['extraC2174'] = {
  name: 'Шаблон_3575.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3575,
};
FS['videos'].children.push('extraC2174');
FS['extraC2175'] = {
  name: 'Документ_3576.pptx',
  icon: '📊',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3576,
};
FS['projects'].children.push('extraC2175');
FS['extraC2176'] = {
  name: 'Отчёт_3577.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3577,
};
FS['school'].children.push('extraC2176');
FS['extraC2177'] = {
  name: 'Заметка_3578.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3578,
};
FS['work'].children.push('extraC2177');
FS['extraC2178'] = {
  name: 'Проект_3579.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3579,
};
FS['archive'].children.push('extraC2178');
FS['extraC2179'] = {
  name: 'Презентация_3580.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3580,
};
FS['backup'].children.push('extraC2179');
FS['extraC2180'] = {
  name: 'Таблица_3581.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3581,
};
FS['documents'].children.push('extraC2180');
FS['extraC2181'] = {
  name: 'Фото_3582.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3582,
};
FS['pictures'].children.push('extraC2181');
FS['extraC2182'] = {
  name: 'Рисунок_3583.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3583,
};
FS['music'].children.push('extraC2182');
FS['extraC2183'] = {
  name: 'Трек_3584.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3584,
};
FS['downloads'].children.push('extraC2183');
FS['extraC2184'] = {
  name: 'Видео_3585.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3585,
};
FS['videos'].children.push('extraC2184');
FS['extraC2185'] = {
  name: 'Архив_3586.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3586,
};
FS['projects'].children.push('extraC2185');
FS['extraC2186'] = {
  name: 'Программа_3587.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3587,
};
FS['school'].children.push('extraC2186');
FS['extraC2187'] = {
  name: 'Инструкция_3588.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3588,
};
FS['work'].children.push('extraC2187');
FS['extraC2188'] = {
  name: 'Список_3589.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3589,
};
FS['archive'].children.push('extraC2188');
FS['extraC2189'] = {
  name: 'Черновик_3590.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3590,
};
FS['backup'].children.push('extraC2189');
FS['extraC2190'] = {
  name: 'Финал_3591.exe',
  icon: '💿',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3591,
};
FS['documents'].children.push('extraC2190');
FS['extraC2191'] = {
  name: 'Копия_3592.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3592,
};
FS['pictures'].children.push('extraC2191');
FS['extraC2192'] = {
  name: 'Резерв_3593.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3593,
};
FS['music'].children.push('extraC2192');
FS['extraC2193'] = {
  name: 'Материал_3594.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3594,
};
FS['downloads'].children.push('extraC2193');
FS['extraC2194'] = {
  name: 'Запись_3595.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3595,
};
FS['videos'].children.push('extraC2194');
FS['extraC2195'] = {
  name: 'Данные_3596.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3596,
};
FS['projects'].children.push('extraC2195');
FS['extraC2196'] = {
  name: 'Файл_3597.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3597,
};
FS['school'].children.push('extraC2196');
FS['extraC2197'] = {
  name: 'Элемент_3598.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3598,
};
FS['work'].children.push('extraC2197');
FS['extraC2198'] = {
  name: 'Заготовка_3599.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3599,
};
FS['archive'].children.push('extraC2198');
FS['extraC2199'] = {
  name: 'Шаблон_3600.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3600,
};
FS['backup'].children.push('extraC2199');
FS['extraC2200'] = {
  name: 'Документ_3601.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3601,
};
FS['documents'].children.push('extraC2200');
FS['extraC2201'] = {
  name: 'Отчёт_3602.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3602,
};
FS['pictures'].children.push('extraC2201');
FS['extraC2202'] = {
  name: 'Заметка_3603.html',
  icon: '🌐',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3603,
};
FS['music'].children.push('extraC2202');
FS['extraC2203'] = {
  name: 'Проект_3604.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3604,
};
FS['downloads'].children.push('extraC2203');
FS['extraC2204'] = {
  name: 'Презентация_3605.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3605,
};
FS['videos'].children.push('extraC2204');
FS['extraC2205'] = {
  name: 'Таблица_3606.md',
  icon: '📝',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3606,
};
FS['projects'].children.push('extraC2205');
FS['extraC2206'] = {
  name: 'Фото_3607.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3607,
};
FS['school'].children.push('extraC2206');
FS['extraC2207'] = {
  name: 'Рисунок_3608.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3608,
};
FS['work'].children.push('extraC2207');
FS['extraC2208'] = {
  name: 'Трек_3609.txt',
  icon: '📝',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3609,
};
FS['archive'].children.push('extraC2208');
FS['extraC2209'] = {
  name: 'Видео_3610.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3610,
};
FS['backup'].children.push('extraC2209');
FS['extraC2210'] = {
  name: 'Архив_3611.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3611,
};
FS['documents'].children.push('extraC2210');
FS['extraC2211'] = {
  name: 'Программа_3612.mp3',
  icon: '🎵',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3612,
};
FS['pictures'].children.push('extraC2211');
FS['extraC2212'] = {
  name: 'Инструкция_3613.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3613,
};
FS['music'].children.push('extraC2212');
FS['extraC2213'] = {
  name: 'Список_3614.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3614,
};
FS['downloads'].children.push('extraC2213');
FS['extraC2214'] = {
  name: 'Черновик_3615.docx',
  icon: '📘',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3615,
};
FS['videos'].children.push('extraC2214');
FS['extraC2215'] = {
  name: 'Финал_3616.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3616,
};
FS['projects'].children.push('extraC2215');
FS['extraC2216'] = {
  name: 'Копия_3617.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3617,
};
FS['school'].children.push('extraC2216');
FS['extraC2217'] = {
  name: 'Резерв_3618.css',
  icon: '🎨',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3618,
};
FS['work'].children.push('extraC2217');
FS['extraC2218'] = {
  name: 'Материал_3619.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3619,
};
FS['archive'].children.push('extraC2218');
FS['extraC2219'] = {
  name: 'Запись_3620.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3620,
};
FS['backup'].children.push('extraC2219');
FS['extraC2220'] = {
  name: 'Данные_3621.zip',
  icon: '🗜️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3621,
};
FS['documents'].children.push('extraC2220');
FS['extraC2221'] = {
  name: 'Файл_3622.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3622,
};
FS['pictures'].children.push('extraC2221');
FS['extraC2222'] = {
  name: 'Элемент_3623.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3623,
};
FS['music'].children.push('extraC2222');
FS['extraC2223'] = {
  name: 'Заготовка_3624.pptx',
  icon: '📊',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3624,
};
FS['downloads'].children.push('extraC2223');
FS['extraC2224'] = {
  name: 'Шаблон_3625.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3625,
};
FS['videos'].children.push('extraC2224');
FS['extraC2225'] = {
  name: 'Документ_3626.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3626,
};
FS['projects'].children.push('extraC2225');
FS['extraC2226'] = {
  name: 'Отчёт_3627.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3627,
};
FS['school'].children.push('extraC2226');
FS['extraC2227'] = {
  name: 'Заметка_3628.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3628,
};
FS['work'].children.push('extraC2227');
FS['extraC2228'] = {
  name: 'Проект_3629.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3629,
};
FS['archive'].children.push('extraC2228');
FS['extraC2229'] = {
  name: 'Презентация_3630.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3630,
};
FS['backup'].children.push('extraC2229');
FS['extraC2230'] = {
  name: 'Таблица_3631.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3631,
};
FS['documents'].children.push('extraC2230');
FS['extraC2231'] = {
  name: 'Фото_3632.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3632,
};
FS['pictures'].children.push('extraC2231');
FS['extraC2232'] = {
  name: 'Рисунок_3633.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3633,
};
FS['music'].children.push('extraC2232');
FS['extraC2233'] = {
  name: 'Трек_3634.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3634,
};
FS['downloads'].children.push('extraC2233');
FS['extraC2234'] = {
  name: 'Видео_3635.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3635,
};
FS['videos'].children.push('extraC2234');
FS['extraC2235'] = {
  name: 'Архив_3636.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3636,
};
FS['projects'].children.push('extraC2235');
FS['extraC2236'] = {
  name: 'Программа_3637.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3637,
};
FS['school'].children.push('extraC2236');
FS['extraC2237'] = {
  name: 'Инструкция_3638.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3638,
};
FS['work'].children.push('extraC2237');
FS['extraC2238'] = {
  name: 'Список_3639.exe',
  icon: '💿',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3639,
};
FS['archive'].children.push('extraC2238');
FS['extraC2239'] = {
  name: 'Черновик_3640.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3640,
};
FS['backup'].children.push('extraC2239');
FS['extraC2240'] = {
  name: 'Финал_3641.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3641,
};
FS['documents'].children.push('extraC2240');
FS['extraC2241'] = {
  name: 'Копия_3642.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3642,
};
FS['pictures'].children.push('extraC2241');
FS['extraC2242'] = {
  name: 'Резерв_3643.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3643,
};
FS['music'].children.push('extraC2242');
FS['extraC2243'] = {
  name: 'Материал_3644.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3644,
};
FS['downloads'].children.push('extraC2243');
FS['extraC2244'] = {
  name: 'Запись_3645.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3645,
};
FS['videos'].children.push('extraC2244');
FS['extraC2245'] = {
  name: 'Данные_3646.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3646,
};
FS['projects'].children.push('extraC2245');
FS['extraC2246'] = {
  name: 'Файл_3647.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3647,
};
FS['school'].children.push('extraC2246');
FS['extraC2247'] = {
  name: 'Элемент_3648.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3648,
};
FS['work'].children.push('extraC2247');
FS['extraC2248'] = {
  name: 'Заготовка_3649.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3649,
};
FS['archive'].children.push('extraC2248');
FS['extraC2249'] = {
  name: 'Шаблон_3650.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3650,
};
FS['backup'].children.push('extraC2249');
FS['extraC2250'] = {
  name: 'Документ_3651.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3651,
};
FS['documents'].children.push('extraC2250');
FS['extraC2251'] = {
  name: 'Отчёт_3652.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3652,
};
FS['pictures'].children.push('extraC2251');
FS['extraC2252'] = {
  name: 'Заметка_3653.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3653,
};
FS['music'].children.push('extraC2252');
FS['extraC2253'] = {
  name: 'Проект_3654.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3654,
};
FS['downloads'].children.push('extraC2253');
FS['extraC2254'] = {
  name: 'Презентация_3655.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3655,
};
FS['videos'].children.push('extraC2254');
FS['extraC2255'] = {
  name: 'Таблица_3656.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3656,
};
FS['projects'].children.push('extraC2255');
FS['extraC2256'] = {
  name: 'Фото_3657.txt',
  icon: '📝',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3657,
};
FS['school'].children.push('extraC2256');
FS['extraC2257'] = {
  name: 'Рисунок_3658.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3658,
};
FS['work'].children.push('extraC2257');
FS['extraC2258'] = {
  name: 'Трек_3659.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3659,
};
FS['archive'].children.push('extraC2258');
FS['extraC2259'] = {
  name: 'Видео_3660.mp3',
  icon: '🎵',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3660,
};
FS['backup'].children.push('extraC2259');
FS['extraC2260'] = {
  name: 'Архив_3661.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3661,
};
FS['documents'].children.push('extraC2260');
FS['extraC2261'] = {
  name: 'Программа_3662.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3662,
};
FS['pictures'].children.push('extraC2261');
FS['extraC2262'] = {
  name: 'Инструкция_3663.docx',
  icon: '📘',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3663,
};
FS['music'].children.push('extraC2262');
FS['extraC2263'] = {
  name: 'Список_3664.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3664,
};
FS['downloads'].children.push('extraC2263');
FS['extraC2264'] = {
  name: 'Черновик_3665.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3665,
};
FS['videos'].children.push('extraC2264');
FS['extraC2265'] = {
  name: 'Финал_3666.css',
  icon: '🎨',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3666,
};
FS['projects'].children.push('extraC2265');
FS['extraC2266'] = {
  name: 'Копия_3667.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3667,
};
FS['school'].children.push('extraC2266');
FS['extraC2267'] = {
  name: 'Резерв_3668.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3668,
};
FS['work'].children.push('extraC2267');
FS['extraC2268'] = {
  name: 'Материал_3669.zip',
  icon: '🗜️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3669,
};
FS['archive'].children.push('extraC2268');
FS['extraC2269'] = {
  name: 'Запись_3670.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3670,
};
FS['backup'].children.push('extraC2269');
FS['extraC2270'] = {
  name: 'Данные_3671.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3671,
};
FS['documents'].children.push('extraC2270');
FS['extraC2271'] = {
  name: 'Файл_3672.pptx',
  icon: '📊',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3672,
};
FS['pictures'].children.push('extraC2271');
FS['extraC2272'] = {
  name: 'Элемент_3673.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3673,
};
FS['music'].children.push('extraC2272');
FS['extraC2273'] = {
  name: 'Заготовка_3674.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3674,
};
FS['downloads'].children.push('extraC2273');
FS['extraC2274'] = {
  name: 'Шаблон_3675.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3675,
};
FS['videos'].children.push('extraC2274');
FS['extraC2275'] = {
  name: 'Документ_3676.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3676,
};
FS['projects'].children.push('extraC2275');
FS['extraC2276'] = {
  name: 'Отчёт_3677.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3677,
};
FS['school'].children.push('extraC2276');
FS['extraC2277'] = {
  name: 'Заметка_3678.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3678,
};
FS['work'].children.push('extraC2277');
FS['extraC2278'] = {
  name: 'Проект_3679.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3679,
};
FS['archive'].children.push('extraC2278');
FS['extraC2279'] = {
  name: 'Презентация_3680.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3680,
};
FS['backup'].children.push('extraC2279');
FS['extraC2280'] = {
  name: 'Таблица_3681.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3681,
};
FS['documents'].children.push('extraC2280');
FS['extraC2281'] = {
  name: 'Фото_3682.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3682,
};
FS['pictures'].children.push('extraC2281');
FS['extraC2282'] = {
  name: 'Рисунок_3683.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3683,
};
FS['music'].children.push('extraC2282');
FS['extraC2283'] = {
  name: 'Трек_3684.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3684,
};
FS['downloads'].children.push('extraC2283');
FS['extraC2284'] = {
  name: 'Видео_3685.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3685,
};
FS['videos'].children.push('extraC2284');
FS['extraC2285'] = {
  name: 'Архив_3686.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3686,
};
FS['projects'].children.push('extraC2285');
FS['extraC2286'] = {
  name: 'Программа_3687.exe',
  icon: '💿',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3687,
};
FS['school'].children.push('extraC2286');
FS['extraC2287'] = {
  name: 'Инструкция_3688.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3688,
};
FS['work'].children.push('extraC2287');
FS['extraC2288'] = {
  name: 'Список_3689.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3689,
};
FS['archive'].children.push('extraC2288');
FS['extraC2289'] = {
  name: 'Черновик_3690.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3690,
};
FS['backup'].children.push('extraC2289');
FS['extraC2290'] = {
  name: 'Финал_3691.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3691,
};
FS['documents'].children.push('extraC2290');
FS['extraC2291'] = {
  name: 'Копия_3692.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3692,
};
FS['pictures'].children.push('extraC2291');
FS['extraC2292'] = {
  name: 'Резерв_3693.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3693,
};
FS['music'].children.push('extraC2292');
FS['extraC2293'] = {
  name: 'Материал_3694.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3694,
};
FS['downloads'].children.push('extraC2293');
FS['extraC2294'] = {
  name: 'Запись_3695.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3695,
};
FS['videos'].children.push('extraC2294');
FS['extraC2295'] = {
  name: 'Данные_3696.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3696,
};
FS['projects'].children.push('extraC2295');
FS['extraC2296'] = {
  name: 'Файл_3697.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3697,
};
FS['school'].children.push('extraC2296');
FS['extraC2297'] = {
  name: 'Элемент_3698.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3698,
};
FS['work'].children.push('extraC2297');
FS['extraC2298'] = {
  name: 'Заготовка_3699.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3699,
};
FS['archive'].children.push('extraC2298');
FS['extraC2299'] = {
  name: 'Шаблон_3700.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3700,
};
FS['backup'].children.push('extraC2299');
FS['extraC2300'] = {
  name: 'Документ_3701.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3701,
};
FS['documents'].children.push('extraC2300');
FS['extraC2301'] = {
  name: 'Отчёт_3702.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3702,
};
FS['pictures'].children.push('extraC2301');
FS['extraC2302'] = {
  name: 'Заметка_3703.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3703,
};
FS['music'].children.push('extraC2302');
FS['extraC2303'] = {
  name: 'Проект_3704.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3704,
};
FS['downloads'].children.push('extraC2303');
FS['extraC2304'] = {
  name: 'Презентация_3705.txt',
  icon: '📝',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3705,
};
FS['videos'].children.push('extraC2304');
FS['extraC2305'] = {
  name: 'Таблица_3706.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3706,
};
FS['projects'].children.push('extraC2305');
FS['extraC2306'] = {
  name: 'Фото_3707.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3707,
};
FS['school'].children.push('extraC2306');
FS['extraC2307'] = {
  name: 'Рисунок_3708.mp3',
  icon: '🎵',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3708,
};
FS['work'].children.push('extraC2307');
FS['extraC2308'] = {
  name: 'Трек_3709.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3709,
};
FS['archive'].children.push('extraC2308');
FS['extraC2309'] = {
  name: 'Видео_3710.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3710,
};
FS['backup'].children.push('extraC2309');
FS['extraC2310'] = {
  name: 'Архив_3711.docx',
  icon: '📘',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3711,
};
FS['documents'].children.push('extraC2310');
FS['extraC2311'] = {
  name: 'Программа_3712.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3712,
};
FS['pictures'].children.push('extraC2311');
FS['extraC2312'] = {
  name: 'Инструкция_3713.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3713,
};
FS['music'].children.push('extraC2312');
FS['extraC2313'] = {
  name: 'Список_3714.css',
  icon: '🎨',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3714,
};
FS['downloads'].children.push('extraC2313');
FS['extraC2314'] = {
  name: 'Черновик_3715.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3715,
};
FS['videos'].children.push('extraC2314');
FS['extraC2315'] = {
  name: 'Финал_3716.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3716,
};
FS['projects'].children.push('extraC2315');
FS['extraC2316'] = {
  name: 'Копия_3717.zip',
  icon: '🗜️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3717,
};
FS['school'].children.push('extraC2316');
FS['extraC2317'] = {
  name: 'Резерв_3718.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3718,
};
FS['work'].children.push('extraC2317');
FS['extraC2318'] = {
  name: 'Материал_3719.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3719,
};
FS['archive'].children.push('extraC2318');
FS['extraC2319'] = {
  name: 'Запись_3720.pptx',
  icon: '📊',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3720,
};
FS['backup'].children.push('extraC2319');
FS['extraC2320'] = {
  name: 'Данные_3721.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3721,
};
FS['documents'].children.push('extraC2320');
FS['extraC2321'] = {
  name: 'Файл_3722.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3722,
};
FS['pictures'].children.push('extraC2321');
FS['extraC2322'] = {
  name: 'Элемент_3723.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3723,
};
FS['music'].children.push('extraC2322');
FS['extraC2323'] = {
  name: 'Заготовка_3724.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3724,
};
FS['downloads'].children.push('extraC2323');
FS['extraC2324'] = {
  name: 'Шаблон_3725.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3725,
};
FS['videos'].children.push('extraC2324');
FS['extraC2325'] = {
  name: 'Документ_3726.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3726,
};
FS['projects'].children.push('extraC2325');
FS['extraC2326'] = {
  name: 'Отчёт_3727.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3727,
};
FS['school'].children.push('extraC2326');
FS['extraC2327'] = {
  name: 'Заметка_3728.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3728,
};
FS['work'].children.push('extraC2327');
FS['extraC2328'] = {
  name: 'Проект_3729.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3729,
};
FS['archive'].children.push('extraC2328');
FS['extraC2329'] = {
  name: 'Презентация_3730.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3730,
};
FS['backup'].children.push('extraC2329');
FS['extraC2330'] = {
  name: 'Таблица_3731.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3731,
};
FS['documents'].children.push('extraC2330');
FS['extraC2331'] = {
  name: 'Фото_3732.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3732,
};
FS['pictures'].children.push('extraC2331');
FS['extraC2332'] = {
  name: 'Рисунок_3733.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3733,
};
FS['music'].children.push('extraC2332');
FS['extraC2333'] = {
  name: 'Трек_3734.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3734,
};
FS['downloads'].children.push('extraC2333');
FS['extraC2334'] = {
  name: 'Видео_3735.exe',
  icon: '💿',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3735,
};
FS['videos'].children.push('extraC2334');
FS['extraC2335'] = {
  name: 'Архив_3736.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3736,
};
FS['projects'].children.push('extraC2335');
FS['extraC2336'] = {
  name: 'Программа_3737.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3737,
};
FS['school'].children.push('extraC2336');
FS['extraC2337'] = {
  name: 'Инструкция_3738.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3738,
};
FS['work'].children.push('extraC2337');
FS['extraC2338'] = {
  name: 'Список_3739.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3739,
};
FS['archive'].children.push('extraC2338');
FS['extraC2339'] = {
  name: 'Черновик_3740.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3740,
};
FS['backup'].children.push('extraC2339');
FS['extraC2340'] = {
  name: 'Финал_3741.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3741,
};
FS['documents'].children.push('extraC2340');
FS['extraC2341'] = {
  name: 'Копия_3742.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3742,
};
FS['pictures'].children.push('extraC2341');
FS['extraC2342'] = {
  name: 'Резерв_3743.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3743,
};
FS['music'].children.push('extraC2342');
FS['extraC2343'] = {
  name: 'Материал_3744.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3744,
};
FS['downloads'].children.push('extraC2343');
FS['extraC2344'] = {
  name: 'Запись_3745.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3745,
};
FS['videos'].children.push('extraC2344');
FS['extraC2345'] = {
  name: 'Данные_3746.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3746,
};
FS['projects'].children.push('extraC2345');
FS['extraC2346'] = {
  name: 'Файл_3747.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3747,
};
FS['school'].children.push('extraC2346');
FS['extraC2347'] = {
  name: 'Элемент_3748.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3748,
};
FS['work'].children.push('extraC2347');
FS['extraC2348'] = {
  name: 'Заготовка_3749.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3749,
};
FS['archive'].children.push('extraC2348');
FS['extraC2349'] = {
  name: 'Шаблон_3750.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3750,
};
FS['backup'].children.push('extraC2349');
FS['extraC2350'] = {
  name: 'Документ_3751.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3751,
};
FS['documents'].children.push('extraC2350');
FS['extraC2351'] = {
  name: 'Отчёт_3752.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3752,
};
FS['pictures'].children.push('extraC2351');
FS['extraC2352'] = {
  name: 'Заметка_3753.txt',
  icon: '📝',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3753,
};
FS['music'].children.push('extraC2352');
FS['extraC2353'] = {
  name: 'Проект_3754.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3754,
};
FS['downloads'].children.push('extraC2353');
FS['extraC2354'] = {
  name: 'Презентация_3755.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3755,
};
FS['videos'].children.push('extraC2354');
FS['extraC2355'] = {
  name: 'Таблица_3756.mp3',
  icon: '🎵',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3756,
};
FS['projects'].children.push('extraC2355');
FS['extraC2356'] = {
  name: 'Фото_3757.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3757,
};
FS['school'].children.push('extraC2356');
FS['extraC2357'] = {
  name: 'Рисунок_3758.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3758,
};
FS['work'].children.push('extraC2357');
FS['extraC2358'] = {
  name: 'Трек_3759.docx',
  icon: '📘',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3759,
};
FS['archive'].children.push('extraC2358');
FS['extraC2359'] = {
  name: 'Видео_3760.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3760,
};
FS['backup'].children.push('extraC2359');
FS['extraC2360'] = {
  name: 'Архив_3761.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3761,
};
FS['documents'].children.push('extraC2360');
FS['extraC2361'] = {
  name: 'Программа_3762.css',
  icon: '🎨',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3762,
};
FS['pictures'].children.push('extraC2361');
FS['extraC2362'] = {
  name: 'Инструкция_3763.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3763,
};
FS['music'].children.push('extraC2362');
FS['extraC2363'] = {
  name: 'Список_3764.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3764,
};
FS['downloads'].children.push('extraC2363');
FS['extraC2364'] = {
  name: 'Черновик_3765.zip',
  icon: '🗜️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3765,
};
FS['videos'].children.push('extraC2364');
FS['extraC2365'] = {
  name: 'Финал_3766.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3766,
};
FS['projects'].children.push('extraC2365');
FS['extraC2366'] = {
  name: 'Копия_3767.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3767,
};
FS['school'].children.push('extraC2366');
FS['extraC2367'] = {
  name: 'Резерв_3768.pptx',
  icon: '📊',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3768,
};
FS['work'].children.push('extraC2367');
FS['extraC2368'] = {
  name: 'Материал_3769.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3769,
};
FS['archive'].children.push('extraC2368');
FS['extraC2369'] = {
  name: 'Запись_3770.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3770,
};
FS['backup'].children.push('extraC2369');
FS['extraC2370'] = {
  name: 'Данные_3771.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3771,
};
FS['documents'].children.push('extraC2370');
FS['extraC2371'] = {
  name: 'Файл_3772.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3772,
};
FS['pictures'].children.push('extraC2371');
FS['extraC2372'] = {
  name: 'Элемент_3773.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3773,
};
FS['music'].children.push('extraC2372');
FS['extraC2373'] = {
  name: 'Заготовка_3774.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3774,
};
FS['downloads'].children.push('extraC2373');
FS['extraC2374'] = {
  name: 'Шаблон_3775.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3775,
};
FS['videos'].children.push('extraC2374');
FS['extraC2375'] = {
  name: 'Документ_3776.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3776,
};
FS['projects'].children.push('extraC2375');
FS['extraC2376'] = {
  name: 'Отчёт_3777.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3777,
};
FS['school'].children.push('extraC2376');
FS['extraC2377'] = {
  name: 'Заметка_3778.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3778,
};
FS['work'].children.push('extraC2377');
FS['extraC2378'] = {
  name: 'Проект_3779.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3779,
};
FS['archive'].children.push('extraC2378');
FS['extraC2379'] = {
  name: 'Презентация_3780.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3780,
};
FS['backup'].children.push('extraC2379');
FS['extraC2380'] = {
  name: 'Таблица_3781.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3781,
};
FS['documents'].children.push('extraC2380');
FS['extraC2381'] = {
  name: 'Фото_3782.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3782,
};
FS['pictures'].children.push('extraC2381');
FS['extraC2382'] = {
  name: 'Рисунок_3783.exe',
  icon: '💿',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3783,
};
FS['music'].children.push('extraC2382');
FS['extraC2383'] = {
  name: 'Трек_3784.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3784,
};
FS['downloads'].children.push('extraC2383');
FS['extraC2384'] = {
  name: 'Видео_3785.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3785,
};
FS['videos'].children.push('extraC2384');
FS['extraC2385'] = {
  name: 'Архив_3786.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3786,
};
FS['projects'].children.push('extraC2385');
FS['extraC2386'] = {
  name: 'Программа_3787.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3787,
};
FS['school'].children.push('extraC2386');
FS['extraC2387'] = {
  name: 'Инструкция_3788.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3788,
};
FS['work'].children.push('extraC2387');
FS['extraC2388'] = {
  name: 'Список_3789.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3789,
};
FS['archive'].children.push('extraC2388');
FS['extraC2389'] = {
  name: 'Черновик_3790.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3790,
};
FS['backup'].children.push('extraC2389');
FS['extraC2390'] = {
  name: 'Финал_3791.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3791,
};
FS['documents'].children.push('extraC2390');
FS['extraC2391'] = {
  name: 'Копия_3792.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3792,
};
FS['pictures'].children.push('extraC2391');
FS['extraC2392'] = {
  name: 'Резерв_3793.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3793,
};
FS['music'].children.push('extraC2392');
FS['extraC2393'] = {
  name: 'Материал_3794.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3794,
};
FS['downloads'].children.push('extraC2393');
FS['extraC2394'] = {
  name: 'Запись_3795.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3795,
};
FS['videos'].children.push('extraC2394');
FS['extraC2395'] = {
  name: 'Данные_3796.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3796,
};
FS['projects'].children.push('extraC2395');
FS['extraC2396'] = {
  name: 'Файл_3797.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3797,
};
FS['school'].children.push('extraC2396');
FS['extraC2397'] = {
  name: 'Элемент_3798.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3798,
};
FS['work'].children.push('extraC2397');
FS['extraC2398'] = {
  name: 'Заготовка_3799.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3799,
};
FS['archive'].children.push('extraC2398');
FS['extraC2399'] = {
  name: 'Шаблон_3800.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3800,
};
FS['backup'].children.push('extraC2399');
FS['extraC2400'] = {
  name: 'Документ_3801.txt',
  icon: '📝',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3801,
};
FS['documents'].children.push('extraC2400');
FS['extraC2401'] = {
  name: 'Отчёт_3802.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3802,
};
FS['pictures'].children.push('extraC2401');
FS['extraC2402'] = {
  name: 'Заметка_3803.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3803,
};
FS['music'].children.push('extraC2402');
FS['extraC2403'] = {
  name: 'Проект_3804.mp3',
  icon: '🎵',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3804,
};
FS['downloads'].children.push('extraC2403');
FS['extraC2404'] = {
  name: 'Презентация_3805.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3805,
};
FS['videos'].children.push('extraC2404');
FS['extraC2405'] = {
  name: 'Таблица_3806.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3806,
};
FS['projects'].children.push('extraC2405');
FS['extraC2406'] = {
  name: 'Фото_3807.docx',
  icon: '📘',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3807,
};
FS['school'].children.push('extraC2406');
FS['extraC2407'] = {
  name: 'Рисунок_3808.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3808,
};
FS['work'].children.push('extraC2407');
FS['extraC2408'] = {
  name: 'Трек_3809.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3809,
};
FS['archive'].children.push('extraC2408');
FS['extraC2409'] = {
  name: 'Видео_3810.css',
  icon: '🎨',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3810,
};
FS['backup'].children.push('extraC2409');
FS['extraC2410'] = {
  name: 'Архив_3811.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3811,
};
FS['documents'].children.push('extraC2410');
FS['extraC2411'] = {
  name: 'Программа_3812.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3812,
};
FS['pictures'].children.push('extraC2411');
FS['extraC2412'] = {
  name: 'Инструкция_3813.zip',
  icon: '🗜️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3813,
};
FS['music'].children.push('extraC2412');
FS['extraC2413'] = {
  name: 'Список_3814.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3814,
};
FS['downloads'].children.push('extraC2413');
FS['extraC2414'] = {
  name: 'Черновик_3815.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3815,
};
FS['videos'].children.push('extraC2414');
FS['extraC2415'] = {
  name: 'Финал_3816.pptx',
  icon: '📊',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3816,
};
FS['projects'].children.push('extraC2415');
FS['extraC2416'] = {
  name: 'Копия_3817.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3817,
};
FS['school'].children.push('extraC2416');
FS['extraC2417'] = {
  name: 'Резерв_3818.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3818,
};
FS['work'].children.push('extraC2417');
FS['extraC2418'] = {
  name: 'Материал_3819.png',
  icon: '🖼️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3819,
};
FS['archive'].children.push('extraC2418');
FS['extraC2419'] = {
  name: 'Запись_3820.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3820,
};
FS['backup'].children.push('extraC2419');
FS['extraC2420'] = {
  name: 'Данные_3821.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3821,
};
FS['documents'].children.push('extraC2420');
FS['extraC2421'] = {
  name: 'Файл_3822.pdf',
  icon: '📕',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3822,
};
FS['pictures'].children.push('extraC2421');
FS['extraC2422'] = {
  name: 'Элемент_3823.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3823,
};
FS['music'].children.push('extraC2422');
FS['extraC2423'] = {
  name: 'Заготовка_3824.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3824,
};
FS['downloads'].children.push('extraC2423');
FS['extraC2424'] = {
  name: 'Шаблон_3825.js',
  icon: '💻',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3825,
};
FS['videos'].children.push('extraC2424');
FS['extraC2425'] = {
  name: 'Документ_3826.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3826,
};
FS['projects'].children.push('extraC2425');
FS['extraC2426'] = {
  name: 'Отчёт_3827.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3827,
};
FS['school'].children.push('extraC2426');
FS['extraC2427'] = {
  name: 'Заметка_3828.py',
  icon: '🐍',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3828,
};
FS['work'].children.push('extraC2427');
FS['extraC2428'] = {
  name: 'Проект_3829.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3829,
};
FS['archive'].children.push('extraC2428');
FS['extraC2429'] = {
  name: 'Презентация_3830.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3830,
};
FS['backup'].children.push('extraC2429');
FS['extraC2430'] = {
  name: 'Таблица_3831.exe',
  icon: '💿',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3831,
};
FS['documents'].children.push('extraC2430');
FS['extraC2431'] = {
  name: 'Фото_3832.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3832,
};
FS['pictures'].children.push('extraC2431');
FS['extraC2432'] = {
  name: 'Рисунок_3833.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3833,
};
FS['music'].children.push('extraC2432');
FS['extraC2433'] = {
  name: 'Трек_3834.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3834,
};
FS['downloads'].children.push('extraC2433');
FS['extraC2434'] = {
  name: 'Видео_3835.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3835,
};
FS['videos'].children.push('extraC2434');
FS['extraC2435'] = {
  name: 'Архив_3836.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3836,
};
FS['projects'].children.push('extraC2435');
FS['extraC2436'] = {
  name: 'Программа_3837.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3837,
};
FS['school'].children.push('extraC2436');
FS['extraC2437'] = {
  name: 'Инструкция_3838.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3838,
};
FS['work'].children.push('extraC2437');
FS['extraC2438'] = {
  name: 'Список_3839.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3839,
};
FS['archive'].children.push('extraC2438');
FS['extraC2439'] = {
  name: 'Черновик_3840.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3840,
};
FS['backup'].children.push('extraC2439');
FS['extraC2440'] = {
  name: 'Финал_3841.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3841,
};
FS['documents'].children.push('extraC2440');
FS['extraC2441'] = {
  name: 'Копия_3842.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3842,
};
FS['pictures'].children.push('extraC2441');
FS['extraC2442'] = {
  name: 'Резерв_3843.html',
  icon: '🌐',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3843,
};
FS['music'].children.push('extraC2442');
FS['extraC2443'] = {
  name: 'Материал_3844.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3844,
};
FS['downloads'].children.push('extraC2443');
FS['extraC2444'] = {
  name: 'Запись_3845.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3845,
};
FS['videos'].children.push('extraC2444');
FS['extraC2445'] = {
  name: 'Данные_3846.md',
  icon: '📝',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3846,
};
FS['projects'].children.push('extraC2445');
FS['extraC2446'] = {
  name: 'Файл_3847.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3847,
};
FS['school'].children.push('extraC2446');
FS['extraC2447'] = {
  name: 'Элемент_3848.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3848,
};
FS['work'].children.push('extraC2447');
FS['extraC2448'] = {
  name: 'Заготовка_3849.txt',
  icon: '📝',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3849,
};
FS['archive'].children.push('extraC2448');
FS['extraC2449'] = {
  name: 'Шаблон_3850.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3850,
};
FS['backup'].children.push('extraC2449');
FS['extraC2450'] = {
  name: 'Документ_3851.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3851,
};
FS['documents'].children.push('extraC2450');
FS['extraC2451'] = {
  name: 'Отчёт_3852.mp3',
  icon: '🎵',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3852,
};
FS['pictures'].children.push('extraC2451');
FS['extraC2452'] = {
  name: 'Заметка_3853.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3853,
};
FS['music'].children.push('extraC2452');
FS['extraC2453'] = {
  name: 'Проект_3854.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3854,
};
FS['downloads'].children.push('extraC2453');
FS['extraC2454'] = {
  name: 'Презентация_3855.docx',
  icon: '📘',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3855,
};
FS['videos'].children.push('extraC2454');
FS['extraC2455'] = {
  name: 'Таблица_3856.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3856,
};
FS['projects'].children.push('extraC2455');
FS['extraC2456'] = {
  name: 'Фото_3857.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3857,
};
FS['school'].children.push('extraC2456');
FS['extraC2457'] = {
  name: 'Рисунок_3858.css',
  icon: '🎨',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3858,
};
FS['work'].children.push('extraC2457');
FS['extraC2458'] = {
  name: 'Трек_3859.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3859,
};
FS['archive'].children.push('extraC2458');
FS['extraC2459'] = {
  name: 'Видео_3860.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3860,
};
FS['backup'].children.push('extraC2459');
FS['extraC2460'] = {
  name: 'Архив_3861.zip',
  icon: '🗜️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3861,
};
FS['documents'].children.push('extraC2460');
FS['extraC2461'] = {
  name: 'Программа_3862.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3862,
};
FS['pictures'].children.push('extraC2461');
FS['extraC2462'] = {
  name: 'Инструкция_3863.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3863,
};
FS['music'].children.push('extraC2462');
FS['extraC2463'] = {
  name: 'Список_3864.pptx',
  icon: '📊',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3864,
};
FS['downloads'].children.push('extraC2463');
FS['extraC2464'] = {
  name: 'Черновик_3865.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3865,
};
FS['videos'].children.push('extraC2464');
FS['extraC2465'] = {
  name: 'Финал_3866.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3866,
};
FS['projects'].children.push('extraC2465');
FS['extraC2466'] = {
  name: 'Копия_3867.png',
  icon: '🖼️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3867,
};
FS['school'].children.push('extraC2466');
FS['extraC2467'] = {
  name: 'Резерв_3868.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3868,
};
FS['work'].children.push('extraC2467');
FS['extraC2468'] = {
  name: 'Материал_3869.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3869,
};
FS['archive'].children.push('extraC2468');
FS['extraC2469'] = {
  name: 'Запись_3870.pdf',
  icon: '📕',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3870,
};
FS['backup'].children.push('extraC2469');
FS['extraC2470'] = {
  name: 'Данные_3871.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3871,
};
FS['documents'].children.push('extraC2470');
FS['extraC2471'] = {
  name: 'Файл_3872.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3872,
};
FS['pictures'].children.push('extraC2471');
FS['extraC2472'] = {
  name: 'Элемент_3873.js',
  icon: '💻',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3873,
};
FS['music'].children.push('extraC2472');
FS['extraC2473'] = {
  name: 'Заготовка_3874.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3874,
};
FS['downloads'].children.push('extraC2473');
FS['extraC2474'] = {
  name: 'Шаблон_3875.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3875,
};
FS['videos'].children.push('extraC2474');
FS['extraC2475'] = {
  name: 'Документ_3876.py',
  icon: '🐍',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3876,
};
FS['projects'].children.push('extraC2475');
FS['extraC2476'] = {
  name: 'Отчёт_3877.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3877,
};
FS['school'].children.push('extraC2476');
FS['extraC2477'] = {
  name: 'Заметка_3878.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3878,
};
FS['work'].children.push('extraC2477');
FS['extraC2478'] = {
  name: 'Проект_3879.exe',
  icon: '💿',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3879,
};
FS['archive'].children.push('extraC2478');
FS['extraC2479'] = {
  name: 'Презентация_3880.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3880,
};
FS['backup'].children.push('extraC2479');
FS['extraC2480'] = {
  name: 'Таблица_3881.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3881,
};
FS['documents'].children.push('extraC2480');
FS['extraC2481'] = {
  name: 'Фото_3882.jpg',
  icon: '🖼️',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3882,
};
FS['pictures'].children.push('extraC2481');
FS['extraC2482'] = {
  name: 'Рисунок_3883.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3883,
};
FS['music'].children.push('extraC2482');
FS['extraC2483'] = {
  name: 'Трек_3884.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3884,
};
FS['downloads'].children.push('extraC2483');
FS['extraC2484'] = {
  name: 'Видео_3885.mp4',
  icon: '🎬',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3885,
};
FS['videos'].children.push('extraC2484');
FS['extraC2485'] = {
  name: 'Архив_3886.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3886,
};
FS['projects'].children.push('extraC2485');
FS['extraC2486'] = {
  name: 'Программа_3887.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3887,
};
FS['school'].children.push('extraC2486');
FS['extraC2487'] = {
  name: 'Инструкция_3888.xlsx',
  icon: '📗',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3888,
};
FS['work'].children.push('extraC2487');
FS['extraC2488'] = {
  name: 'Список_3889.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3889,
};
FS['archive'].children.push('extraC2488');
FS['extraC2489'] = {
  name: 'Черновик_3890.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3890,
};
FS['backup'].children.push('extraC2489');
FS['extraC2490'] = {
  name: 'Финал_3891.html',
  icon: '🌐',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3891,
};
FS['documents'].children.push('extraC2490');
FS['extraC2491'] = {
  name: 'Копия_3892.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3892,
};
FS['pictures'].children.push('extraC2491');
FS['extraC2492'] = {
  name: 'Резерв_3893.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3893,
};
FS['music'].children.push('extraC2492');
FS['extraC2493'] = {
  name: 'Материал_3894.md',
  icon: '📝',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3894,
};
FS['downloads'].children.push('extraC2493');
FS['extraC2494'] = {
  name: 'Запись_3895.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3895,
};
FS['videos'].children.push('extraC2494');
FS['extraC2495'] = {
  name: 'Данные_3896.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3896,
};
FS['projects'].children.push('extraC2495');
FS['extraC2496'] = {
  name: 'Файл_3897.txt',
  icon: '📝',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3897,
};
FS['school'].children.push('extraC2496');
FS['extraC2497'] = {
  name: 'Элемент_3898.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3898,
};
FS['work'].children.push('extraC2497');
FS['extraC2498'] = {
  name: 'Заготовка_3899.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3899,
};
FS['archive'].children.push('extraC2498');
FS['extraC2499'] = {
  name: 'Шаблон_3900.mp3',
  icon: '🎵',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3900,
};
FS['backup'].children.push('extraC2499');
FS['extraC2500'] = {
  name: 'Документ_3901.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3901,
};
FS['documents'].children.push('extraC2500');
FS['extraC2501'] = {
  name: 'Отчёт_3902.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3902,
};
FS['pictures'].children.push('extraC2501');
FS['extraC2502'] = {
  name: 'Заметка_3903.docx',
  icon: '📘',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3903,
};
FS['music'].children.push('extraC2502');
FS['extraC2503'] = {
  name: 'Проект_3904.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3904,
};
FS['downloads'].children.push('extraC2503');
FS['extraC2504'] = {
  name: 'Презентация_3905.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3905,
};
FS['videos'].children.push('extraC2504');
FS['extraC2505'] = {
  name: 'Таблица_3906.css',
  icon: '🎨',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3906,
};
FS['projects'].children.push('extraC2505');
FS['extraC2506'] = {
  name: 'Фото_3907.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3907,
};
FS['school'].children.push('extraC2506');
FS['extraC2507'] = {
  name: 'Рисунок_3908.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3908,
};
FS['work'].children.push('extraC2507');
FS['extraC2508'] = {
  name: 'Трек_3909.zip',
  icon: '🗜️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3909,
};
FS['archive'].children.push('extraC2508');
FS['extraC2509'] = {
  name: 'Видео_3910.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 3910,
};
FS['backup'].children.push('extraC2509');
FS['extraC2510'] = {
  name: 'Архив_3911.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 3911,
};
FS['documents'].children.push('extraC2510');
FS['extraC2511'] = {
  name: 'Программа_3912.pptx',
  icon: '📊',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 3912,
};
FS['pictures'].children.push('extraC2511');
FS['extraC2512'] = {
  name: 'Инструкция_3913.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 3913,
};
FS['music'].children.push('extraC2512');
FS['extraC2513'] = {
  name: 'Список_3914.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 3914,
};
FS['downloads'].children.push('extraC2513');
FS['extraC2514'] = {
  name: 'Черновик_3915.png',
  icon: '🖼️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 3915,
};
FS['videos'].children.push('extraC2514');
FS['extraC2515'] = {
  name: 'Финал_3916.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 3916,
};
FS['projects'].children.push('extraC2515');
FS['extraC2516'] = {
  name: 'Копия_3917.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 3917,
};
FS['school'].children.push('extraC2516');
FS['extraC2517'] = {
  name: 'Резерв_3918.pdf',
  icon: '📕',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 3918,
};
FS['work'].children.push('extraC2517');
FS['extraC2518'] = {
  name: 'Материал_3919.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 3919,
};
FS['archive'].children.push('extraC2518');
FS['extraC2519'] = {
  name: 'Запись_3920.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 3920,
};
FS['backup'].children.push('extraC2519');
FS['extraC2520'] = {
  name: 'Данные_3921.js',
  icon: '💻',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 3921,
};
FS['documents'].children.push('extraC2520');
FS['extraC2521'] = {
  name: 'Файл_3922.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 3922,
};
FS['pictures'].children.push('extraC2521');
FS['extraC2522'] = {
  name: 'Элемент_3923.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 3923,
};
FS['music'].children.push('extraC2522');
FS['extraC2523'] = {
  name: 'Заготовка_3924.py',
  icon: '🐍',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 3924,
};
FS['downloads'].children.push('extraC2523');
FS['extraC2524'] = {
  name: 'Шаблон_3925.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 3925,
};
FS['videos'].children.push('extraC2524');
FS['extraC2525'] = {
  name: 'Документ_3926.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 3926,
};
FS['projects'].children.push('extraC2525');
FS['extraC2526'] = {
  name: 'Отчёт_3927.exe',
  icon: '💿',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 3927,
};
FS['school'].children.push('extraC2526');
FS['extraC2527'] = {
  name: 'Заметка_3928.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 3928,
};
FS['work'].children.push('extraC2527');
FS['extraC2528'] = {
  name: 'Проект_3929.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 3929,
};
FS['archive'].children.push('extraC2528');
FS['extraC2529'] = {
  name: 'Презентация_3930.jpg',
  icon: '🖼️',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 3930,
};
FS['backup'].children.push('extraC2529');
FS['extraC2530'] = {
  name: 'Таблица_3931.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 3931,
};
FS['documents'].children.push('extraC2530');
FS['extraC2531'] = {
  name: 'Фото_3932.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 3932,
};
FS['pictures'].children.push('extraC2531');
FS['extraC2532'] = {
  name: 'Рисунок_3933.mp4',
  icon: '🎬',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 3933,
};
FS['music'].children.push('extraC2532');
FS['extraC2533'] = {
  name: 'Трек_3934.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 3934,
};
FS['downloads'].children.push('extraC2533');
FS['extraC2534'] = {
  name: 'Видео_3935.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 3935,
};
FS['videos'].children.push('extraC2534');
FS['extraC2535'] = {
  name: 'Архив_3936.xlsx',
  icon: '📗',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 3936,
};
FS['projects'].children.push('extraC2535');
FS['extraC2536'] = {
  name: 'Программа_3937.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 3937,
};
FS['school'].children.push('extraC2536');
FS['extraC2537'] = {
  name: 'Инструкция_3938.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 3938,
};
FS['work'].children.push('extraC2537');
FS['extraC2538'] = {
  name: 'Список_3939.html',
  icon: '🌐',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 3939,
};
FS['archive'].children.push('extraC2538');
FS['extraC2539'] = {
  name: 'Черновик_3940.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 3940,
};
FS['backup'].children.push('extraC2539');
FS['extraC2540'] = {
  name: 'Финал_3941.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 3941,
};
FS['documents'].children.push('extraC2540');
FS['extraC2541'] = {
  name: 'Копия_3942.md',
  icon: '📝',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 3942,
};
FS['pictures'].children.push('extraC2541');
FS['extraC2542'] = {
  name: 'Резерв_3943.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 3943,
};
FS['music'].children.push('extraC2542');
FS['extraC2543'] = {
  name: 'Материал_3944.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 3944,
};
FS['downloads'].children.push('extraC2543');
FS['extraC2544'] = {
  name: 'Запись_3945.txt',
  icon: '📝',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 3945,
};
FS['videos'].children.push('extraC2544');
FS['extraC2545'] = {
  name: 'Данные_3946.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 3946,
};
FS['projects'].children.push('extraC2545');
FS['extraC2546'] = {
  name: 'Файл_3947.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 3947,
};
FS['school'].children.push('extraC2546');
FS['extraC2547'] = {
  name: 'Элемент_3948.mp3',
  icon: '🎵',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 3948,
};
FS['work'].children.push('extraC2547');
FS['extraC2548'] = {
  name: 'Заготовка_3949.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 3949,
};
FS['archive'].children.push('extraC2548');
FS['extraC2549'] = {
  name: 'Шаблон_3950.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 3950,
};
FS['backup'].children.push('extraC2549');
FS['extraC2550'] = {
  name: 'Документ_3951.docx',
  icon: '📘',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 3951,
};
FS['documents'].children.push('extraC2550');
FS['extraC2551'] = {
  name: 'Отчёт_3952.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 3952,
};
FS['pictures'].children.push('extraC2551');
FS['extraC2552'] = {
  name: 'Заметка_3953.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 3953,
};
FS['music'].children.push('extraC2552');
FS['extraC2553'] = {
  name: 'Проект_3954.css',
  icon: '🎨',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 3954,
};
FS['downloads'].children.push('extraC2553');
FS['extraC2554'] = {
  name: 'Презентация_3955.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 3955,
};
FS['videos'].children.push('extraC2554');
FS['extraC2555'] = {
  name: 'Таблица_3956.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 3956,
};
FS['projects'].children.push('extraC2555');
FS['extraC2556'] = {
  name: 'Фото_3957.zip',
  icon: '🗜️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 3957,
};
FS['school'].children.push('extraC2556');
FS['extraC2557'] = {
  name: 'Рисунок_3958.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 3958,
};
FS['work'].children.push('extraC2557');
FS['extraC2558'] = {
  name: 'Трек_3959.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 3959,
};
FS['archive'].children.push('extraC2558');
FS['extraC2559'] = {
  name: 'Видео_3960.pptx',
  icon: '📊',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 3960,
};
FS['backup'].children.push('extraC2559');
FS['extraC2560'] = {
  name: 'Архив_3961.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 3961,
};
FS['documents'].children.push('extraC2560');
FS['extraC2561'] = {
  name: 'Программа_3962.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 3962,
};
FS['pictures'].children.push('extraC2561');
FS['extraC2562'] = {
  name: 'Инструкция_3963.png',
  icon: '🖼️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 3963,
};
FS['music'].children.push('extraC2562');
FS['extraC2563'] = {
  name: 'Список_3964.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 3964,
};
FS['downloads'].children.push('extraC2563');
FS['extraC2564'] = {
  name: 'Черновик_3965.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 3965,
};
FS['videos'].children.push('extraC2564');
FS['extraC2565'] = {
  name: 'Финал_3966.pdf',
  icon: '📕',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 3966,
};
FS['projects'].children.push('extraC2565');
FS['extraC2566'] = {
  name: 'Копия_3967.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 3967,
};
FS['school'].children.push('extraC2566');
FS['extraC2567'] = {
  name: 'Резерв_3968.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 3968,
};
FS['work'].children.push('extraC2567');
FS['extraC2568'] = {
  name: 'Материал_3969.js',
  icon: '💻',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 3969,
};
FS['archive'].children.push('extraC2568');
FS['extraC2569'] = {
  name: 'Запись_3970.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 3970,
};
FS['backup'].children.push('extraC2569');
FS['extraC2570'] = {
  name: 'Данные_3971.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 3971,
};
FS['documents'].children.push('extraC2570');
FS['extraC2571'] = {
  name: 'Файл_3972.py',
  icon: '🐍',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 3972,
};
FS['pictures'].children.push('extraC2571');
FS['extraC2572'] = {
  name: 'Элемент_3973.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 3973,
};
FS['music'].children.push('extraC2572');
FS['extraC2573'] = {
  name: 'Заготовка_3974.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 3974,
};
FS['downloads'].children.push('extraC2573');
FS['extraC2574'] = {
  name: 'Шаблон_3975.exe',
  icon: '💿',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 3975,
};
FS['videos'].children.push('extraC2574');
FS['extraC2575'] = {
  name: 'Документ_3976.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 3976,
};
FS['projects'].children.push('extraC2575');
FS['extraC2576'] = {
  name: 'Отчёт_3977.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 3977,
};
FS['school'].children.push('extraC2576');
FS['extraC2577'] = {
  name: 'Заметка_3978.jpg',
  icon: '🖼️',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 3978,
};
FS['work'].children.push('extraC2577');
FS['extraC2578'] = {
  name: 'Проект_3979.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 3979,
};
FS['archive'].children.push('extraC2578');
FS['extraC2579'] = {
  name: 'Презентация_3980.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 3980,
};
FS['backup'].children.push('extraC2579');
FS['extraC2580'] = {
  name: 'Таблица_3981.mp4',
  icon: '🎬',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 3981,
};
FS['documents'].children.push('extraC2580');
FS['extraC2581'] = {
  name: 'Фото_3982.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 3982,
};
FS['pictures'].children.push('extraC2581');
FS['extraC2582'] = {
  name: 'Рисунок_3983.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 3983,
};
FS['music'].children.push('extraC2582');
FS['extraC2583'] = {
  name: 'Трек_3984.xlsx',
  icon: '📗',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 3984,
};
FS['downloads'].children.push('extraC2583');
FS['extraC2584'] = {
  name: 'Видео_3985.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 3985,
};
FS['videos'].children.push('extraC2584');
FS['extraC2585'] = {
  name: 'Архив_3986.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 3986,
};
FS['projects'].children.push('extraC2585');
FS['extraC2586'] = {
  name: 'Программа_3987.html',
  icon: '🌐',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 3987,
};
FS['school'].children.push('extraC2586');
FS['extraC2587'] = {
  name: 'Инструкция_3988.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 3988,
};
FS['work'].children.push('extraC2587');
FS['extraC2588'] = {
  name: 'Список_3989.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 3989,
};
FS['archive'].children.push('extraC2588');
FS['extraC2589'] = {
  name: 'Черновик_3990.md',
  icon: '📝',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 3990,
};
FS['backup'].children.push('extraC2589');
FS['extraC2590'] = {
  name: 'Финал_3991.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 3991,
};
FS['documents'].children.push('extraC2590');
FS['extraC2591'] = {
  name: 'Копия_3992.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 3992,
};
FS['pictures'].children.push('extraC2591');
FS['extraC2592'] = {
  name: 'Резерв_3993.txt',
  icon: '📝',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 3993,
};
FS['music'].children.push('extraC2592');
FS['extraC2593'] = {
  name: 'Материал_3994.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 3994,
};
FS['downloads'].children.push('extraC2593');
FS['extraC2594'] = {
  name: 'Запись_3995.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 3995,
};
FS['videos'].children.push('extraC2594');
FS['extraC2595'] = {
  name: 'Данные_3996.mp3',
  icon: '🎵',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 3996,
};
FS['projects'].children.push('extraC2595');
FS['extraC2596'] = {
  name: 'Файл_3997.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 3997,
};
FS['school'].children.push('extraC2596');
FS['extraC2597'] = {
  name: 'Элемент_3998.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 3998,
};
FS['work'].children.push('extraC2597');
FS['extraC2598'] = {
  name: 'Заготовка_3999.docx',
  icon: '📘',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 3999,
};
FS['archive'].children.push('extraC2598');
FS['extraC2599'] = {
  name: 'Шаблон_4000.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4000,
};
FS['backup'].children.push('extraC2599');
FS['extraC2600'] = {
  name: 'Документ_4001.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4001,
};
FS['documents'].children.push('extraC2600');
FS['extraC2601'] = {
  name: 'Отчёт_4002.css',
  icon: '🎨',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4002,
};
FS['pictures'].children.push('extraC2601');
FS['extraC2602'] = {
  name: 'Заметка_4003.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4003,
};
FS['music'].children.push('extraC2602');
FS['extraC2603'] = {
  name: 'Проект_4004.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4004,
};
FS['downloads'].children.push('extraC2603');
FS['extraC2604'] = {
  name: 'Презентация_4005.zip',
  icon: '🗜️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4005,
};
FS['videos'].children.push('extraC2604');
FS['extraC2605'] = {
  name: 'Таблица_4006.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4006,
};
FS['projects'].children.push('extraC2605');
FS['extraC2606'] = {
  name: 'Фото_4007.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4007,
};
FS['school'].children.push('extraC2606');
FS['extraC2607'] = {
  name: 'Рисунок_4008.pptx',
  icon: '📊',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4008,
};
FS['work'].children.push('extraC2607');
FS['extraC2608'] = {
  name: 'Трек_4009.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4009,
};
FS['archive'].children.push('extraC2608');
FS['extraC2609'] = {
  name: 'Видео_4010.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4010,
};
FS['backup'].children.push('extraC2609');
FS['extraC2610'] = {
  name: 'Архив_4011.png',
  icon: '🖼️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4011,
};
FS['documents'].children.push('extraC2610');
FS['extraC2611'] = {
  name: 'Программа_4012.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4012,
};
FS['pictures'].children.push('extraC2611');
FS['extraC2612'] = {
  name: 'Инструкция_4013.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4013,
};
FS['music'].children.push('extraC2612');
FS['extraC2613'] = {
  name: 'Список_4014.pdf',
  icon: '📕',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4014,
};
FS['downloads'].children.push('extraC2613');
FS['extraC2614'] = {
  name: 'Черновик_4015.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4015,
};
FS['videos'].children.push('extraC2614');
FS['extraC2615'] = {
  name: 'Финал_4016.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4016,
};
FS['projects'].children.push('extraC2615');
FS['extraC2616'] = {
  name: 'Копия_4017.js',
  icon: '💻',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4017,
};
FS['school'].children.push('extraC2616');
FS['extraC2617'] = {
  name: 'Резерв_4018.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4018,
};
FS['work'].children.push('extraC2617');
FS['extraC2618'] = {
  name: 'Материал_4019.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4019,
};
FS['archive'].children.push('extraC2618');
FS['extraC2619'] = {
  name: 'Запись_4020.py',
  icon: '🐍',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4020,
};
FS['backup'].children.push('extraC2619');
FS['extraC2620'] = {
  name: 'Данные_4021.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4021,
};
FS['documents'].children.push('extraC2620');
FS['extraC2621'] = {
  name: 'Файл_4022.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4022,
};
FS['pictures'].children.push('extraC2621');
FS['extraC2622'] = {
  name: 'Элемент_4023.exe',
  icon: '💿',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4023,
};
FS['music'].children.push('extraC2622');
FS['extraC2623'] = {
  name: 'Заготовка_4024.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4024,
};
FS['downloads'].children.push('extraC2623');
FS['extraC2624'] = {
  name: 'Шаблон_4025.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4025,
};
FS['videos'].children.push('extraC2624');
FS['extraC2625'] = {
  name: 'Документ_4026.jpg',
  icon: '🖼️',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4026,
};
FS['projects'].children.push('extraC2625');
FS['extraC2626'] = {
  name: 'Отчёт_4027.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4027,
};
FS['school'].children.push('extraC2626');
FS['extraC2627'] = {
  name: 'Заметка_4028.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4028,
};
FS['work'].children.push('extraC2627');
FS['extraC2628'] = {
  name: 'Проект_4029.mp4',
  icon: '🎬',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4029,
};
FS['archive'].children.push('extraC2628');
FS['extraC2629'] = {
  name: 'Презентация_4030.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4030,
};
FS['backup'].children.push('extraC2629');
FS['extraC2630'] = {
  name: 'Таблица_4031.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4031,
};
FS['documents'].children.push('extraC2630');
FS['extraC2631'] = {
  name: 'Фото_4032.xlsx',
  icon: '📗',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4032,
};
FS['pictures'].children.push('extraC2631');
FS['extraC2632'] = {
  name: 'Рисунок_4033.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4033,
};
FS['music'].children.push('extraC2632');
FS['extraC2633'] = {
  name: 'Трек_4034.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4034,
};
FS['downloads'].children.push('extraC2633');
FS['extraC2634'] = {
  name: 'Видео_4035.html',
  icon: '🌐',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4035,
};
FS['videos'].children.push('extraC2634');
FS['extraC2635'] = {
  name: 'Архив_4036.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4036,
};
FS['projects'].children.push('extraC2635');
FS['extraC2636'] = {
  name: 'Программа_4037.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4037,
};
FS['school'].children.push('extraC2636');
FS['extraC2637'] = {
  name: 'Инструкция_4038.md',
  icon: '📝',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4038,
};
FS['work'].children.push('extraC2637');
FS['extraC2638'] = {
  name: 'Список_4039.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4039,
};
FS['archive'].children.push('extraC2638');
FS['extraC2639'] = {
  name: 'Черновик_4040.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4040,
};
FS['backup'].children.push('extraC2639');
FS['extraC2640'] = {
  name: 'Финал_4041.txt',
  icon: '📝',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4041,
};
FS['documents'].children.push('extraC2640');
FS['extraC2641'] = {
  name: 'Копия_4042.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4042,
};
FS['pictures'].children.push('extraC2641');
FS['extraC2642'] = {
  name: 'Резерв_4043.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4043,
};
FS['music'].children.push('extraC2642');
FS['extraC2643'] = {
  name: 'Материал_4044.mp3',
  icon: '🎵',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4044,
};
FS['downloads'].children.push('extraC2643');
FS['extraC2644'] = {
  name: 'Запись_4045.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4045,
};
FS['videos'].children.push('extraC2644');
FS['extraC2645'] = {
  name: 'Данные_4046.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4046,
};
FS['projects'].children.push('extraC2645');
FS['extraC2646'] = {
  name: 'Файл_4047.docx',
  icon: '📘',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4047,
};
FS['school'].children.push('extraC2646');
FS['extraC2647'] = {
  name: 'Элемент_4048.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4048,
};
FS['work'].children.push('extraC2647');
FS['extraC2648'] = {
  name: 'Заготовка_4049.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4049,
};
FS['archive'].children.push('extraC2648');
FS['extraC2649'] = {
  name: 'Шаблон_4050.css',
  icon: '🎨',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4050,
};
FS['backup'].children.push('extraC2649');
FS['extraC2650'] = {
  name: 'Документ_4051.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4051,
};
FS['documents'].children.push('extraC2650');
FS['extraC2651'] = {
  name: 'Отчёт_4052.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4052,
};
FS['pictures'].children.push('extraC2651');
FS['extraC2652'] = {
  name: 'Заметка_4053.zip',
  icon: '🗜️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4053,
};
FS['music'].children.push('extraC2652');
FS['extraC2653'] = {
  name: 'Проект_4054.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4054,
};
FS['downloads'].children.push('extraC2653');
FS['extraC2654'] = {
  name: 'Презентация_4055.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4055,
};
FS['videos'].children.push('extraC2654');
FS['extraC2655'] = {
  name: 'Таблица_4056.pptx',
  icon: '📊',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4056,
};
FS['projects'].children.push('extraC2655');
FS['extraC2656'] = {
  name: 'Фото_4057.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4057,
};
FS['school'].children.push('extraC2656');
FS['extraC2657'] = {
  name: 'Рисунок_4058.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4058,
};
FS['work'].children.push('extraC2657');
FS['extraC2658'] = {
  name: 'Трек_4059.png',
  icon: '🖼️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4059,
};
FS['archive'].children.push('extraC2658');
FS['extraC2659'] = {
  name: 'Видео_4060.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4060,
};
FS['backup'].children.push('extraC2659');
FS['extraC2660'] = {
  name: 'Архив_4061.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4061,
};
FS['documents'].children.push('extraC2660');
FS['extraC2661'] = {
  name: 'Программа_4062.pdf',
  icon: '📕',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4062,
};
FS['pictures'].children.push('extraC2661');
FS['extraC2662'] = {
  name: 'Инструкция_4063.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4063,
};
FS['music'].children.push('extraC2662');
FS['extraC2663'] = {
  name: 'Список_4064.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4064,
};
FS['downloads'].children.push('extraC2663');
FS['extraC2664'] = {
  name: 'Черновик_4065.js',
  icon: '💻',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4065,
};
FS['videos'].children.push('extraC2664');
FS['extraC2665'] = {
  name: 'Финал_4066.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4066,
};
FS['projects'].children.push('extraC2665');
FS['extraC2666'] = {
  name: 'Копия_4067.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4067,
};
FS['school'].children.push('extraC2666');
FS['extraC2667'] = {
  name: 'Резерв_4068.py',
  icon: '🐍',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4068,
};
FS['work'].children.push('extraC2667');
FS['extraC2668'] = {
  name: 'Материал_4069.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4069,
};
FS['archive'].children.push('extraC2668');
FS['extraC2669'] = {
  name: 'Запись_4070.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4070,
};
FS['backup'].children.push('extraC2669');
FS['extraC2670'] = {
  name: 'Данные_4071.exe',
  icon: '💿',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4071,
};
FS['documents'].children.push('extraC2670');
FS['extraC2671'] = {
  name: 'Файл_4072.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4072,
};
FS['pictures'].children.push('extraC2671');
FS['extraC2672'] = {
  name: 'Элемент_4073.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4073,
};
FS['music'].children.push('extraC2672');
FS['extraC2673'] = {
  name: 'Заготовка_4074.jpg',
  icon: '🖼️',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4074,
};
FS['downloads'].children.push('extraC2673');
FS['extraC2674'] = {
  name: 'Шаблон_4075.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4075,
};
FS['videos'].children.push('extraC2674');
FS['extraC2675'] = {
  name: 'Документ_4076.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4076,
};
FS['projects'].children.push('extraC2675');
FS['extraC2676'] = {
  name: 'Отчёт_4077.mp4',
  icon: '🎬',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4077,
};
FS['school'].children.push('extraC2676');
FS['extraC2677'] = {
  name: 'Заметка_4078.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4078,
};
FS['work'].children.push('extraC2677');
FS['extraC2678'] = {
  name: 'Проект_4079.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4079,
};
FS['archive'].children.push('extraC2678');
FS['extraC2679'] = {
  name: 'Презентация_4080.xlsx',
  icon: '📗',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4080,
};
FS['backup'].children.push('extraC2679');
FS['extraC2680'] = {
  name: 'Таблица_4081.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4081,
};
FS['documents'].children.push('extraC2680');
FS['extraC2681'] = {
  name: 'Фото_4082.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4082,
};
FS['pictures'].children.push('extraC2681');
FS['extraC2682'] = {
  name: 'Рисунок_4083.html',
  icon: '🌐',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4083,
};
FS['music'].children.push('extraC2682');
FS['extraC2683'] = {
  name: 'Трек_4084.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4084,
};
FS['downloads'].children.push('extraC2683');
FS['extraC2684'] = {
  name: 'Видео_4085.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4085,
};
FS['videos'].children.push('extraC2684');
FS['extraC2685'] = {
  name: 'Архив_4086.md',
  icon: '📝',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4086,
};
FS['projects'].children.push('extraC2685');
FS['extraC2686'] = {
  name: 'Программа_4087.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4087,
};
FS['school'].children.push('extraC2686');
FS['extraC2687'] = {
  name: 'Инструкция_4088.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4088,
};
FS['work'].children.push('extraC2687');
FS['extraC2688'] = {
  name: 'Список_4089.txt',
  icon: '📝',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4089,
};
FS['archive'].children.push('extraC2688');
FS['extraC2689'] = {
  name: 'Черновик_4090.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4090,
};
FS['backup'].children.push('extraC2689');
FS['extraC2690'] = {
  name: 'Финал_4091.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4091,
};
FS['documents'].children.push('extraC2690');
FS['extraC2691'] = {
  name: 'Копия_4092.mp3',
  icon: '🎵',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4092,
};
FS['pictures'].children.push('extraC2691');
FS['extraC2692'] = {
  name: 'Резерв_4093.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4093,
};
FS['music'].children.push('extraC2692');
FS['extraC2693'] = {
  name: 'Материал_4094.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4094,
};
FS['downloads'].children.push('extraC2693');
FS['extraC2694'] = {
  name: 'Запись_4095.docx',
  icon: '📘',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4095,
};
FS['videos'].children.push('extraC2694');
FS['extraC2695'] = {
  name: 'Данные_4096.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4096,
};
FS['projects'].children.push('extraC2695');
FS['extraC2696'] = {
  name: 'Файл_4097.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4097,
};
FS['school'].children.push('extraC2696');
FS['extraC2697'] = {
  name: 'Элемент_4098.css',
  icon: '🎨',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4098,
};
FS['work'].children.push('extraC2697');
FS['extraC2698'] = {
  name: 'Заготовка_4099.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4099,
};
FS['archive'].children.push('extraC2698');
FS['extraC2699'] = {
  name: 'Шаблон_4100.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4100,
};
FS['backup'].children.push('extraC2699');
FS['extraC2700'] = {
  name: 'Документ_4101.zip',
  icon: '🗜️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4101,
};
FS['documents'].children.push('extraC2700');
FS['extraC2701'] = {
  name: 'Отчёт_4102.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4102,
};
FS['pictures'].children.push('extraC2701');
FS['extraC2702'] = {
  name: 'Заметка_4103.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4103,
};
FS['music'].children.push('extraC2702');
FS['extraC2703'] = {
  name: 'Проект_4104.pptx',
  icon: '📊',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4104,
};
FS['downloads'].children.push('extraC2703');
FS['extraC2704'] = {
  name: 'Презентация_4105.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4105,
};
FS['videos'].children.push('extraC2704');
FS['extraC2705'] = {
  name: 'Таблица_4106.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4106,
};
FS['projects'].children.push('extraC2705');
FS['extraC2706'] = {
  name: 'Фото_4107.png',
  icon: '🖼️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4107,
};
FS['school'].children.push('extraC2706');
FS['extraC2707'] = {
  name: 'Рисунок_4108.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4108,
};
FS['work'].children.push('extraC2707');
FS['extraC2708'] = {
  name: 'Трек_4109.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4109,
};
FS['archive'].children.push('extraC2708');
FS['extraC2709'] = {
  name: 'Видео_4110.pdf',
  icon: '📕',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4110,
};
FS['backup'].children.push('extraC2709');
FS['extraC2710'] = {
  name: 'Архив_4111.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4111,
};
FS['documents'].children.push('extraC2710');
FS['extraC2711'] = {
  name: 'Программа_4112.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4112,
};
FS['pictures'].children.push('extraC2711');
FS['extraC2712'] = {
  name: 'Инструкция_4113.js',
  icon: '💻',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4113,
};
FS['music'].children.push('extraC2712');
FS['extraC2713'] = {
  name: 'Список_4114.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4114,
};
FS['downloads'].children.push('extraC2713');
FS['extraC2714'] = {
  name: 'Черновик_4115.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4115,
};
FS['videos'].children.push('extraC2714');
FS['extraC2715'] = {
  name: 'Финал_4116.py',
  icon: '🐍',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4116,
};
FS['projects'].children.push('extraC2715');
FS['extraC2716'] = {
  name: 'Копия_4117.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4117,
};
FS['school'].children.push('extraC2716');
FS['extraC2717'] = {
  name: 'Резерв_4118.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4118,
};
FS['work'].children.push('extraC2717');
FS['extraC2718'] = {
  name: 'Материал_4119.exe',
  icon: '💿',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4119,
};
FS['archive'].children.push('extraC2718');
FS['extraC2719'] = {
  name: 'Запись_4120.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4120,
};
FS['backup'].children.push('extraC2719');
FS['extraC2720'] = {
  name: 'Данные_4121.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4121,
};
FS['documents'].children.push('extraC2720');
FS['extraC2721'] = {
  name: 'Файл_4122.jpg',
  icon: '🖼️',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4122,
};
FS['pictures'].children.push('extraC2721');
FS['extraC2722'] = {
  name: 'Элемент_4123.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4123,
};
FS['music'].children.push('extraC2722');
FS['extraC2723'] = {
  name: 'Заготовка_4124.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4124,
};
FS['downloads'].children.push('extraC2723');
FS['extraC2724'] = {
  name: 'Шаблон_4125.mp4',
  icon: '🎬',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4125,
};
FS['videos'].children.push('extraC2724');
FS['extraC2725'] = {
  name: 'Документ_4126.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4126,
};
FS['projects'].children.push('extraC2725');
FS['extraC2726'] = {
  name: 'Отчёт_4127.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4127,
};
FS['school'].children.push('extraC2726');
FS['extraC2727'] = {
  name: 'Заметка_4128.xlsx',
  icon: '📗',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4128,
};
FS['work'].children.push('extraC2727');
FS['extraC2728'] = {
  name: 'Проект_4129.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4129,
};
FS['archive'].children.push('extraC2728');
FS['extraC2729'] = {
  name: 'Презентация_4130.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4130,
};
FS['backup'].children.push('extraC2729');
FS['extraC2730'] = {
  name: 'Таблица_4131.html',
  icon: '🌐',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4131,
};
FS['documents'].children.push('extraC2730');
FS['extraC2731'] = {
  name: 'Фото_4132.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4132,
};
FS['pictures'].children.push('extraC2731');
FS['extraC2732'] = {
  name: 'Рисунок_4133.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4133,
};
FS['music'].children.push('extraC2732');
FS['extraC2733'] = {
  name: 'Трек_4134.md',
  icon: '📝',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4134,
};
FS['downloads'].children.push('extraC2733');
FS['extraC2734'] = {
  name: 'Видео_4135.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4135,
};
FS['videos'].children.push('extraC2734');
FS['extraC2735'] = {
  name: 'Архив_4136.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4136,
};
FS['projects'].children.push('extraC2735');
FS['extraC2736'] = {
  name: 'Программа_4137.txt',
  icon: '📝',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4137,
};
FS['school'].children.push('extraC2736');
FS['extraC2737'] = {
  name: 'Инструкция_4138.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4138,
};
FS['work'].children.push('extraC2737');
FS['extraC2738'] = {
  name: 'Список_4139.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4139,
};
FS['archive'].children.push('extraC2738');
FS['extraC2739'] = {
  name: 'Черновик_4140.mp3',
  icon: '🎵',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4140,
};
FS['backup'].children.push('extraC2739');
FS['extraC2740'] = {
  name: 'Финал_4141.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4141,
};
FS['documents'].children.push('extraC2740');
FS['extraC2741'] = {
  name: 'Копия_4142.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4142,
};
FS['pictures'].children.push('extraC2741');
FS['extraC2742'] = {
  name: 'Резерв_4143.docx',
  icon: '📘',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4143,
};
FS['music'].children.push('extraC2742');
FS['extraC2743'] = {
  name: 'Материал_4144.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4144,
};
FS['downloads'].children.push('extraC2743');
FS['extraC2744'] = {
  name: 'Запись_4145.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4145,
};
FS['videos'].children.push('extraC2744');
FS['extraC2745'] = {
  name: 'Данные_4146.css',
  icon: '🎨',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4146,
};
FS['projects'].children.push('extraC2745');
FS['extraC2746'] = {
  name: 'Файл_4147.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4147,
};
FS['school'].children.push('extraC2746');
FS['extraC2747'] = {
  name: 'Элемент_4148.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4148,
};
FS['work'].children.push('extraC2747');
FS['extraC2748'] = {
  name: 'Заготовка_4149.zip',
  icon: '🗜️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4149,
};
FS['archive'].children.push('extraC2748');
FS['extraC2749'] = {
  name: 'Шаблон_4150.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4150,
};
FS['backup'].children.push('extraC2749');
FS['extraC2750'] = {
  name: 'Документ_4151.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4151,
};
FS['documents'].children.push('extraC2750');
FS['extraC2751'] = {
  name: 'Отчёт_4152.pptx',
  icon: '📊',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4152,
};
FS['pictures'].children.push('extraC2751');
FS['extraC2752'] = {
  name: 'Заметка_4153.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4153,
};
FS['music'].children.push('extraC2752');
FS['extraC2753'] = {
  name: 'Проект_4154.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4154,
};
FS['downloads'].children.push('extraC2753');
FS['extraC2754'] = {
  name: 'Презентация_4155.png',
  icon: '🖼️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4155,
};
FS['videos'].children.push('extraC2754');
FS['extraC2755'] = {
  name: 'Таблица_4156.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4156,
};
FS['projects'].children.push('extraC2755');
FS['extraC2756'] = {
  name: 'Фото_4157.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4157,
};
FS['school'].children.push('extraC2756');
FS['extraC2757'] = {
  name: 'Рисунок_4158.pdf',
  icon: '📕',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4158,
};
FS['work'].children.push('extraC2757');
FS['extraC2758'] = {
  name: 'Трек_4159.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4159,
};
FS['archive'].children.push('extraC2758');
FS['extraC2759'] = {
  name: 'Видео_4160.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4160,
};
FS['backup'].children.push('extraC2759');
FS['extraC2760'] = {
  name: 'Архив_4161.js',
  icon: '💻',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4161,
};
FS['documents'].children.push('extraC2760');
FS['extraC2761'] = {
  name: 'Программа_4162.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4162,
};
FS['pictures'].children.push('extraC2761');
FS['extraC2762'] = {
  name: 'Инструкция_4163.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4163,
};
FS['music'].children.push('extraC2762');
FS['extraC2763'] = {
  name: 'Список_4164.py',
  icon: '🐍',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4164,
};
FS['downloads'].children.push('extraC2763');
FS['extraC2764'] = {
  name: 'Черновик_4165.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4165,
};
FS['videos'].children.push('extraC2764');
FS['extraC2765'] = {
  name: 'Финал_4166.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4166,
};
FS['projects'].children.push('extraC2765');
FS['extraC2766'] = {
  name: 'Копия_4167.exe',
  icon: '💿',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4167,
};
FS['school'].children.push('extraC2766');
FS['extraC2767'] = {
  name: 'Резерв_4168.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4168,
};
FS['work'].children.push('extraC2767');
FS['extraC2768'] = {
  name: 'Материал_4169.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4169,
};
FS['archive'].children.push('extraC2768');
FS['extraC2769'] = {
  name: 'Запись_4170.jpg',
  icon: '🖼️',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4170,
};
FS['backup'].children.push('extraC2769');
FS['extraC2770'] = {
  name: 'Данные_4171.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4171,
};
FS['documents'].children.push('extraC2770');
FS['extraC2771'] = {
  name: 'Файл_4172.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4172,
};
FS['pictures'].children.push('extraC2771');
FS['extraC2772'] = {
  name: 'Элемент_4173.mp4',
  icon: '🎬',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4173,
};
FS['music'].children.push('extraC2772');
FS['extraC2773'] = {
  name: 'Заготовка_4174.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4174,
};
FS['downloads'].children.push('extraC2773');
FS['extraC2774'] = {
  name: 'Шаблон_4175.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4175,
};
FS['videos'].children.push('extraC2774');
FS['extraC2775'] = {
  name: 'Документ_4176.xlsx',
  icon: '📗',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4176,
};
FS['projects'].children.push('extraC2775');
FS['extraC2776'] = {
  name: 'Отчёт_4177.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4177,
};
FS['school'].children.push('extraC2776');
FS['extraC2777'] = {
  name: 'Заметка_4178.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4178,
};
FS['work'].children.push('extraC2777');
FS['extraC2778'] = {
  name: 'Проект_4179.html',
  icon: '🌐',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4179,
};
FS['archive'].children.push('extraC2778');
FS['extraC2779'] = {
  name: 'Презентация_4180.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4180,
};
FS['backup'].children.push('extraC2779');
FS['extraC2780'] = {
  name: 'Таблица_4181.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4181,
};
FS['documents'].children.push('extraC2780');
FS['extraC2781'] = {
  name: 'Фото_4182.md',
  icon: '📝',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4182,
};
FS['pictures'].children.push('extraC2781');
FS['extraC2782'] = {
  name: 'Рисунок_4183.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4183,
};
FS['music'].children.push('extraC2782');
FS['extraC2783'] = {
  name: 'Трек_4184.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4184,
};
FS['downloads'].children.push('extraC2783');
FS['extraC2784'] = {
  name: 'Видео_4185.txt',
  icon: '📝',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4185,
};
FS['videos'].children.push('extraC2784');
FS['extraC2785'] = {
  name: 'Архив_4186.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4186,
};
FS['projects'].children.push('extraC2785');
FS['extraC2786'] = {
  name: 'Программа_4187.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4187,
};
FS['school'].children.push('extraC2786');
FS['extraC2787'] = {
  name: 'Инструкция_4188.mp3',
  icon: '🎵',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4188,
};
FS['work'].children.push('extraC2787');
FS['extraC2788'] = {
  name: 'Список_4189.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4189,
};
FS['archive'].children.push('extraC2788');
FS['extraC2789'] = {
  name: 'Черновик_4190.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4190,
};
FS['backup'].children.push('extraC2789');
FS['extraC2790'] = {
  name: 'Финал_4191.docx',
  icon: '📘',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4191,
};
FS['documents'].children.push('extraC2790');
FS['extraC2791'] = {
  name: 'Копия_4192.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4192,
};
FS['pictures'].children.push('extraC2791');
FS['extraC2792'] = {
  name: 'Резерв_4193.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4193,
};
FS['music'].children.push('extraC2792');
FS['extraC2793'] = {
  name: 'Материал_4194.css',
  icon: '🎨',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4194,
};
FS['downloads'].children.push('extraC2793');
FS['extraC2794'] = {
  name: 'Запись_4195.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4195,
};
FS['videos'].children.push('extraC2794');
FS['extraC2795'] = {
  name: 'Данные_4196.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4196,
};
FS['projects'].children.push('extraC2795');
FS['extraC2796'] = {
  name: 'Файл_4197.zip',
  icon: '🗜️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4197,
};
FS['school'].children.push('extraC2796');
FS['extraC2797'] = {
  name: 'Элемент_4198.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4198,
};
FS['work'].children.push('extraC2797');
FS['extraC2798'] = {
  name: 'Заготовка_4199.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4199,
};
FS['archive'].children.push('extraC2798');
FS['extraC2799'] = {
  name: 'Шаблон_4200.pptx',
  icon: '📊',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4200,
};
FS['backup'].children.push('extraC2799');
FS['extraC2800'] = {
  name: 'Документ_4201.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4201,
};
FS['documents'].children.push('extraC2800');
FS['extraC2801'] = {
  name: 'Отчёт_4202.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4202,
};
FS['pictures'].children.push('extraC2801');
FS['extraC2802'] = {
  name: 'Заметка_4203.png',
  icon: '🖼️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4203,
};
FS['music'].children.push('extraC2802');
FS['extraC2803'] = {
  name: 'Проект_4204.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4204,
};
FS['downloads'].children.push('extraC2803');
FS['extraC2804'] = {
  name: 'Презентация_4205.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4205,
};
FS['videos'].children.push('extraC2804');
FS['extraC2805'] = {
  name: 'Таблица_4206.pdf',
  icon: '📕',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4206,
};
FS['projects'].children.push('extraC2805');
FS['extraC2806'] = {
  name: 'Фото_4207.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4207,
};
FS['school'].children.push('extraC2806');
FS['extraC2807'] = {
  name: 'Рисунок_4208.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4208,
};
FS['work'].children.push('extraC2807');
FS['extraC2808'] = {
  name: 'Трек_4209.js',
  icon: '💻',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4209,
};
FS['archive'].children.push('extraC2808');
FS['extraC2809'] = {
  name: 'Видео_4210.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4210,
};
FS['backup'].children.push('extraC2809');
FS['extraC2810'] = {
  name: 'Архив_4211.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4211,
};
FS['documents'].children.push('extraC2810');
FS['extraC2811'] = {
  name: 'Программа_4212.py',
  icon: '🐍',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4212,
};
FS['pictures'].children.push('extraC2811');
FS['extraC2812'] = {
  name: 'Инструкция_4213.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4213,
};
FS['music'].children.push('extraC2812');
FS['extraC2813'] = {
  name: 'Список_4214.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4214,
};
FS['downloads'].children.push('extraC2813');
FS['extraC2814'] = {
  name: 'Черновик_4215.exe',
  icon: '💿',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4215,
};
FS['videos'].children.push('extraC2814');
FS['extraC2815'] = {
  name: 'Финал_4216.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4216,
};
FS['projects'].children.push('extraC2815');
FS['extraC2816'] = {
  name: 'Копия_4217.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4217,
};
FS['school'].children.push('extraC2816');
FS['extraC2817'] = {
  name: 'Резерв_4218.jpg',
  icon: '🖼️',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4218,
};
FS['work'].children.push('extraC2817');
FS['extraC2818'] = {
  name: 'Материал_4219.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4219,
};
FS['archive'].children.push('extraC2818');
FS['extraC2819'] = {
  name: 'Запись_4220.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4220,
};
FS['backup'].children.push('extraC2819');
FS['extraC2820'] = {
  name: 'Данные_4221.mp4',
  icon: '🎬',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4221,
};
FS['documents'].children.push('extraC2820');
FS['extraC2821'] = {
  name: 'Файл_4222.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4222,
};
FS['pictures'].children.push('extraC2821');
FS['extraC2822'] = {
  name: 'Элемент_4223.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4223,
};
FS['music'].children.push('extraC2822');
FS['extraC2823'] = {
  name: 'Заготовка_4224.xlsx',
  icon: '📗',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4224,
};
FS['downloads'].children.push('extraC2823');
FS['extraC2824'] = {
  name: 'Шаблон_4225.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4225,
};
FS['videos'].children.push('extraC2824');
FS['extraC2825'] = {
  name: 'Документ_4226.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4226,
};
FS['projects'].children.push('extraC2825');
FS['extraC2826'] = {
  name: 'Отчёт_4227.html',
  icon: '🌐',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4227,
};
FS['school'].children.push('extraC2826');
FS['extraC2827'] = {
  name: 'Заметка_4228.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4228,
};
FS['work'].children.push('extraC2827');
FS['extraC2828'] = {
  name: 'Проект_4229.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4229,
};
FS['archive'].children.push('extraC2828');
FS['extraC2829'] = {
  name: 'Презентация_4230.md',
  icon: '📝',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4230,
};
FS['backup'].children.push('extraC2829');
FS['extraC2830'] = {
  name: 'Таблица_4231.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4231,
};
FS['documents'].children.push('extraC2830');
FS['extraC2831'] = {
  name: 'Фото_4232.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4232,
};
FS['pictures'].children.push('extraC2831');
FS['extraC2832'] = {
  name: 'Рисунок_4233.txt',
  icon: '📝',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4233,
};
FS['music'].children.push('extraC2832');
FS['extraC2833'] = {
  name: 'Трек_4234.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4234,
};
FS['downloads'].children.push('extraC2833');
FS['extraC2834'] = {
  name: 'Видео_4235.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4235,
};
FS['videos'].children.push('extraC2834');
FS['extraC2835'] = {
  name: 'Архив_4236.mp3',
  icon: '🎵',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4236,
};
FS['projects'].children.push('extraC2835');
FS['extraC2836'] = {
  name: 'Программа_4237.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4237,
};
FS['school'].children.push('extraC2836');
FS['extraC2837'] = {
  name: 'Инструкция_4238.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4238,
};
FS['work'].children.push('extraC2837');
FS['extraC2838'] = {
  name: 'Список_4239.docx',
  icon: '📘',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4239,
};
FS['archive'].children.push('extraC2838');
FS['extraC2839'] = {
  name: 'Черновик_4240.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4240,
};
FS['backup'].children.push('extraC2839');
FS['extraC2840'] = {
  name: 'Финал_4241.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4241,
};
FS['documents'].children.push('extraC2840');
FS['extraC2841'] = {
  name: 'Копия_4242.css',
  icon: '🎨',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4242,
};
FS['pictures'].children.push('extraC2841');
FS['extraC2842'] = {
  name: 'Резерв_4243.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4243,
};
FS['music'].children.push('extraC2842');
FS['extraC2843'] = {
  name: 'Материал_4244.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4244,
};
FS['downloads'].children.push('extraC2843');
FS['extraC2844'] = {
  name: 'Запись_4245.zip',
  icon: '🗜️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4245,
};
FS['videos'].children.push('extraC2844');
FS['extraC2845'] = {
  name: 'Данные_4246.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4246,
};
FS['projects'].children.push('extraC2845');
FS['extraC2846'] = {
  name: 'Файл_4247.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4247,
};
FS['school'].children.push('extraC2846');
FS['extraC2847'] = {
  name: 'Элемент_4248.pptx',
  icon: '📊',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4248,
};
FS['work'].children.push('extraC2847');
FS['extraC2848'] = {
  name: 'Заготовка_4249.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4249,
};
FS['archive'].children.push('extraC2848');
FS['extraC2849'] = {
  name: 'Шаблон_4250.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4250,
};
FS['backup'].children.push('extraC2849');
FS['extraC2850'] = {
  name: 'Документ_4251.png',
  icon: '🖼️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4251,
};
FS['documents'].children.push('extraC2850');
FS['extraC2851'] = {
  name: 'Отчёт_4252.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4252,
};
FS['pictures'].children.push('extraC2851');
FS['extraC2852'] = {
  name: 'Заметка_4253.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4253,
};
FS['music'].children.push('extraC2852');
FS['extraC2853'] = {
  name: 'Проект_4254.pdf',
  icon: '📕',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4254,
};
FS['downloads'].children.push('extraC2853');
FS['extraC2854'] = {
  name: 'Презентация_4255.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4255,
};
FS['videos'].children.push('extraC2854');
FS['extraC2855'] = {
  name: 'Таблица_4256.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4256,
};
FS['projects'].children.push('extraC2855');
FS['extraC2856'] = {
  name: 'Фото_4257.js',
  icon: '💻',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4257,
};
FS['school'].children.push('extraC2856');
FS['extraC2857'] = {
  name: 'Рисунок_4258.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4258,
};
FS['work'].children.push('extraC2857');
FS['extraC2858'] = {
  name: 'Трек_4259.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4259,
};
FS['archive'].children.push('extraC2858');
FS['extraC2859'] = {
  name: 'Видео_4260.py',
  icon: '🐍',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4260,
};
FS['backup'].children.push('extraC2859');
FS['extraC2860'] = {
  name: 'Архив_4261.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4261,
};
FS['documents'].children.push('extraC2860');
FS['extraC2861'] = {
  name: 'Программа_4262.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4262,
};
FS['pictures'].children.push('extraC2861');
FS['extraC2862'] = {
  name: 'Инструкция_4263.exe',
  icon: '💿',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4263,
};
FS['music'].children.push('extraC2862');
FS['extraC2863'] = {
  name: 'Список_4264.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4264,
};
FS['downloads'].children.push('extraC2863');
FS['extraC2864'] = {
  name: 'Черновик_4265.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4265,
};
FS['videos'].children.push('extraC2864');
FS['extraC2865'] = {
  name: 'Финал_4266.jpg',
  icon: '🖼️',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4266,
};
FS['projects'].children.push('extraC2865');
FS['extraC2866'] = {
  name: 'Копия_4267.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4267,
};
FS['school'].children.push('extraC2866');
FS['extraC2867'] = {
  name: 'Резерв_4268.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4268,
};
FS['work'].children.push('extraC2867');
FS['extraC2868'] = {
  name: 'Материал_4269.mp4',
  icon: '🎬',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4269,
};
FS['archive'].children.push('extraC2868');
FS['extraC2869'] = {
  name: 'Запись_4270.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4270,
};
FS['backup'].children.push('extraC2869');
FS['extraC2870'] = {
  name: 'Данные_4271.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4271,
};
FS['documents'].children.push('extraC2870');
FS['extraC2871'] = {
  name: 'Файл_4272.xlsx',
  icon: '📗',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4272,
};
FS['pictures'].children.push('extraC2871');
FS['extraC2872'] = {
  name: 'Элемент_4273.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4273,
};
FS['music'].children.push('extraC2872');
FS['extraC2873'] = {
  name: 'Заготовка_4274.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4274,
};
FS['downloads'].children.push('extraC2873');
FS['extraC2874'] = {
  name: 'Шаблон_4275.html',
  icon: '🌐',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4275,
};
FS['videos'].children.push('extraC2874');
FS['extraC2875'] = {
  name: 'Документ_4276.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4276,
};
FS['projects'].children.push('extraC2875');
FS['extraC2876'] = {
  name: 'Отчёт_4277.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4277,
};
FS['school'].children.push('extraC2876');
FS['extraC2877'] = {
  name: 'Заметка_4278.md',
  icon: '📝',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4278,
};
FS['work'].children.push('extraC2877');
FS['extraC2878'] = {
  name: 'Проект_4279.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4279,
};
FS['archive'].children.push('extraC2878');
FS['extraC2879'] = {
  name: 'Презентация_4280.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4280,
};
FS['backup'].children.push('extraC2879');
FS['extraC2880'] = {
  name: 'Таблица_4281.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4281,
};
FS['documents'].children.push('extraC2880');
FS['extraC2881'] = {
  name: 'Фото_4282.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4282,
};
FS['pictures'].children.push('extraC2881');
FS['extraC2882'] = {
  name: 'Рисунок_4283.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4283,
};
FS['music'].children.push('extraC2882');
FS['extraC2883'] = {
  name: 'Трек_4284.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4284,
};
FS['downloads'].children.push('extraC2883');
FS['extraC2884'] = {
  name: 'Видео_4285.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4285,
};
FS['videos'].children.push('extraC2884');
FS['extraC2885'] = {
  name: 'Архив_4286.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4286,
};
FS['projects'].children.push('extraC2885');
FS['extraC2886'] = {
  name: 'Программа_4287.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4287,
};
FS['school'].children.push('extraC2886');
FS['extraC2887'] = {
  name: 'Инструкция_4288.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4288,
};
FS['work'].children.push('extraC2887');
FS['extraC2888'] = {
  name: 'Список_4289.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4289,
};
FS['archive'].children.push('extraC2888');
FS['extraC2889'] = {
  name: 'Черновик_4290.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4290,
};
FS['backup'].children.push('extraC2889');
FS['extraC2890'] = {
  name: 'Финал_4291.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4291,
};
FS['documents'].children.push('extraC2890');
FS['extraC2891'] = {
  name: 'Копия_4292.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4292,
};
FS['pictures'].children.push('extraC2891');
FS['extraC2892'] = {
  name: 'Резерв_4293.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4293,
};
FS['music'].children.push('extraC2892');
FS['extraC2893'] = {
  name: 'Материал_4294.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4294,
};
FS['downloads'].children.push('extraC2893');
FS['extraC2894'] = {
  name: 'Запись_4295.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4295,
};
FS['videos'].children.push('extraC2894');
FS['extraC2895'] = {
  name: 'Данные_4296.pptx',
  icon: '📊',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4296,
};
FS['projects'].children.push('extraC2895');
FS['extraC2896'] = {
  name: 'Файл_4297.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4297,
};
FS['school'].children.push('extraC2896');
FS['extraC2897'] = {
  name: 'Элемент_4298.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4298,
};
FS['work'].children.push('extraC2897');
FS['extraC2898'] = {
  name: 'Заготовка_4299.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4299,
};
FS['archive'].children.push('extraC2898');
FS['extraC2899'] = {
  name: 'Шаблон_4300.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4300,
};
FS['backup'].children.push('extraC2899');
FS['extraC2900'] = {
  name: 'Документ_4301.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4301,
};
FS['documents'].children.push('extraC2900');
FS['extraC2901'] = {
  name: 'Отчёт_4302.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4302,
};
FS['pictures'].children.push('extraC2901');
FS['extraC2902'] = {
  name: 'Заметка_4303.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4303,
};
FS['music'].children.push('extraC2902');
FS['extraC2903'] = {
  name: 'Проект_4304.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4304,
};
FS['downloads'].children.push('extraC2903');
FS['extraC2904'] = {
  name: 'Презентация_4305.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4305,
};
FS['videos'].children.push('extraC2904');
FS['extraC2905'] = {
  name: 'Таблица_4306.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4306,
};
FS['projects'].children.push('extraC2905');
FS['extraC2906'] = {
  name: 'Фото_4307.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4307,
};
FS['school'].children.push('extraC2906');
FS['extraC2907'] = {
  name: 'Рисунок_4308.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4308,
};
FS['work'].children.push('extraC2907');
FS['extraC2908'] = {
  name: 'Трек_4309.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4309,
};
FS['archive'].children.push('extraC2908');
FS['extraC2909'] = {
  name: 'Видео_4310.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4310,
};
FS['backup'].children.push('extraC2909');
FS['extraC2910'] = {
  name: 'Архив_4311.exe',
  icon: '💿',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4311,
};
FS['documents'].children.push('extraC2910');
FS['extraC2911'] = {
  name: 'Программа_4312.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4312,
};
FS['pictures'].children.push('extraC2911');
FS['extraC2912'] = {
  name: 'Инструкция_4313.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4313,
};
FS['music'].children.push('extraC2912');
FS['extraC2913'] = {
  name: 'Список_4314.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4314,
};
FS['downloads'].children.push('extraC2913');
FS['extraC2914'] = {
  name: 'Черновик_4315.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4315,
};
FS['videos'].children.push('extraC2914');
FS['extraC2915'] = {
  name: 'Финал_4316.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4316,
};
FS['projects'].children.push('extraC2915');
FS['extraC2916'] = {
  name: 'Копия_4317.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4317,
};
FS['school'].children.push('extraC2916');
FS['extraC2917'] = {
  name: 'Резерв_4318.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4318,
};
FS['work'].children.push('extraC2917');
FS['extraC2918'] = {
  name: 'Материал_4319.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4319,
};
FS['archive'].children.push('extraC2918');
FS['extraC2919'] = {
  name: 'Запись_4320.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4320,
};
FS['backup'].children.push('extraC2919');
FS['extraC2920'] = {
  name: 'Данные_4321.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4321,
};
FS['documents'].children.push('extraC2920');
FS['extraC2921'] = {
  name: 'Файл_4322.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4322,
};
FS['pictures'].children.push('extraC2921');
FS['extraC2922'] = {
  name: 'Элемент_4323.html',
  icon: '🌐',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4323,
};
FS['music'].children.push('extraC2922');
FS['extraC2923'] = {
  name: 'Заготовка_4324.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4324,
};
FS['downloads'].children.push('extraC2923');
FS['extraC2924'] = {
  name: 'Шаблон_4325.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4325,
};
FS['videos'].children.push('extraC2924');
FS['extraC2925'] = {
  name: 'Документ_4326.md',
  icon: '📝',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4326,
};
FS['projects'].children.push('extraC2925');
FS['extraC2926'] = {
  name: 'Отчёт_4327.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4327,
};
FS['school'].children.push('extraC2926');
FS['extraC2927'] = {
  name: 'Заметка_4328.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4328,
};
FS['work'].children.push('extraC2927');
FS['extraC2928'] = {
  name: 'Проект_4329.txt',
  icon: '📝',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4329,
};
FS['archive'].children.push('extraC2928');
FS['extraC2929'] = {
  name: 'Презентация_4330.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4330,
};
FS['backup'].children.push('extraC2929');
FS['extraC2930'] = {
  name: 'Таблица_4331.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4331,
};
FS['documents'].children.push('extraC2930');
FS['extraC2931'] = {
  name: 'Фото_4332.mp3',
  icon: '🎵',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4332,
};
FS['pictures'].children.push('extraC2931');
FS['extraC2932'] = {
  name: 'Рисунок_4333.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4333,
};
FS['music'].children.push('extraC2932');
FS['extraC2933'] = {
  name: 'Трек_4334.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4334,
};
FS['downloads'].children.push('extraC2933');
FS['extraC2934'] = {
  name: 'Видео_4335.docx',
  icon: '📘',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4335,
};
FS['videos'].children.push('extraC2934');
FS['extraC2935'] = {
  name: 'Архив_4336.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4336,
};
FS['projects'].children.push('extraC2935');
FS['extraC2936'] = {
  name: 'Программа_4337.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4337,
};
FS['school'].children.push('extraC2936');
FS['extraC2937'] = {
  name: 'Инструкция_4338.css',
  icon: '🎨',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4338,
};
FS['work'].children.push('extraC2937');
FS['extraC2938'] = {
  name: 'Список_4339.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4339,
};
FS['archive'].children.push('extraC2938');
FS['extraC2939'] = {
  name: 'Черновик_4340.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4340,
};
FS['backup'].children.push('extraC2939');
FS['extraC2940'] = {
  name: 'Финал_4341.zip',
  icon: '🗜️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4341,
};
FS['documents'].children.push('extraC2940');
FS['extraC2941'] = {
  name: 'Копия_4342.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4342,
};
FS['pictures'].children.push('extraC2941');
FS['extraC2942'] = {
  name: 'Резерв_4343.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4343,
};
FS['music'].children.push('extraC2942');
FS['extraC2943'] = {
  name: 'Материал_4344.pptx',
  icon: '📊',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4344,
};
FS['downloads'].children.push('extraC2943');
FS['extraC2944'] = {
  name: 'Запись_4345.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4345,
};
FS['videos'].children.push('extraC2944');
FS['extraC2945'] = {
  name: 'Данные_4346.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4346,
};
FS['projects'].children.push('extraC2945');
FS['extraC2946'] = {
  name: 'Файл_4347.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4347,
};
FS['school'].children.push('extraC2946');
FS['extraC2947'] = {
  name: 'Элемент_4348.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4348,
};
FS['work'].children.push('extraC2947');
FS['extraC2948'] = {
  name: 'Заготовка_4349.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4349,
};
FS['archive'].children.push('extraC2948');
FS['extraC2949'] = {
  name: 'Шаблон_4350.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4350,
};
FS['backup'].children.push('extraC2949');
FS['extraC2950'] = {
  name: 'Документ_4351.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4351,
};
FS['documents'].children.push('extraC2950');
FS['extraC2951'] = {
  name: 'Отчёт_4352.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4352,
};
FS['pictures'].children.push('extraC2951');
FS['extraC2952'] = {
  name: 'Заметка_4353.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4353,
};
FS['music'].children.push('extraC2952');
FS['extraC2953'] = {
  name: 'Проект_4354.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4354,
};
FS['downloads'].children.push('extraC2953');
FS['extraC2954'] = {
  name: 'Презентация_4355.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4355,
};
FS['videos'].children.push('extraC2954');
FS['extraC2955'] = {
  name: 'Таблица_4356.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4356,
};
FS['projects'].children.push('extraC2955');
FS['extraC2956'] = {
  name: 'Фото_4357.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4357,
};
FS['school'].children.push('extraC2956');
FS['extraC2957'] = {
  name: 'Рисунок_4358.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4358,
};
FS['work'].children.push('extraC2957');
FS['extraC2958'] = {
  name: 'Трек_4359.exe',
  icon: '💿',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4359,
};
FS['archive'].children.push('extraC2958');
FS['extraC2959'] = {
  name: 'Видео_4360.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4360,
};
FS['backup'].children.push('extraC2959');
FS['extraC2960'] = {
  name: 'Архив_4361.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4361,
};
FS['documents'].children.push('extraC2960');
FS['extraC2961'] = {
  name: 'Программа_4362.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4362,
};
FS['pictures'].children.push('extraC2961');
FS['extraC2962'] = {
  name: 'Инструкция_4363.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4363,
};
FS['music'].children.push('extraC2962');
FS['extraC2963'] = {
  name: 'Список_4364.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4364,
};
FS['downloads'].children.push('extraC2963');
FS['extraC2964'] = {
  name: 'Черновик_4365.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4365,
};
FS['videos'].children.push('extraC2964');
FS['extraC2965'] = {
  name: 'Финал_4366.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4366,
};
FS['projects'].children.push('extraC2965');
FS['extraC2966'] = {
  name: 'Копия_4367.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4367,
};
FS['school'].children.push('extraC2966');
FS['extraC2967'] = {
  name: 'Резерв_4368.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4368,
};
FS['work'].children.push('extraC2967');
FS['extraC2968'] = {
  name: 'Материал_4369.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4369,
};
FS['archive'].children.push('extraC2968');
FS['extraC2969'] = {
  name: 'Запись_4370.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4370,
};
FS['backup'].children.push('extraC2969');
FS['extraC2970'] = {
  name: 'Данные_4371.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4371,
};
FS['documents'].children.push('extraC2970');
FS['extraC2971'] = {
  name: 'Файл_4372.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4372,
};
FS['pictures'].children.push('extraC2971');
FS['extraC2972'] = {
  name: 'Элемент_4373.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4373,
};
FS['music'].children.push('extraC2972');
FS['extraC2973'] = {
  name: 'Заготовка_4374.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4374,
};
FS['downloads'].children.push('extraC2973');
FS['extraC2974'] = {
  name: 'Шаблон_4375.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4375,
};
FS['videos'].children.push('extraC2974');
FS['extraC2975'] = {
  name: 'Документ_4376.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4376,
};
FS['projects'].children.push('extraC2975');
FS['extraC2976'] = {
  name: 'Отчёт_4377.txt',
  icon: '📝',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4377,
};
FS['school'].children.push('extraC2976');
FS['extraC2977'] = {
  name: 'Заметка_4378.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4378,
};
FS['work'].children.push('extraC2977');
FS['extraC2978'] = {
  name: 'Проект_4379.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4379,
};
FS['archive'].children.push('extraC2978');
FS['extraC2979'] = {
  name: 'Презентация_4380.mp3',
  icon: '🎵',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4380,
};
FS['backup'].children.push('extraC2979');
FS['extraC2980'] = {
  name: 'Таблица_4381.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4381,
};
FS['documents'].children.push('extraC2980');
FS['extraC2981'] = {
  name: 'Фото_4382.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4382,
};
FS['pictures'].children.push('extraC2981');
FS['extraC2982'] = {
  name: 'Рисунок_4383.docx',
  icon: '📘',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4383,
};
FS['music'].children.push('extraC2982');
FS['extraC2983'] = {
  name: 'Трек_4384.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4384,
};
FS['downloads'].children.push('extraC2983');
FS['extraC2984'] = {
  name: 'Видео_4385.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4385,
};
FS['videos'].children.push('extraC2984');
FS['extraC2985'] = {
  name: 'Архив_4386.css',
  icon: '🎨',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4386,
};
FS['projects'].children.push('extraC2985');
FS['extraC2986'] = {
  name: 'Программа_4387.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4387,
};
FS['school'].children.push('extraC2986');
FS['extraC2987'] = {
  name: 'Инструкция_4388.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4388,
};
FS['work'].children.push('extraC2987');
FS['extraC2988'] = {
  name: 'Список_4389.zip',
  icon: '🗜️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4389,
};
FS['archive'].children.push('extraC2988');
FS['extraC2989'] = {
  name: 'Черновик_4390.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4390,
};
FS['backup'].children.push('extraC2989');
FS['extraC2990'] = {
  name: 'Финал_4391.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4391,
};
FS['documents'].children.push('extraC2990');
FS['extraC2991'] = {
  name: 'Копия_4392.pptx',
  icon: '📊',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4392,
};
FS['pictures'].children.push('extraC2991');
FS['extraC2992'] = {
  name: 'Резерв_4393.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4393,
};
FS['music'].children.push('extraC2992');
FS['extraC2993'] = {
  name: 'Материал_4394.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4394,
};
FS['downloads'].children.push('extraC2993');
FS['extraC2994'] = {
  name: 'Запись_4395.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4395,
};
FS['videos'].children.push('extraC2994');
FS['extraC2995'] = {
  name: 'Данные_4396.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4396,
};
FS['projects'].children.push('extraC2995');
FS['extraC2996'] = {
  name: 'Файл_4397.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4397,
};
FS['school'].children.push('extraC2996');
FS['extraC2997'] = {
  name: 'Элемент_4398.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4398,
};
FS['work'].children.push('extraC2997');
FS['extraC2998'] = {
  name: 'Заготовка_4399.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4399,
};
FS['archive'].children.push('extraC2998');
FS['extraC2999'] = {
  name: 'Шаблон_4400.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4400,
};
FS['backup'].children.push('extraC2999');
FS['extraC3000'] = {
  name: 'Документ_4401.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4401,
};
FS['documents'].children.push('extraC3000');
FS['extraC3001'] = {
  name: 'Отчёт_4402.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4402,
};
FS['pictures'].children.push('extraC3001');
FS['extraC3002'] = {
  name: 'Заметка_4403.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4403,
};
FS['music'].children.push('extraC3002');
FS['extraC3003'] = {
  name: 'Проект_4404.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4404,
};
FS['downloads'].children.push('extraC3003');
FS['extraC3004'] = {
  name: 'Презентация_4405.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4405,
};
FS['videos'].children.push('extraC3004');
FS['extraC3005'] = {
  name: 'Таблица_4406.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4406,
};
FS['projects'].children.push('extraC3005');
FS['extraC3006'] = {
  name: 'Фото_4407.exe',
  icon: '💿',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4407,
};
FS['school'].children.push('extraC3006');
FS['extraC3007'] = {
  name: 'Рисунок_4408.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4408,
};
FS['work'].children.push('extraC3007');
FS['extraC3008'] = {
  name: 'Трек_4409.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4409,
};
FS['archive'].children.push('extraC3008');
FS['extraC3009'] = {
  name: 'Видео_4410.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4410,
};
FS['backup'].children.push('extraC3009');
FS['extraC3010'] = {
  name: 'Архив_4411.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4411,
};
FS['documents'].children.push('extraC3010');
FS['extraC3011'] = {
  name: 'Программа_4412.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4412,
};
FS['pictures'].children.push('extraC3011');
FS['extraC3012'] = {
  name: 'Инструкция_4413.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4413,
};
FS['music'].children.push('extraC3012');
FS['extraC3013'] = {
  name: 'Список_4414.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4414,
};
FS['downloads'].children.push('extraC3013');
FS['extraC3014'] = {
  name: 'Черновик_4415.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4415,
};
FS['videos'].children.push('extraC3014');
FS['extraC3015'] = {
  name: 'Финал_4416.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4416,
};
FS['projects'].children.push('extraC3015');
FS['extraC3016'] = {
  name: 'Копия_4417.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4417,
};
FS['school'].children.push('extraC3016');
FS['extraC3017'] = {
  name: 'Резерв_4418.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4418,
};
FS['work'].children.push('extraC3017');
FS['extraC3018'] = {
  name: 'Материал_4419.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4419,
};
FS['archive'].children.push('extraC3018');
FS['extraC3019'] = {
  name: 'Запись_4420.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4420,
};
FS['backup'].children.push('extraC3019');
FS['extraC3020'] = {
  name: 'Данные_4421.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4421,
};
FS['documents'].children.push('extraC3020');
FS['extraC3021'] = {
  name: 'Файл_4422.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4422,
};
FS['pictures'].children.push('extraC3021');
FS['extraC3022'] = {
  name: 'Элемент_4423.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4423,
};
FS['music'].children.push('extraC3022');
FS['extraC3023'] = {
  name: 'Заготовка_4424.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4424,
};
FS['downloads'].children.push('extraC3023');
FS['extraC3024'] = {
  name: 'Шаблон_4425.txt',
  icon: '📝',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4425,
};
FS['videos'].children.push('extraC3024');
FS['extraC3025'] = {
  name: 'Документ_4426.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4426,
};
FS['projects'].children.push('extraC3025');
FS['extraC3026'] = {
  name: 'Отчёт_4427.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4427,
};
FS['school'].children.push('extraC3026');
FS['extraC3027'] = {
  name: 'Заметка_4428.mp3',
  icon: '🎵',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4428,
};
FS['work'].children.push('extraC3027');
FS['extraC3028'] = {
  name: 'Проект_4429.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4429,
};
FS['archive'].children.push('extraC3028');
FS['extraC3029'] = {
  name: 'Презентация_4430.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4430,
};
FS['backup'].children.push('extraC3029');
FS['extraC3030'] = {
  name: 'Таблица_4431.docx',
  icon: '📘',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4431,
};
FS['documents'].children.push('extraC3030');
FS['extraC3031'] = {
  name: 'Фото_4432.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4432,
};
FS['pictures'].children.push('extraC3031');
FS['extraC3032'] = {
  name: 'Рисунок_4433.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4433,
};
FS['music'].children.push('extraC3032');
FS['extraC3033'] = {
  name: 'Трек_4434.css',
  icon: '🎨',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4434,
};
FS['downloads'].children.push('extraC3033');
FS['extraC3034'] = {
  name: 'Видео_4435.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4435,
};
FS['videos'].children.push('extraC3034');
FS['extraC3035'] = {
  name: 'Архив_4436.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4436,
};
FS['projects'].children.push('extraC3035');
FS['extraC3036'] = {
  name: 'Программа_4437.zip',
  icon: '🗜️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4437,
};
FS['school'].children.push('extraC3036');
FS['extraC3037'] = {
  name: 'Инструкция_4438.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4438,
};
FS['work'].children.push('extraC3037');
FS['extraC3038'] = {
  name: 'Список_4439.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4439,
};
FS['archive'].children.push('extraC3038');
FS['extraC3039'] = {
  name: 'Черновик_4440.pptx',
  icon: '📊',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4440,
};
FS['backup'].children.push('extraC3039');
FS['extraC3040'] = {
  name: 'Финал_4441.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4441,
};
FS['documents'].children.push('extraC3040');
FS['extraC3041'] = {
  name: 'Копия_4442.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4442,
};
FS['pictures'].children.push('extraC3041');
FS['extraC3042'] = {
  name: 'Резерв_4443.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4443,
};
FS['music'].children.push('extraC3042');
FS['extraC3043'] = {
  name: 'Материал_4444.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4444,
};
FS['downloads'].children.push('extraC3043');
FS['extraC3044'] = {
  name: 'Запись_4445.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4445,
};
FS['videos'].children.push('extraC3044');
FS['extraC3045'] = {
  name: 'Данные_4446.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4446,
};
FS['projects'].children.push('extraC3045');
FS['extraC3046'] = {
  name: 'Файл_4447.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4447,
};
FS['school'].children.push('extraC3046');
FS['extraC3047'] = {
  name: 'Элемент_4448.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4448,
};
FS['work'].children.push('extraC3047');
FS['extraC3048'] = {
  name: 'Заготовка_4449.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4449,
};
FS['archive'].children.push('extraC3048');
FS['extraC3049'] = {
  name: 'Шаблон_4450.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4450,
};
FS['backup'].children.push('extraC3049');
FS['extraC3050'] = {
  name: 'Документ_4451.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4451,
};
FS['documents'].children.push('extraC3050');
FS['extraC3051'] = {
  name: 'Отчёт_4452.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4452,
};
FS['pictures'].children.push('extraC3051');
FS['extraC3052'] = {
  name: 'Заметка_4453.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4453,
};
FS['music'].children.push('extraC3052');
FS['extraC3053'] = {
  name: 'Проект_4454.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4454,
};
FS['downloads'].children.push('extraC3053');
FS['extraC3054'] = {
  name: 'Презентация_4455.exe',
  icon: '💿',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4455,
};
FS['videos'].children.push('extraC3054');
FS['extraC3055'] = {
  name: 'Таблица_4456.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4456,
};
FS['projects'].children.push('extraC3055');
FS['extraC3056'] = {
  name: 'Фото_4457.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4457,
};
FS['school'].children.push('extraC3056');
FS['extraC3057'] = {
  name: 'Рисунок_4458.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4458,
};
FS['work'].children.push('extraC3057');
FS['extraC3058'] = {
  name: 'Трек_4459.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4459,
};
FS['archive'].children.push('extraC3058');
FS['extraC3059'] = {
  name: 'Видео_4460.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4460,
};
FS['backup'].children.push('extraC3059');
FS['extraC3060'] = {
  name: 'Архив_4461.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4461,
};
FS['documents'].children.push('extraC3060');
FS['extraC3061'] = {
  name: 'Программа_4462.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4462,
};
FS['pictures'].children.push('extraC3061');
FS['extraC3062'] = {
  name: 'Инструкция_4463.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4463,
};
FS['music'].children.push('extraC3062');
FS['extraC3063'] = {
  name: 'Список_4464.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4464,
};
FS['downloads'].children.push('extraC3063');
FS['extraC3064'] = {
  name: 'Черновик_4465.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4465,
};
FS['videos'].children.push('extraC3064');
FS['extraC3065'] = {
  name: 'Финал_4466.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4466,
};
FS['projects'].children.push('extraC3065');
FS['extraC3066'] = {
  name: 'Копия_4467.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4467,
};
FS['school'].children.push('extraC3066');
FS['extraC3067'] = {
  name: 'Резерв_4468.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4468,
};
FS['work'].children.push('extraC3067');
FS['extraC3068'] = {
  name: 'Материал_4469.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4469,
};
FS['archive'].children.push('extraC3068');
FS['extraC3069'] = {
  name: 'Запись_4470.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4470,
};
FS['backup'].children.push('extraC3069');
FS['extraC3070'] = {
  name: 'Данные_4471.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4471,
};
FS['documents'].children.push('extraC3070');
FS['extraC3071'] = {
  name: 'Файл_4472.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4472,
};
FS['pictures'].children.push('extraC3071');
FS['extraC3072'] = {
  name: 'Элемент_4473.txt',
  icon: '📝',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4473,
};
FS['music'].children.push('extraC3072');
FS['extraC3073'] = {
  name: 'Заготовка_4474.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4474,
};
FS['downloads'].children.push('extraC3073');
FS['extraC3074'] = {
  name: 'Шаблон_4475.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4475,
};
FS['videos'].children.push('extraC3074');
FS['extraC3075'] = {
  name: 'Документ_4476.mp3',
  icon: '🎵',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4476,
};
FS['projects'].children.push('extraC3075');
FS['extraC3076'] = {
  name: 'Отчёт_4477.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4477,
};
FS['school'].children.push('extraC3076');
FS['extraC3077'] = {
  name: 'Заметка_4478.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4478,
};
FS['work'].children.push('extraC3077');
FS['extraC3078'] = {
  name: 'Проект_4479.docx',
  icon: '📘',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4479,
};
FS['archive'].children.push('extraC3078');
FS['extraC3079'] = {
  name: 'Презентация_4480.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4480,
};
FS['backup'].children.push('extraC3079');
FS['extraC3080'] = {
  name: 'Таблица_4481.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4481,
};
FS['documents'].children.push('extraC3080');
FS['extraC3081'] = {
  name: 'Фото_4482.css',
  icon: '🎨',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4482,
};
FS['pictures'].children.push('extraC3081');
FS['extraC3082'] = {
  name: 'Рисунок_4483.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4483,
};
FS['music'].children.push('extraC3082');
FS['extraC3083'] = {
  name: 'Трек_4484.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4484,
};
FS['downloads'].children.push('extraC3083');
FS['extraC3084'] = {
  name: 'Видео_4485.zip',
  icon: '🗜️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4485,
};
FS['videos'].children.push('extraC3084');
FS['extraC3085'] = {
  name: 'Архив_4486.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4486,
};
FS['projects'].children.push('extraC3085');
FS['extraC3086'] = {
  name: 'Программа_4487.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4487,
};
FS['school'].children.push('extraC3086');
FS['extraC3087'] = {
  name: 'Инструкция_4488.pptx',
  icon: '📊',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4488,
};
FS['work'].children.push('extraC3087');
FS['extraC3088'] = {
  name: 'Список_4489.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4489,
};
FS['archive'].children.push('extraC3088');
FS['extraC3089'] = {
  name: 'Черновик_4490.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4490,
};
FS['backup'].children.push('extraC3089');
FS['extraC3090'] = {
  name: 'Финал_4491.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4491,
};
FS['documents'].children.push('extraC3090');
FS['extraC3091'] = {
  name: 'Копия_4492.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4492,
};
FS['pictures'].children.push('extraC3091');
FS['extraC3092'] = {
  name: 'Резерв_4493.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4493,
};
FS['music'].children.push('extraC3092');
FS['extraC3093'] = {
  name: 'Материал_4494.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4494,
};
FS['downloads'].children.push('extraC3093');
FS['extraC3094'] = {
  name: 'Запись_4495.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4495,
};
FS['videos'].children.push('extraC3094');
FS['extraC3095'] = {
  name: 'Данные_4496.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4496,
};
FS['projects'].children.push('extraC3095');
FS['extraC3096'] = {
  name: 'Файл_4497.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4497,
};
FS['school'].children.push('extraC3096');
FS['extraC3097'] = {
  name: 'Элемент_4498.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4498,
};
FS['work'].children.push('extraC3097');
FS['extraC3098'] = {
  name: 'Заготовка_4499.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4499,
};
FS['archive'].children.push('extraC3098');
FS['extraC3099'] = {
  name: 'Шаблон_4500.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4500,
};
FS['backup'].children.push('extraC3099');
FS['extraC3100'] = {
  name: 'Документ_4501.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4501,
};
FS['documents'].children.push('extraC3100');
FS['extraC3101'] = {
  name: 'Отчёт_4502.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4502,
};
FS['pictures'].children.push('extraC3101');
FS['extraC3102'] = {
  name: 'Заметка_4503.exe',
  icon: '💿',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4503,
};
FS['music'].children.push('extraC3102');
FS['extraC3103'] = {
  name: 'Проект_4504.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4504,
};
FS['downloads'].children.push('extraC3103');
FS['extraC3104'] = {
  name: 'Презентация_4505.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4505,
};
FS['videos'].children.push('extraC3104');
FS['extraC3105'] = {
  name: 'Таблица_4506.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4506,
};
FS['projects'].children.push('extraC3105');
FS['extraC3106'] = {
  name: 'Фото_4507.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4507,
};
FS['school'].children.push('extraC3106');
FS['extraC3107'] = {
  name: 'Рисунок_4508.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4508,
};
FS['work'].children.push('extraC3107');
FS['extraC3108'] = {
  name: 'Трек_4509.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4509,
};
FS['archive'].children.push('extraC3108');
FS['extraC3109'] = {
  name: 'Видео_4510.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4510,
};
FS['backup'].children.push('extraC3109');
FS['extraC3110'] = {
  name: 'Архив_4511.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4511,
};
FS['documents'].children.push('extraC3110');
FS['extraC3111'] = {
  name: 'Программа_4512.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4512,
};
FS['pictures'].children.push('extraC3111');
FS['extraC3112'] = {
  name: 'Инструкция_4513.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4513,
};
FS['music'].children.push('extraC3112');
FS['extraC3113'] = {
  name: 'Список_4514.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4514,
};
FS['downloads'].children.push('extraC3113');
FS['extraC3114'] = {
  name: 'Черновик_4515.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4515,
};
FS['videos'].children.push('extraC3114');
FS['extraC3115'] = {
  name: 'Финал_4516.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4516,
};
FS['projects'].children.push('extraC3115');
FS['extraC3116'] = {
  name: 'Копия_4517.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4517,
};
FS['school'].children.push('extraC3116');
FS['extraC3117'] = {
  name: 'Резерв_4518.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4518,
};
FS['work'].children.push('extraC3117');
FS['extraC3118'] = {
  name: 'Материал_4519.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4519,
};
FS['archive'].children.push('extraC3118');
FS['extraC3119'] = {
  name: 'Запись_4520.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4520,
};
FS['backup'].children.push('extraC3119');
FS['extraC3120'] = {
  name: 'Данные_4521.txt',
  icon: '📝',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4521,
};
FS['documents'].children.push('extraC3120');
FS['extraC3121'] = {
  name: 'Файл_4522.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4522,
};
FS['pictures'].children.push('extraC3121');
FS['extraC3122'] = {
  name: 'Элемент_4523.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4523,
};
FS['music'].children.push('extraC3122');
FS['extraC3123'] = {
  name: 'Заготовка_4524.mp3',
  icon: '🎵',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4524,
};
FS['downloads'].children.push('extraC3123');
FS['extraC3124'] = {
  name: 'Шаблон_4525.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4525,
};
FS['videos'].children.push('extraC3124');
FS['extraC3125'] = {
  name: 'Документ_4526.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4526,
};
FS['projects'].children.push('extraC3125');
FS['extraC3126'] = {
  name: 'Отчёт_4527.docx',
  icon: '📘',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4527,
};
FS['school'].children.push('extraC3126');
FS['extraC3127'] = {
  name: 'Заметка_4528.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4528,
};
FS['work'].children.push('extraC3127');
FS['extraC3128'] = {
  name: 'Проект_4529.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4529,
};
FS['archive'].children.push('extraC3128');
FS['extraC3129'] = {
  name: 'Презентация_4530.css',
  icon: '🎨',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4530,
};
FS['backup'].children.push('extraC3129');
FS['extraC3130'] = {
  name: 'Таблица_4531.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4531,
};
FS['documents'].children.push('extraC3130');
FS['extraC3131'] = {
  name: 'Фото_4532.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4532,
};
FS['pictures'].children.push('extraC3131');
FS['extraC3132'] = {
  name: 'Рисунок_4533.zip',
  icon: '🗜️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4533,
};
FS['music'].children.push('extraC3132');
FS['extraC3133'] = {
  name: 'Трек_4534.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4534,
};
FS['downloads'].children.push('extraC3133');
FS['extraC3134'] = {
  name: 'Видео_4535.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4535,
};
FS['videos'].children.push('extraC3134');
FS['extraC3135'] = {
  name: 'Архив_4536.pptx',
  icon: '📊',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4536,
};
FS['projects'].children.push('extraC3135');
FS['extraC3136'] = {
  name: 'Программа_4537.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4537,
};
FS['school'].children.push('extraC3136');
FS['extraC3137'] = {
  name: 'Инструкция_4538.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4538,
};
FS['work'].children.push('extraC3137');
FS['extraC3138'] = {
  name: 'Список_4539.png',
  icon: '🖼️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4539,
};
FS['archive'].children.push('extraC3138');
FS['extraC3139'] = {
  name: 'Черновик_4540.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4540,
};
FS['backup'].children.push('extraC3139');
FS['extraC3140'] = {
  name: 'Финал_4541.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4541,
};
FS['documents'].children.push('extraC3140');
FS['extraC3141'] = {
  name: 'Копия_4542.pdf',
  icon: '📕',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4542,
};
FS['pictures'].children.push('extraC3141');
FS['extraC3142'] = {
  name: 'Резерв_4543.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4543,
};
FS['music'].children.push('extraC3142');
FS['extraC3143'] = {
  name: 'Материал_4544.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4544,
};
FS['downloads'].children.push('extraC3143');
FS['extraC3144'] = {
  name: 'Запись_4545.js',
  icon: '💻',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4545,
};
FS['videos'].children.push('extraC3144');
FS['extraC3145'] = {
  name: 'Данные_4546.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4546,
};
FS['projects'].children.push('extraC3145');
FS['extraC3146'] = {
  name: 'Файл_4547.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4547,
};
FS['school'].children.push('extraC3146');
FS['extraC3147'] = {
  name: 'Элемент_4548.py',
  icon: '🐍',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4548,
};
FS['work'].children.push('extraC3147');
FS['extraC3148'] = {
  name: 'Заготовка_4549.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4549,
};
FS['archive'].children.push('extraC3148');
FS['extraC3149'] = {
  name: 'Шаблон_4550.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4550,
};
FS['backup'].children.push('extraC3149');
FS['extraC3150'] = {
  name: 'Документ_4551.exe',
  icon: '💿',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4551,
};
FS['documents'].children.push('extraC3150');
FS['extraC3151'] = {
  name: 'Отчёт_4552.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4552,
};
FS['pictures'].children.push('extraC3151');
FS['extraC3152'] = {
  name: 'Заметка_4553.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4553,
};
FS['music'].children.push('extraC3152');
FS['extraC3153'] = {
  name: 'Проект_4554.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4554,
};
FS['downloads'].children.push('extraC3153');
FS['extraC3154'] = {
  name: 'Презентация_4555.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4555,
};
FS['videos'].children.push('extraC3154');
FS['extraC3155'] = {
  name: 'Таблица_4556.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4556,
};
FS['projects'].children.push('extraC3155');
FS['extraC3156'] = {
  name: 'Фото_4557.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4557,
};
FS['school'].children.push('extraC3156');
FS['extraC3157'] = {
  name: 'Рисунок_4558.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4558,
};
FS['work'].children.push('extraC3157');
FS['extraC3158'] = {
  name: 'Трек_4559.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4559,
};
FS['archive'].children.push('extraC3158');
FS['extraC3159'] = {
  name: 'Видео_4560.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4560,
};
FS['backup'].children.push('extraC3159');
FS['extraC3160'] = {
  name: 'Архив_4561.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4561,
};
FS['documents'].children.push('extraC3160');
FS['extraC3161'] = {
  name: 'Программа_4562.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4562,
};
FS['pictures'].children.push('extraC3161');
FS['extraC3162'] = {
  name: 'Инструкция_4563.html',
  icon: '🌐',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4563,
};
FS['music'].children.push('extraC3162');
FS['extraC3163'] = {
  name: 'Список_4564.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4564,
};
FS['downloads'].children.push('extraC3163');
FS['extraC3164'] = {
  name: 'Черновик_4565.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4565,
};
FS['videos'].children.push('extraC3164');
FS['extraC3165'] = {
  name: 'Финал_4566.md',
  icon: '📝',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4566,
};
FS['projects'].children.push('extraC3165');
FS['extraC3166'] = {
  name: 'Копия_4567.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4567,
};
FS['school'].children.push('extraC3166');
FS['extraC3167'] = {
  name: 'Резерв_4568.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4568,
};
FS['work'].children.push('extraC3167');
FS['extraC3168'] = {
  name: 'Материал_4569.txt',
  icon: '📝',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4569,
};
FS['archive'].children.push('extraC3168');
FS['extraC3169'] = {
  name: 'Запись_4570.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4570,
};
FS['backup'].children.push('extraC3169');
FS['extraC3170'] = {
  name: 'Данные_4571.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4571,
};
FS['documents'].children.push('extraC3170');
FS['extraC3171'] = {
  name: 'Файл_4572.mp3',
  icon: '🎵',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4572,
};
FS['pictures'].children.push('extraC3171');
FS['extraC3172'] = {
  name: 'Элемент_4573.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4573,
};
FS['music'].children.push('extraC3172');
FS['extraC3173'] = {
  name: 'Заготовка_4574.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4574,
};
FS['downloads'].children.push('extraC3173');
FS['extraC3174'] = {
  name: 'Шаблон_4575.docx',
  icon: '📘',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4575,
};
FS['videos'].children.push('extraC3174');
FS['extraC3175'] = {
  name: 'Документ_4576.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4576,
};
FS['projects'].children.push('extraC3175');
FS['extraC3176'] = {
  name: 'Отчёт_4577.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4577,
};
FS['school'].children.push('extraC3176');
FS['extraC3177'] = {
  name: 'Заметка_4578.css',
  icon: '🎨',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4578,
};
FS['work'].children.push('extraC3177');
FS['extraC3178'] = {
  name: 'Проект_4579.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4579,
};
FS['archive'].children.push('extraC3178');
FS['extraC3179'] = {
  name: 'Презентация_4580.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4580,
};
FS['backup'].children.push('extraC3179');
FS['extraC3180'] = {
  name: 'Таблица_4581.zip',
  icon: '🗜️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4581,
};
FS['documents'].children.push('extraC3180');
FS['extraC3181'] = {
  name: 'Фото_4582.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4582,
};
FS['pictures'].children.push('extraC3181');
FS['extraC3182'] = {
  name: 'Рисунок_4583.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4583,
};
FS['music'].children.push('extraC3182');
FS['extraC3183'] = {
  name: 'Трек_4584.pptx',
  icon: '📊',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4584,
};
FS['downloads'].children.push('extraC3183');
FS['extraC3184'] = {
  name: 'Видео_4585.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4585,
};
FS['videos'].children.push('extraC3184');
FS['extraC3185'] = {
  name: 'Архив_4586.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4586,
};
FS['projects'].children.push('extraC3185');
FS['extraC3186'] = {
  name: 'Программа_4587.png',
  icon: '🖼️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4587,
};
FS['school'].children.push('extraC3186');
FS['extraC3187'] = {
  name: 'Инструкция_4588.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4588,
};
FS['work'].children.push('extraC3187');
FS['extraC3188'] = {
  name: 'Список_4589.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4589,
};
FS['archive'].children.push('extraC3188');
FS['extraC3189'] = {
  name: 'Черновик_4590.pdf',
  icon: '📕',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4590,
};
FS['backup'].children.push('extraC3189');
FS['extraC3190'] = {
  name: 'Финал_4591.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4591,
};
FS['documents'].children.push('extraC3190');
FS['extraC3191'] = {
  name: 'Копия_4592.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4592,
};
FS['pictures'].children.push('extraC3191');
FS['extraC3192'] = {
  name: 'Резерв_4593.js',
  icon: '💻',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4593,
};
FS['music'].children.push('extraC3192');
FS['extraC3193'] = {
  name: 'Материал_4594.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4594,
};
FS['downloads'].children.push('extraC3193');
FS['extraC3194'] = {
  name: 'Запись_4595.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4595,
};
FS['videos'].children.push('extraC3194');
FS['extraC3195'] = {
  name: 'Данные_4596.py',
  icon: '🐍',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4596,
};
FS['projects'].children.push('extraC3195');
FS['extraC3196'] = {
  name: 'Файл_4597.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4597,
};
FS['school'].children.push('extraC3196');
FS['extraC3197'] = {
  name: 'Элемент_4598.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4598,
};
FS['work'].children.push('extraC3197');
FS['extraC3198'] = {
  name: 'Заготовка_4599.exe',
  icon: '💿',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4599,
};
FS['archive'].children.push('extraC3198');
FS['extraC3199'] = {
  name: 'Шаблон_4600.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4600,
};
FS['backup'].children.push('extraC3199');
FS['extraC3200'] = {
  name: 'Документ_4601.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4601,
};
FS['documents'].children.push('extraC3200');
FS['extraC3201'] = {
  name: 'Отчёт_4602.jpg',
  icon: '🖼️',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4602,
};
FS['pictures'].children.push('extraC3201');
FS['extraC3202'] = {
  name: 'Заметка_4603.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4603,
};
FS['music'].children.push('extraC3202');
FS['extraC3203'] = {
  name: 'Проект_4604.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4604,
};
FS['downloads'].children.push('extraC3203');
FS['extraC3204'] = {
  name: 'Презентация_4605.mp4',
  icon: '🎬',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4605,
};
FS['videos'].children.push('extraC3204');
FS['extraC3205'] = {
  name: 'Таблица_4606.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4606,
};
FS['projects'].children.push('extraC3205');
FS['extraC3206'] = {
  name: 'Фото_4607.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4607,
};
FS['school'].children.push('extraC3206');
FS['extraC3207'] = {
  name: 'Рисунок_4608.xlsx',
  icon: '📗',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4608,
};
FS['work'].children.push('extraC3207');
FS['extraC3208'] = {
  name: 'Трек_4609.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4609,
};
FS['archive'].children.push('extraC3208');
FS['extraC3209'] = {
  name: 'Видео_4610.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4610,
};
FS['backup'].children.push('extraC3209');
FS['extraC3210'] = {
  name: 'Архив_4611.html',
  icon: '🌐',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4611,
};
FS['documents'].children.push('extraC3210');
FS['extraC3211'] = {
  name: 'Программа_4612.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4612,
};
FS['pictures'].children.push('extraC3211');
FS['extraC3212'] = {
  name: 'Инструкция_4613.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4613,
};
FS['music'].children.push('extraC3212');
FS['extraC3213'] = {
  name: 'Список_4614.md',
  icon: '📝',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4614,
};
FS['downloads'].children.push('extraC3213');
FS['extraC3214'] = {
  name: 'Черновик_4615.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4615,
};
FS['videos'].children.push('extraC3214');
FS['extraC3215'] = {
  name: 'Финал_4616.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4616,
};
FS['projects'].children.push('extraC3215');
FS['extraC3216'] = {
  name: 'Копия_4617.txt',
  icon: '📝',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4617,
};
FS['school'].children.push('extraC3216');
FS['extraC3217'] = {
  name: 'Резерв_4618.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4618,
};
FS['work'].children.push('extraC3217');
FS['extraC3218'] = {
  name: 'Материал_4619.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4619,
};
FS['archive'].children.push('extraC3218');
FS['extraC3219'] = {
  name: 'Запись_4620.mp3',
  icon: '🎵',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4620,
};
FS['backup'].children.push('extraC3219');
FS['extraC3220'] = {
  name: 'Данные_4621.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4621,
};
FS['documents'].children.push('extraC3220');
FS['extraC3221'] = {
  name: 'Файл_4622.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4622,
};
FS['pictures'].children.push('extraC3221');
FS['extraC3222'] = {
  name: 'Элемент_4623.docx',
  icon: '📘',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4623,
};
FS['music'].children.push('extraC3222');
FS['extraC3223'] = {
  name: 'Заготовка_4624.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4624,
};
FS['downloads'].children.push('extraC3223');
FS['extraC3224'] = {
  name: 'Шаблон_4625.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4625,
};
FS['videos'].children.push('extraC3224');
FS['extraC3225'] = {
  name: 'Документ_4626.css',
  icon: '🎨',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4626,
};
FS['projects'].children.push('extraC3225');
FS['extraC3226'] = {
  name: 'Отчёт_4627.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4627,
};
FS['school'].children.push('extraC3226');
FS['extraC3227'] = {
  name: 'Заметка_4628.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4628,
};
FS['work'].children.push('extraC3227');
FS['extraC3228'] = {
  name: 'Проект_4629.zip',
  icon: '🗜️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4629,
};
FS['archive'].children.push('extraC3228');
FS['extraC3229'] = {
  name: 'Презентация_4630.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4630,
};
FS['backup'].children.push('extraC3229');
FS['extraC3230'] = {
  name: 'Таблица_4631.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4631,
};
FS['documents'].children.push('extraC3230');
FS['extraC3231'] = {
  name: 'Фото_4632.pptx',
  icon: '📊',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4632,
};
FS['pictures'].children.push('extraC3231');
FS['extraC3232'] = {
  name: 'Рисунок_4633.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4633,
};
FS['music'].children.push('extraC3232');
FS['extraC3233'] = {
  name: 'Трек_4634.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4634,
};
FS['downloads'].children.push('extraC3233');
FS['extraC3234'] = {
  name: 'Видео_4635.png',
  icon: '🖼️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4635,
};
FS['videos'].children.push('extraC3234');
FS['extraC3235'] = {
  name: 'Архив_4636.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4636,
};
FS['projects'].children.push('extraC3235');
FS['extraC3236'] = {
  name: 'Программа_4637.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4637,
};
FS['school'].children.push('extraC3236');
FS['extraC3237'] = {
  name: 'Инструкция_4638.pdf',
  icon: '📕',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4638,
};
FS['work'].children.push('extraC3237');
FS['extraC3238'] = {
  name: 'Список_4639.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4639,
};
FS['archive'].children.push('extraC3238');
FS['extraC3239'] = {
  name: 'Черновик_4640.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4640,
};
FS['backup'].children.push('extraC3239');
FS['extraC3240'] = {
  name: 'Финал_4641.js',
  icon: '💻',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4641,
};
FS['documents'].children.push('extraC3240');
FS['extraC3241'] = {
  name: 'Копия_4642.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4642,
};
FS['pictures'].children.push('extraC3241');
FS['extraC3242'] = {
  name: 'Резерв_4643.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4643,
};
FS['music'].children.push('extraC3242');
FS['extraC3243'] = {
  name: 'Материал_4644.py',
  icon: '🐍',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4644,
};
FS['downloads'].children.push('extraC3243');
FS['extraC3244'] = {
  name: 'Запись_4645.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4645,
};
FS['videos'].children.push('extraC3244');
FS['extraC3245'] = {
  name: 'Данные_4646.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4646,
};
FS['projects'].children.push('extraC3245');
FS['extraC3246'] = {
  name: 'Файл_4647.exe',
  icon: '💿',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4647,
};
FS['school'].children.push('extraC3246');
FS['extraC3247'] = {
  name: 'Элемент_4648.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4648,
};
FS['work'].children.push('extraC3247');
FS['extraC3248'] = {
  name: 'Заготовка_4649.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4649,
};
FS['archive'].children.push('extraC3248');
FS['extraC3249'] = {
  name: 'Шаблон_4650.jpg',
  icon: '🖼️',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4650,
};
FS['backup'].children.push('extraC3249');
FS['extraC3250'] = {
  name: 'Документ_4651.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4651,
};
FS['documents'].children.push('extraC3250');
FS['extraC3251'] = {
  name: 'Отчёт_4652.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4652,
};
FS['pictures'].children.push('extraC3251');
FS['extraC3252'] = {
  name: 'Заметка_4653.mp4',
  icon: '🎬',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4653,
};
FS['music'].children.push('extraC3252');
FS['extraC3253'] = {
  name: 'Проект_4654.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4654,
};
FS['downloads'].children.push('extraC3253');
FS['extraC3254'] = {
  name: 'Презентация_4655.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4655,
};
FS['videos'].children.push('extraC3254');
FS['extraC3255'] = {
  name: 'Таблица_4656.xlsx',
  icon: '📗',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4656,
};
FS['projects'].children.push('extraC3255');
FS['extraC3256'] = {
  name: 'Фото_4657.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4657,
};
FS['school'].children.push('extraC3256');
FS['extraC3257'] = {
  name: 'Рисунок_4658.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4658,
};
FS['work'].children.push('extraC3257');
FS['extraC3258'] = {
  name: 'Трек_4659.html',
  icon: '🌐',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4659,
};
FS['archive'].children.push('extraC3258');
FS['extraC3259'] = {
  name: 'Видео_4660.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4660,
};
FS['backup'].children.push('extraC3259');
FS['extraC3260'] = {
  name: 'Архив_4661.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4661,
};
FS['documents'].children.push('extraC3260');
FS['extraC3261'] = {
  name: 'Программа_4662.md',
  icon: '📝',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4662,
};
FS['pictures'].children.push('extraC3261');
FS['extraC3262'] = {
  name: 'Инструкция_4663.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4663,
};
FS['music'].children.push('extraC3262');
FS['extraC3263'] = {
  name: 'Список_4664.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4664,
};
FS['downloads'].children.push('extraC3263');
FS['extraC3264'] = {
  name: 'Черновик_4665.txt',
  icon: '📝',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4665,
};
FS['videos'].children.push('extraC3264');
FS['extraC3265'] = {
  name: 'Финал_4666.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4666,
};
FS['projects'].children.push('extraC3265');
FS['extraC3266'] = {
  name: 'Копия_4667.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4667,
};
FS['school'].children.push('extraC3266');
FS['extraC3267'] = {
  name: 'Резерв_4668.mp3',
  icon: '🎵',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4668,
};
FS['work'].children.push('extraC3267');
FS['extraC3268'] = {
  name: 'Материал_4669.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4669,
};
FS['archive'].children.push('extraC3268');
FS['extraC3269'] = {
  name: 'Запись_4670.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4670,
};
FS['backup'].children.push('extraC3269');
FS['extraC3270'] = {
  name: 'Данные_4671.docx',
  icon: '📘',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4671,
};
FS['documents'].children.push('extraC3270');
FS['extraC3271'] = {
  name: 'Файл_4672.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4672,
};
FS['pictures'].children.push('extraC3271');
FS['extraC3272'] = {
  name: 'Элемент_4673.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4673,
};
FS['music'].children.push('extraC3272');
FS['extraC3273'] = {
  name: 'Заготовка_4674.css',
  icon: '🎨',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4674,
};
FS['downloads'].children.push('extraC3273');
FS['extraC3274'] = {
  name: 'Шаблон_4675.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4675,
};
FS['videos'].children.push('extraC3274');
FS['extraC3275'] = {
  name: 'Документ_4676.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4676,
};
FS['projects'].children.push('extraC3275');
FS['extraC3276'] = {
  name: 'Отчёт_4677.zip',
  icon: '🗜️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4677,
};
FS['school'].children.push('extraC3276');
FS['extraC3277'] = {
  name: 'Заметка_4678.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4678,
};
FS['work'].children.push('extraC3277');
FS['extraC3278'] = {
  name: 'Проект_4679.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4679,
};
FS['archive'].children.push('extraC3278');
FS['extraC3279'] = {
  name: 'Презентация_4680.pptx',
  icon: '📊',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4680,
};
FS['backup'].children.push('extraC3279');
FS['extraC3280'] = {
  name: 'Таблица_4681.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4681,
};
FS['documents'].children.push('extraC3280');
FS['extraC3281'] = {
  name: 'Фото_4682.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4682,
};
FS['pictures'].children.push('extraC3281');
FS['extraC3282'] = {
  name: 'Рисунок_4683.png',
  icon: '🖼️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4683,
};
FS['music'].children.push('extraC3282');
FS['extraC3283'] = {
  name: 'Трек_4684.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4684,
};
FS['downloads'].children.push('extraC3283');
FS['extraC3284'] = {
  name: 'Видео_4685.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4685,
};
FS['videos'].children.push('extraC3284');
FS['extraC3285'] = {
  name: 'Архив_4686.pdf',
  icon: '📕',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4686,
};
FS['projects'].children.push('extraC3285');
FS['extraC3286'] = {
  name: 'Программа_4687.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4687,
};
FS['school'].children.push('extraC3286');
FS['extraC3287'] = {
  name: 'Инструкция_4688.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4688,
};
FS['work'].children.push('extraC3287');
FS['extraC3288'] = {
  name: 'Список_4689.js',
  icon: '💻',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4689,
};
FS['archive'].children.push('extraC3288');
FS['extraC3289'] = {
  name: 'Черновик_4690.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4690,
};
FS['backup'].children.push('extraC3289');
FS['extraC3290'] = {
  name: 'Финал_4691.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4691,
};
FS['documents'].children.push('extraC3290');
FS['extraC3291'] = {
  name: 'Копия_4692.py',
  icon: '🐍',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4692,
};
FS['pictures'].children.push('extraC3291');
FS['extraC3292'] = {
  name: 'Резерв_4693.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4693,
};
FS['music'].children.push('extraC3292');
FS['extraC3293'] = {
  name: 'Материал_4694.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4694,
};
FS['downloads'].children.push('extraC3293');
FS['extraC3294'] = {
  name: 'Запись_4695.exe',
  icon: '💿',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4695,
};
FS['videos'].children.push('extraC3294');
FS['extraC3295'] = {
  name: 'Данные_4696.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4696,
};
FS['projects'].children.push('extraC3295');
FS['extraC3296'] = {
  name: 'Файл_4697.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4697,
};
FS['school'].children.push('extraC3296');
FS['extraC3297'] = {
  name: 'Элемент_4698.jpg',
  icon: '🖼️',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4698,
};
FS['work'].children.push('extraC3297');
FS['extraC3298'] = {
  name: 'Заготовка_4699.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4699,
};
FS['archive'].children.push('extraC3298');
FS['extraC3299'] = {
  name: 'Шаблон_4700.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4700,
};
FS['backup'].children.push('extraC3299');
FS['extraC3300'] = {
  name: 'Документ_4701.mp4',
  icon: '🎬',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4701,
};
FS['documents'].children.push('extraC3300');
FS['extraC3301'] = {
  name: 'Отчёт_4702.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4702,
};
FS['pictures'].children.push('extraC3301');
FS['extraC3302'] = {
  name: 'Заметка_4703.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4703,
};
FS['music'].children.push('extraC3302');
FS['extraC3303'] = {
  name: 'Проект_4704.xlsx',
  icon: '📗',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4704,
};
FS['downloads'].children.push('extraC3303');
FS['extraC3304'] = {
  name: 'Презентация_4705.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4705,
};
FS['videos'].children.push('extraC3304');
FS['extraC3305'] = {
  name: 'Таблица_4706.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4706,
};
FS['projects'].children.push('extraC3305');
FS['extraC3306'] = {
  name: 'Фото_4707.html',
  icon: '🌐',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4707,
};
FS['school'].children.push('extraC3306');
FS['extraC3307'] = {
  name: 'Рисунок_4708.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4708,
};
FS['work'].children.push('extraC3307');
FS['extraC3308'] = {
  name: 'Трек_4709.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4709,
};
FS['archive'].children.push('extraC3308');
FS['extraC3309'] = {
  name: 'Видео_4710.md',
  icon: '📝',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4710,
};
FS['backup'].children.push('extraC3309');
FS['extraC3310'] = {
  name: 'Архив_4711.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4711,
};
FS['documents'].children.push('extraC3310');
FS['extraC3311'] = {
  name: 'Программа_4712.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4712,
};
FS['pictures'].children.push('extraC3311');
FS['extraC3312'] = {
  name: 'Инструкция_4713.txt',
  icon: '📝',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4713,
};
FS['music'].children.push('extraC3312');
FS['extraC3313'] = {
  name: 'Список_4714.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4714,
};
FS['downloads'].children.push('extraC3313');
FS['extraC3314'] = {
  name: 'Черновик_4715.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4715,
};
FS['videos'].children.push('extraC3314');
FS['extraC3315'] = {
  name: 'Финал_4716.mp3',
  icon: '🎵',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4716,
};
FS['projects'].children.push('extraC3315');
FS['extraC3316'] = {
  name: 'Копия_4717.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4717,
};
FS['school'].children.push('extraC3316');
FS['extraC3317'] = {
  name: 'Резерв_4718.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4718,
};
FS['work'].children.push('extraC3317');
FS['extraC3318'] = {
  name: 'Материал_4719.docx',
  icon: '📘',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4719,
};
FS['archive'].children.push('extraC3318');
FS['extraC3319'] = {
  name: 'Запись_4720.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4720,
};
FS['backup'].children.push('extraC3319');
FS['extraC3320'] = {
  name: 'Данные_4721.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4721,
};
FS['documents'].children.push('extraC3320');
FS['extraC3321'] = {
  name: 'Файл_4722.css',
  icon: '🎨',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4722,
};
FS['pictures'].children.push('extraC3321');
FS['extraC3322'] = {
  name: 'Элемент_4723.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4723,
};
FS['music'].children.push('extraC3322');
FS['extraC3323'] = {
  name: 'Заготовка_4724.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4724,
};
FS['downloads'].children.push('extraC3323');
FS['extraC3324'] = {
  name: 'Шаблон_4725.zip',
  icon: '🗜️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4725,
};
FS['videos'].children.push('extraC3324');
FS['extraC3325'] = {
  name: 'Документ_4726.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4726,
};
FS['projects'].children.push('extraC3325');
FS['extraC3326'] = {
  name: 'Отчёт_4727.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4727,
};
FS['school'].children.push('extraC3326');
FS['extraC3327'] = {
  name: 'Заметка_4728.pptx',
  icon: '📊',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4728,
};
FS['work'].children.push('extraC3327');
FS['extraC3328'] = {
  name: 'Проект_4729.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4729,
};
FS['archive'].children.push('extraC3328');
FS['extraC3329'] = {
  name: 'Презентация_4730.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4730,
};
FS['backup'].children.push('extraC3329');
FS['extraC3330'] = {
  name: 'Таблица_4731.png',
  icon: '🖼️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4731,
};
FS['documents'].children.push('extraC3330');
FS['extraC3331'] = {
  name: 'Фото_4732.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4732,
};
FS['pictures'].children.push('extraC3331');
FS['extraC3332'] = {
  name: 'Рисунок_4733.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4733,
};
FS['music'].children.push('extraC3332');
FS['extraC3333'] = {
  name: 'Трек_4734.pdf',
  icon: '📕',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4734,
};
FS['downloads'].children.push('extraC3333');
FS['extraC3334'] = {
  name: 'Видео_4735.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4735,
};
FS['videos'].children.push('extraC3334');
FS['extraC3335'] = {
  name: 'Архив_4736.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4736,
};
FS['projects'].children.push('extraC3335');
FS['extraC3336'] = {
  name: 'Программа_4737.js',
  icon: '💻',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4737,
};
FS['school'].children.push('extraC3336');
FS['extraC3337'] = {
  name: 'Инструкция_4738.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4738,
};
FS['work'].children.push('extraC3337');
FS['extraC3338'] = {
  name: 'Список_4739.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4739,
};
FS['archive'].children.push('extraC3338');
FS['extraC3339'] = {
  name: 'Черновик_4740.py',
  icon: '🐍',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4740,
};
FS['backup'].children.push('extraC3339');
FS['extraC3340'] = {
  name: 'Финал_4741.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4741,
};
FS['documents'].children.push('extraC3340');
FS['extraC3341'] = {
  name: 'Копия_4742.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4742,
};
FS['pictures'].children.push('extraC3341');
FS['extraC3342'] = {
  name: 'Резерв_4743.exe',
  icon: '💿',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4743,
};
FS['music'].children.push('extraC3342');
FS['extraC3343'] = {
  name: 'Материал_4744.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4744,
};
FS['downloads'].children.push('extraC3343');
FS['extraC3344'] = {
  name: 'Запись_4745.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4745,
};
FS['videos'].children.push('extraC3344');
FS['extraC3345'] = {
  name: 'Данные_4746.jpg',
  icon: '🖼️',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4746,
};
FS['projects'].children.push('extraC3345');
FS['extraC3346'] = {
  name: 'Файл_4747.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4747,
};
FS['school'].children.push('extraC3346');
FS['extraC3347'] = {
  name: 'Элемент_4748.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4748,
};
FS['work'].children.push('extraC3347');
FS['extraC3348'] = {
  name: 'Заготовка_4749.mp4',
  icon: '🎬',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4749,
};
FS['archive'].children.push('extraC3348');
FS['extraC3349'] = {
  name: 'Шаблон_4750.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4750,
};
FS['backup'].children.push('extraC3349');
FS['extraC3350'] = {
  name: 'Документ_4751.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4751,
};
FS['documents'].children.push('extraC3350');
FS['extraC3351'] = {
  name: 'Отчёт_4752.xlsx',
  icon: '📗',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4752,
};
FS['pictures'].children.push('extraC3351');
FS['extraC3352'] = {
  name: 'Заметка_4753.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4753,
};
FS['music'].children.push('extraC3352');
FS['extraC3353'] = {
  name: 'Проект_4754.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4754,
};
FS['downloads'].children.push('extraC3353');
FS['extraC3354'] = {
  name: 'Презентация_4755.html',
  icon: '🌐',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4755,
};
FS['videos'].children.push('extraC3354');
FS['extraC3355'] = {
  name: 'Таблица_4756.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4756,
};
FS['projects'].children.push('extraC3355');
FS['extraC3356'] = {
  name: 'Фото_4757.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4757,
};
FS['school'].children.push('extraC3356');
FS['extraC3357'] = {
  name: 'Рисунок_4758.md',
  icon: '📝',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4758,
};
FS['work'].children.push('extraC3357');
FS['extraC3358'] = {
  name: 'Трек_4759.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4759,
};
FS['archive'].children.push('extraC3358');
FS['extraC3359'] = {
  name: 'Видео_4760.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4760,
};
FS['backup'].children.push('extraC3359');
FS['extraC3360'] = {
  name: 'Архив_4761.txt',
  icon: '📝',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4761,
};
FS['documents'].children.push('extraC3360');
FS['extraC3361'] = {
  name: 'Программа_4762.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4762,
};
FS['pictures'].children.push('extraC3361');
FS['extraC3362'] = {
  name: 'Инструкция_4763.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4763,
};
FS['music'].children.push('extraC3362');
FS['extraC3363'] = {
  name: 'Список_4764.mp3',
  icon: '🎵',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4764,
};
FS['downloads'].children.push('extraC3363');
FS['extraC3364'] = {
  name: 'Черновик_4765.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4765,
};
FS['videos'].children.push('extraC3364');
FS['extraC3365'] = {
  name: 'Финал_4766.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4766,
};
FS['projects'].children.push('extraC3365');
FS['extraC3366'] = {
  name: 'Копия_4767.docx',
  icon: '📘',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4767,
};
FS['school'].children.push('extraC3366');
FS['extraC3367'] = {
  name: 'Резерв_4768.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4768,
};
FS['work'].children.push('extraC3367');
FS['extraC3368'] = {
  name: 'Материал_4769.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4769,
};
FS['archive'].children.push('extraC3368');
FS['extraC3369'] = {
  name: 'Запись_4770.css',
  icon: '🎨',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4770,
};
FS['backup'].children.push('extraC3369');
FS['extraC3370'] = {
  name: 'Данные_4771.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4771,
};
FS['documents'].children.push('extraC3370');
FS['extraC3371'] = {
  name: 'Файл_4772.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4772,
};
FS['pictures'].children.push('extraC3371');
FS['extraC3372'] = {
  name: 'Элемент_4773.zip',
  icon: '🗜️',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4773,
};
FS['music'].children.push('extraC3372');
FS['extraC3373'] = {
  name: 'Заготовка_4774.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4774,
};
FS['downloads'].children.push('extraC3373');
FS['extraC3374'] = {
  name: 'Шаблон_4775.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4775,
};
FS['videos'].children.push('extraC3374');
FS['extraC3375'] = {
  name: 'Документ_4776.pptx',
  icon: '📊',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4776,
};
FS['projects'].children.push('extraC3375');
FS['extraC3376'] = {
  name: 'Отчёт_4777.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4777,
};
FS['school'].children.push('extraC3376');
FS['extraC3377'] = {
  name: 'Заметка_4778.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4778,
};
FS['work'].children.push('extraC3377');
FS['extraC3378'] = {
  name: 'Проект_4779.png',
  icon: '🖼️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4779,
};
FS['archive'].children.push('extraC3378');
FS['extraC3379'] = {
  name: 'Презентация_4780.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4780,
};
FS['backup'].children.push('extraC3379');
FS['extraC3380'] = {
  name: 'Таблица_4781.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4781,
};
FS['documents'].children.push('extraC3380');
FS['extraC3381'] = {
  name: 'Фото_4782.pdf',
  icon: '📕',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4782,
};
FS['pictures'].children.push('extraC3381');
FS['extraC3382'] = {
  name: 'Рисунок_4783.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4783,
};
FS['music'].children.push('extraC3382');
FS['extraC3383'] = {
  name: 'Трек_4784.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4784,
};
FS['downloads'].children.push('extraC3383');
FS['extraC3384'] = {
  name: 'Видео_4785.js',
  icon: '💻',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4785,
};
FS['videos'].children.push('extraC3384');
FS['extraC3385'] = {
  name: 'Архив_4786.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4786,
};
FS['projects'].children.push('extraC3385');
FS['extraC3386'] = {
  name: 'Программа_4787.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4787,
};
FS['school'].children.push('extraC3386');
FS['extraC3387'] = {
  name: 'Инструкция_4788.py',
  icon: '🐍',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4788,
};
FS['work'].children.push('extraC3387');
FS['extraC3388'] = {
  name: 'Список_4789.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4789,
};
FS['archive'].children.push('extraC3388');
FS['extraC3389'] = {
  name: 'Черновик_4790.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4790,
};
FS['backup'].children.push('extraC3389');
FS['extraC3390'] = {
  name: 'Финал_4791.exe',
  icon: '💿',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4791,
};
FS['documents'].children.push('extraC3390');
FS['extraC3391'] = {
  name: 'Копия_4792.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4792,
};
FS['pictures'].children.push('extraC3391');
FS['extraC3392'] = {
  name: 'Резерв_4793.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4793,
};
FS['music'].children.push('extraC3392');
FS['extraC3393'] = {
  name: 'Материал_4794.jpg',
  icon: '🖼️',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4794,
};
FS['downloads'].children.push('extraC3393');
FS['extraC3394'] = {
  name: 'Запись_4795.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4795,
};
FS['videos'].children.push('extraC3394');
FS['extraC3395'] = {
  name: 'Данные_4796.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4796,
};
FS['projects'].children.push('extraC3395');
FS['extraC3396'] = {
  name: 'Файл_4797.mp4',
  icon: '🎬',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4797,
};
FS['school'].children.push('extraC3396');
FS['extraC3397'] = {
  name: 'Элемент_4798.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4798,
};
FS['work'].children.push('extraC3397');
FS['extraC3398'] = {
  name: 'Заготовка_4799.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4799,
};
FS['archive'].children.push('extraC3398');
FS['extraC3399'] = {
  name: 'Шаблон_4800.xlsx',
  icon: '📗',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4800,
};
FS['backup'].children.push('extraC3399');
FS['extraC3400'] = {
  name: 'Документ_4801.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4801,
};
FS['documents'].children.push('extraC3400');
FS['extraC3401'] = {
  name: 'Отчёт_4802.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4802,
};
FS['pictures'].children.push('extraC3401');
FS['extraC3402'] = {
  name: 'Заметка_4803.html',
  icon: '🌐',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4803,
};
FS['music'].children.push('extraC3402');
FS['extraC3403'] = {
  name: 'Проект_4804.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4804,
};
FS['downloads'].children.push('extraC3403');
FS['extraC3404'] = {
  name: 'Презентация_4805.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4805,
};
FS['videos'].children.push('extraC3404');
FS['extraC3405'] = {
  name: 'Таблица_4806.md',
  icon: '📝',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4806,
};
FS['projects'].children.push('extraC3405');
FS['extraC3406'] = {
  name: 'Фото_4807.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4807,
};
FS['school'].children.push('extraC3406');
FS['extraC3407'] = {
  name: 'Рисунок_4808.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4808,
};
FS['work'].children.push('extraC3407');
FS['extraC3408'] = {
  name: 'Трек_4809.txt',
  icon: '📝',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4809,
};
FS['archive'].children.push('extraC3408');
FS['extraC3409'] = {
  name: 'Видео_4810.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4810,
};
FS['backup'].children.push('extraC3409');
FS['extraC3410'] = {
  name: 'Архив_4811.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4811,
};
FS['documents'].children.push('extraC3410');
FS['extraC3411'] = {
  name: 'Программа_4812.mp3',
  icon: '🎵',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4812,
};
FS['pictures'].children.push('extraC3411');
FS['extraC3412'] = {
  name: 'Инструкция_4813.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4813,
};
FS['music'].children.push('extraC3412');
FS['extraC3413'] = {
  name: 'Список_4814.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4814,
};
FS['downloads'].children.push('extraC3413');
FS['extraC3414'] = {
  name: 'Черновик_4815.docx',
  icon: '📘',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4815,
};
FS['videos'].children.push('extraC3414');
FS['extraC3415'] = {
  name: 'Финал_4816.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4816,
};
FS['projects'].children.push('extraC3415');
FS['extraC3416'] = {
  name: 'Копия_4817.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4817,
};
FS['school'].children.push('extraC3416');
FS['extraC3417'] = {
  name: 'Резерв_4818.css',
  icon: '🎨',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4818,
};
FS['work'].children.push('extraC3417');
FS['extraC3418'] = {
  name: 'Материал_4819.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4819,
};
FS['archive'].children.push('extraC3418');
FS['extraC3419'] = {
  name: 'Запись_4820.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4820,
};
FS['backup'].children.push('extraC3419');
FS['extraC3420'] = {
  name: 'Данные_4821.zip',
  icon: '🗜️',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4821,
};
FS['documents'].children.push('extraC3420');
FS['extraC3421'] = {
  name: 'Файл_4822.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4822,
};
FS['pictures'].children.push('extraC3421');
FS['extraC3422'] = {
  name: 'Элемент_4823.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4823,
};
FS['music'].children.push('extraC3422');
FS['extraC3423'] = {
  name: 'Заготовка_4824.pptx',
  icon: '📊',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4824,
};
FS['downloads'].children.push('extraC3423');
FS['extraC3424'] = {
  name: 'Шаблон_4825.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4825,
};
FS['videos'].children.push('extraC3424');
FS['extraC3425'] = {
  name: 'Документ_4826.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4826,
};
FS['projects'].children.push('extraC3425');
FS['extraC3426'] = {
  name: 'Отчёт_4827.png',
  icon: '🖼️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4827,
};
FS['school'].children.push('extraC3426');
FS['extraC3427'] = {
  name: 'Заметка_4828.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4828,
};
FS['work'].children.push('extraC3427');
FS['extraC3428'] = {
  name: 'Проект_4829.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4829,
};
FS['archive'].children.push('extraC3428');
FS['extraC3429'] = {
  name: 'Презентация_4830.pdf',
  icon: '📕',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4830,
};
FS['backup'].children.push('extraC3429');
FS['extraC3430'] = {
  name: 'Таблица_4831.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4831,
};
FS['documents'].children.push('extraC3430');
FS['extraC3431'] = {
  name: 'Фото_4832.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4832,
};
FS['pictures'].children.push('extraC3431');
FS['extraC3432'] = {
  name: 'Рисунок_4833.js',
  icon: '💻',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4833,
};
FS['music'].children.push('extraC3432');
FS['extraC3433'] = {
  name: 'Трек_4834.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4834,
};
FS['downloads'].children.push('extraC3433');
FS['extraC3434'] = {
  name: 'Видео_4835.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4835,
};
FS['videos'].children.push('extraC3434');
FS['extraC3435'] = {
  name: 'Архив_4836.py',
  icon: '🐍',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4836,
};
FS['projects'].children.push('extraC3435');
FS['extraC3436'] = {
  name: 'Программа_4837.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4837,
};
FS['school'].children.push('extraC3436');
FS['extraC3437'] = {
  name: 'Инструкция_4838.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4838,
};
FS['work'].children.push('extraC3437');
FS['extraC3438'] = {
  name: 'Список_4839.exe',
  icon: '💿',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4839,
};
FS['archive'].children.push('extraC3438');
FS['extraC3439'] = {
  name: 'Черновик_4840.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4840,
};
FS['backup'].children.push('extraC3439');
FS['extraC3440'] = {
  name: 'Финал_4841.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4841,
};
FS['documents'].children.push('extraC3440');
FS['extraC3441'] = {
  name: 'Копия_4842.jpg',
  icon: '🖼️',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4842,
};
FS['pictures'].children.push('extraC3441');
FS['extraC3442'] = {
  name: 'Резерв_4843.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4843,
};
FS['music'].children.push('extraC3442');
FS['extraC3443'] = {
  name: 'Материал_4844.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4844,
};
FS['downloads'].children.push('extraC3443');
FS['extraC3444'] = {
  name: 'Запись_4845.mp4',
  icon: '🎬',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4845,
};
FS['videos'].children.push('extraC3444');
FS['extraC3445'] = {
  name: 'Данные_4846.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4846,
};
FS['projects'].children.push('extraC3445');
FS['extraC3446'] = {
  name: 'Файл_4847.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4847,
};
FS['school'].children.push('extraC3446');
FS['extraC3447'] = {
  name: 'Элемент_4848.xlsx',
  icon: '📗',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4848,
};
FS['work'].children.push('extraC3447');
FS['extraC3448'] = {
  name: 'Заготовка_4849.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4849,
};
FS['archive'].children.push('extraC3448');
FS['extraC3449'] = {
  name: 'Шаблон_4850.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4850,
};
FS['backup'].children.push('extraC3449');
FS['extraC3450'] = {
  name: 'Документ_4851.html',
  icon: '🌐',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4851,
};
FS['documents'].children.push('extraC3450');
FS['extraC3451'] = {
  name: 'Отчёт_4852.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4852,
};
FS['pictures'].children.push('extraC3451');
FS['extraC3452'] = {
  name: 'Заметка_4853.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4853,
};
FS['music'].children.push('extraC3452');
FS['extraC3453'] = {
  name: 'Проект_4854.md',
  icon: '📝',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4854,
};
FS['downloads'].children.push('extraC3453');
FS['extraC3454'] = {
  name: 'Презентация_4855.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4855,
};
FS['videos'].children.push('extraC3454');
FS['extraC3455'] = {
  name: 'Таблица_4856.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4856,
};
FS['projects'].children.push('extraC3455');
FS['extraC3456'] = {
  name: 'Фото_4857.txt',
  icon: '📝',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4857,
};
FS['school'].children.push('extraC3456');
FS['extraC3457'] = {
  name: 'Рисунок_4858.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4858,
};
FS['work'].children.push('extraC3457');
FS['extraC3458'] = {
  name: 'Трек_4859.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4859,
};
FS['archive'].children.push('extraC3458');
FS['extraC3459'] = {
  name: 'Видео_4860.mp3',
  icon: '🎵',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4860,
};
FS['backup'].children.push('extraC3459');
FS['extraC3460'] = {
  name: 'Архив_4861.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4861,
};
FS['documents'].children.push('extraC3460');
FS['extraC3461'] = {
  name: 'Программа_4862.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4862,
};
FS['pictures'].children.push('extraC3461');
FS['extraC3462'] = {
  name: 'Инструкция_4863.docx',
  icon: '📘',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4863,
};
FS['music'].children.push('extraC3462');
FS['extraC3463'] = {
  name: 'Список_4864.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4864,
};
FS['downloads'].children.push('extraC3463');
FS['extraC3464'] = {
  name: 'Черновик_4865.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4865,
};
FS['videos'].children.push('extraC3464');
FS['extraC3465'] = {
  name: 'Финал_4866.css',
  icon: '🎨',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4866,
};
FS['projects'].children.push('extraC3465');
FS['extraC3466'] = {
  name: 'Копия_4867.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4867,
};
FS['school'].children.push('extraC3466');
FS['extraC3467'] = {
  name: 'Резерв_4868.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4868,
};
FS['work'].children.push('extraC3467');
FS['extraC3468'] = {
  name: 'Материал_4869.zip',
  icon: '🗜️',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4869,
};
FS['archive'].children.push('extraC3468');
FS['extraC3469'] = {
  name: 'Запись_4870.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4870,
};
FS['backup'].children.push('extraC3469');
FS['extraC3470'] = {
  name: 'Данные_4871.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4871,
};
FS['documents'].children.push('extraC3470');
FS['extraC3471'] = {
  name: 'Файл_4872.pptx',
  icon: '📊',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4872,
};
FS['pictures'].children.push('extraC3471');
FS['extraC3472'] = {
  name: 'Элемент_4873.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4873,
};
FS['music'].children.push('extraC3472');
FS['extraC3473'] = {
  name: 'Заготовка_4874.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4874,
};
FS['downloads'].children.push('extraC3473');
FS['extraC3474'] = {
  name: 'Шаблон_4875.png',
  icon: '🖼️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4875,
};
FS['videos'].children.push('extraC3474');
FS['extraC3475'] = {
  name: 'Документ_4876.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4876,
};
FS['projects'].children.push('extraC3475');
FS['extraC3476'] = {
  name: 'Отчёт_4877.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4877,
};
FS['school'].children.push('extraC3476');
FS['extraC3477'] = {
  name: 'Заметка_4878.pdf',
  icon: '📕',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4878,
};
FS['work'].children.push('extraC3477');
FS['extraC3478'] = {
  name: 'Проект_4879.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4879,
};
FS['archive'].children.push('extraC3478');
FS['extraC3479'] = {
  name: 'Презентация_4880.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4880,
};
FS['backup'].children.push('extraC3479');
FS['extraC3480'] = {
  name: 'Таблица_4881.js',
  icon: '💻',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4881,
};
FS['documents'].children.push('extraC3480');
FS['extraC3481'] = {
  name: 'Фото_4882.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4882,
};
FS['pictures'].children.push('extraC3481');
FS['extraC3482'] = {
  name: 'Рисунок_4883.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4883,
};
FS['music'].children.push('extraC3482');
FS['extraC3483'] = {
  name: 'Трек_4884.py',
  icon: '🐍',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4884,
};
FS['downloads'].children.push('extraC3483');
FS['extraC3484'] = {
  name: 'Видео_4885.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4885,
};
FS['videos'].children.push('extraC3484');
FS['extraC3485'] = {
  name: 'Архив_4886.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4886,
};
FS['projects'].children.push('extraC3485');
FS['extraC3486'] = {
  name: 'Программа_4887.exe',
  icon: '💿',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4887,
};
FS['school'].children.push('extraC3486');
FS['extraC3487'] = {
  name: 'Инструкция_4888.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4888,
};
FS['work'].children.push('extraC3487');
FS['extraC3488'] = {
  name: 'Список_4889.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4889,
};
FS['archive'].children.push('extraC3488');
FS['extraC3489'] = {
  name: 'Черновик_4890.jpg',
  icon: '🖼️',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4890,
};
FS['backup'].children.push('extraC3489');
FS['extraC3490'] = {
  name: 'Финал_4891.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4891,
};
FS['documents'].children.push('extraC3490');
FS['extraC3491'] = {
  name: 'Копия_4892.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4892,
};
FS['pictures'].children.push('extraC3491');
FS['extraC3492'] = {
  name: 'Резерв_4893.mp4',
  icon: '🎬',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4893,
};
FS['music'].children.push('extraC3492');
FS['extraC3493'] = {
  name: 'Материал_4894.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4894,
};
FS['downloads'].children.push('extraC3493');
FS['extraC3494'] = {
  name: 'Запись_4895.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4895,
};
FS['videos'].children.push('extraC3494');
FS['extraC3495'] = {
  name: 'Данные_4896.xlsx',
  icon: '📗',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4896,
};
FS['projects'].children.push('extraC3495');
FS['extraC3496'] = {
  name: 'Файл_4897.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4897,
};
FS['school'].children.push('extraC3496');
FS['extraC3497'] = {
  name: 'Элемент_4898.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4898,
};
FS['work'].children.push('extraC3497');
FS['extraC3498'] = {
  name: 'Заготовка_4899.html',
  icon: '🌐',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4899,
};
FS['archive'].children.push('extraC3498');
FS['extraC3499'] = {
  name: 'Шаблон_4900.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4900,
};
FS['backup'].children.push('extraC3499');
FS['extraC3500'] = {
  name: 'Документ_4901.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4901,
};
FS['documents'].children.push('extraC3500');
FS['extraC3501'] = {
  name: 'Отчёт_4902.md',
  icon: '📝',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4902,
};
FS['pictures'].children.push('extraC3501');
FS['extraC3502'] = {
  name: 'Заметка_4903.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4903,
};
FS['music'].children.push('extraC3502');
FS['extraC3503'] = {
  name: 'Проект_4904.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4904,
};
FS['downloads'].children.push('extraC3503');
FS['extraC3504'] = {
  name: 'Презентация_4905.txt',
  icon: '📝',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4905,
};
FS['videos'].children.push('extraC3504');
FS['extraC3505'] = {
  name: 'Таблица_4906.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4906,
};
FS['projects'].children.push('extraC3505');
FS['extraC3506'] = {
  name: 'Фото_4907.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4907,
};
FS['school'].children.push('extraC3506');
FS['extraC3507'] = {
  name: 'Рисунок_4908.mp3',
  icon: '🎵',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4908,
};
FS['work'].children.push('extraC3507');
FS['extraC3508'] = {
  name: 'Трек_4909.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4909,
};
FS['archive'].children.push('extraC3508');
FS['extraC3509'] = {
  name: 'Видео_4910.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 4910,
};
FS['backup'].children.push('extraC3509');
FS['extraC3510'] = {
  name: 'Архив_4911.docx',
  icon: '📘',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 4911,
};
FS['documents'].children.push('extraC3510');
FS['extraC3511'] = {
  name: 'Программа_4912.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 4912,
};
FS['pictures'].children.push('extraC3511');
FS['extraC3512'] = {
  name: 'Инструкция_4913.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 4913,
};
FS['music'].children.push('extraC3512');
FS['extraC3513'] = {
  name: 'Список_4914.css',
  icon: '🎨',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 4914,
};
FS['downloads'].children.push('extraC3513');
FS['extraC3514'] = {
  name: 'Черновик_4915.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 4915,
};
FS['videos'].children.push('extraC3514');
FS['extraC3515'] = {
  name: 'Финал_4916.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 4916,
};
FS['projects'].children.push('extraC3515');
FS['extraC3516'] = {
  name: 'Копия_4917.zip',
  icon: '🗜️',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 4917,
};
FS['school'].children.push('extraC3516');
FS['extraC3517'] = {
  name: 'Резерв_4918.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 4918,
};
FS['work'].children.push('extraC3517');
FS['extraC3518'] = {
  name: 'Материал_4919.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 4919,
};
FS['archive'].children.push('extraC3518');
FS['extraC3519'] = {
  name: 'Запись_4920.pptx',
  icon: '📊',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 4920,
};
FS['backup'].children.push('extraC3519');
FS['extraC3520'] = {
  name: 'Данные_4921.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 4921,
};
FS['documents'].children.push('extraC3520');
FS['extraC3521'] = {
  name: 'Файл_4922.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 4922,
};
FS['pictures'].children.push('extraC3521');
FS['extraC3522'] = {
  name: 'Элемент_4923.png',
  icon: '🖼️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 4923,
};
FS['music'].children.push('extraC3522');
FS['extraC3523'] = {
  name: 'Заготовка_4924.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 4924,
};
FS['downloads'].children.push('extraC3523');
FS['extraC3524'] = {
  name: 'Шаблон_4925.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 4925,
};
FS['videos'].children.push('extraC3524');
FS['extraC3525'] = {
  name: 'Документ_4926.pdf',
  icon: '📕',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 4926,
};
FS['projects'].children.push('extraC3525');
FS['extraC3526'] = {
  name: 'Отчёт_4927.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 4927,
};
FS['school'].children.push('extraC3526');
FS['extraC3527'] = {
  name: 'Заметка_4928.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 4928,
};
FS['work'].children.push('extraC3527');
FS['extraC3528'] = {
  name: 'Проект_4929.js',
  icon: '💻',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 4929,
};
FS['archive'].children.push('extraC3528');
FS['extraC3529'] = {
  name: 'Презентация_4930.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 4930,
};
FS['backup'].children.push('extraC3529');
FS['extraC3530'] = {
  name: 'Таблица_4931.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 4931,
};
FS['documents'].children.push('extraC3530');
FS['extraC3531'] = {
  name: 'Фото_4932.py',
  icon: '🐍',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 4932,
};
FS['pictures'].children.push('extraC3531');
FS['extraC3532'] = {
  name: 'Рисунок_4933.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 4933,
};
FS['music'].children.push('extraC3532');
FS['extraC3533'] = {
  name: 'Трек_4934.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 4934,
};
FS['downloads'].children.push('extraC3533');
FS['extraC3534'] = {
  name: 'Видео_4935.exe',
  icon: '💿',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 4935,
};
FS['videos'].children.push('extraC3534');
FS['extraC3535'] = {
  name: 'Архив_4936.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 4936,
};
FS['projects'].children.push('extraC3535');
FS['extraC3536'] = {
  name: 'Программа_4937.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 4937,
};
FS['school'].children.push('extraC3536');
FS['extraC3537'] = {
  name: 'Инструкция_4938.jpg',
  icon: '🖼️',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 4938,
};
FS['work'].children.push('extraC3537');
FS['extraC3538'] = {
  name: 'Список_4939.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 4939,
};
FS['archive'].children.push('extraC3538');
FS['extraC3539'] = {
  name: 'Черновик_4940.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 4940,
};
FS['backup'].children.push('extraC3539');
FS['extraC3540'] = {
  name: 'Финал_4941.mp4',
  icon: '🎬',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 4941,
};
FS['documents'].children.push('extraC3540');
FS['extraC3541'] = {
  name: 'Копия_4942.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 4942,
};
FS['pictures'].children.push('extraC3541');
FS['extraC3542'] = {
  name: 'Резерв_4943.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 4943,
};
FS['music'].children.push('extraC3542');
FS['extraC3543'] = {
  name: 'Материал_4944.xlsx',
  icon: '📗',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 4944,
};
FS['downloads'].children.push('extraC3543');
FS['extraC3544'] = {
  name: 'Запись_4945.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 4945,
};
FS['videos'].children.push('extraC3544');
FS['extraC3545'] = {
  name: 'Данные_4946.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 4946,
};
FS['projects'].children.push('extraC3545');
FS['extraC3546'] = {
  name: 'Файл_4947.html',
  icon: '🌐',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 4947,
};
FS['school'].children.push('extraC3546');
FS['extraC3547'] = {
  name: 'Элемент_4948.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 4948,
};
FS['work'].children.push('extraC3547');
FS['extraC3548'] = {
  name: 'Заготовка_4949.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 4949,
};
FS['archive'].children.push('extraC3548');
FS['extraC3549'] = {
  name: 'Шаблон_4950.md',
  icon: '📝',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 4950,
};
FS['backup'].children.push('extraC3549');
FS['extraC3550'] = {
  name: 'Документ_4951.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 4951,
};
FS['documents'].children.push('extraC3550');
FS['extraC3551'] = {
  name: 'Отчёт_4952.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 4952,
};
FS['pictures'].children.push('extraC3551');
FS['extraC3552'] = {
  name: 'Заметка_4953.txt',
  icon: '📝',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 4953,
};
FS['music'].children.push('extraC3552');
FS['extraC3553'] = {
  name: 'Проект_4954.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 4954,
};
FS['downloads'].children.push('extraC3553');
FS['extraC3554'] = {
  name: 'Презентация_4955.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 4955,
};
FS['videos'].children.push('extraC3554');
FS['extraC3555'] = {
  name: 'Таблица_4956.mp3',
  icon: '🎵',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 4956,
};
FS['projects'].children.push('extraC3555');
FS['extraC3556'] = {
  name: 'Фото_4957.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 4957,
};
FS['school'].children.push('extraC3556');
FS['extraC3557'] = {
  name: 'Рисунок_4958.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 4958,
};
FS['work'].children.push('extraC3557');
FS['extraC3558'] = {
  name: 'Трек_4959.docx',
  icon: '📘',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 4959,
};
FS['archive'].children.push('extraC3558');
FS['extraC3559'] = {
  name: 'Видео_4960.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 4960,
};
FS['backup'].children.push('extraC3559');
FS['extraC3560'] = {
  name: 'Архив_4961.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 4961,
};
FS['documents'].children.push('extraC3560');
FS['extraC3561'] = {
  name: 'Программа_4962.css',
  icon: '🎨',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 4962,
};
FS['pictures'].children.push('extraC3561');
FS['extraC3562'] = {
  name: 'Инструкция_4963.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 4963,
};
FS['music'].children.push('extraC3562');
FS['extraC3563'] = {
  name: 'Список_4964.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 4964,
};
FS['downloads'].children.push('extraC3563');
FS['extraC3564'] = {
  name: 'Черновик_4965.zip',
  icon: '🗜️',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 4965,
};
FS['videos'].children.push('extraC3564');
FS['extraC3565'] = {
  name: 'Финал_4966.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 4966,
};
FS['projects'].children.push('extraC3565');
FS['extraC3566'] = {
  name: 'Копия_4967.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 4967,
};
FS['school'].children.push('extraC3566');
FS['extraC3567'] = {
  name: 'Резерв_4968.pptx',
  icon: '📊',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 4968,
};
FS['work'].children.push('extraC3567');
FS['extraC3568'] = {
  name: 'Материал_4969.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 4969,
};
FS['archive'].children.push('extraC3568');
FS['extraC3569'] = {
  name: 'Запись_4970.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 4970,
};
FS['backup'].children.push('extraC3569');
FS['extraC3570'] = {
  name: 'Данные_4971.png',
  icon: '🖼️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 4971,
};
FS['documents'].children.push('extraC3570');
FS['extraC3571'] = {
  name: 'Файл_4972.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 4972,
};
FS['pictures'].children.push('extraC3571');
FS['extraC3572'] = {
  name: 'Элемент_4973.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 4973,
};
FS['music'].children.push('extraC3572');
FS['extraC3573'] = {
  name: 'Заготовка_4974.pdf',
  icon: '📕',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 4974,
};
FS['downloads'].children.push('extraC3573');
FS['extraC3574'] = {
  name: 'Шаблон_4975.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 4975,
};
FS['videos'].children.push('extraC3574');
FS['extraC3575'] = {
  name: 'Документ_4976.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 4976,
};
FS['projects'].children.push('extraC3575');
FS['extraC3576'] = {
  name: 'Отчёт_4977.js',
  icon: '💻',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 4977,
};
FS['school'].children.push('extraC3576');
FS['extraC3577'] = {
  name: 'Заметка_4978.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 4978,
};
FS['work'].children.push('extraC3577');
FS['extraC3578'] = {
  name: 'Проект_4979.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 4979,
};
FS['archive'].children.push('extraC3578');
FS['extraC3579'] = {
  name: 'Презентация_4980.py',
  icon: '🐍',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 4980,
};
FS['backup'].children.push('extraC3579');
FS['extraC3580'] = {
  name: 'Таблица_4981.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 4981,
};
FS['documents'].children.push('extraC3580');
FS['extraC3581'] = {
  name: 'Фото_4982.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 4982,
};
FS['pictures'].children.push('extraC3581');
FS['extraC3582'] = {
  name: 'Рисунок_4983.exe',
  icon: '💿',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 4983,
};
FS['music'].children.push('extraC3582');
FS['extraC3583'] = {
  name: 'Трек_4984.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 4984,
};
FS['downloads'].children.push('extraC3583');
FS['extraC3584'] = {
  name: 'Видео_4985.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 4985,
};
FS['videos'].children.push('extraC3584');
FS['extraC3585'] = {
  name: 'Архив_4986.jpg',
  icon: '🖼️',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 4986,
};
FS['projects'].children.push('extraC3585');
FS['extraC3586'] = {
  name: 'Программа_4987.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 4987,
};
FS['school'].children.push('extraC3586');
FS['extraC3587'] = {
  name: 'Инструкция_4988.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 4988,
};
FS['work'].children.push('extraC3587');
FS['extraC3588'] = {
  name: 'Список_4989.mp4',
  icon: '🎬',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 4989,
};
FS['archive'].children.push('extraC3588');
FS['extraC3589'] = {
  name: 'Черновик_4990.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 4990,
};
FS['backup'].children.push('extraC3589');
FS['extraC3590'] = {
  name: 'Финал_4991.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 4991,
};
FS['documents'].children.push('extraC3590');
FS['extraC3591'] = {
  name: 'Копия_4992.xlsx',
  icon: '📗',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 4992,
};
FS['pictures'].children.push('extraC3591');
FS['extraC3592'] = {
  name: 'Резерв_4993.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 4993,
};
FS['music'].children.push('extraC3592');
FS['extraC3593'] = {
  name: 'Материал_4994.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 4994,
};
FS['downloads'].children.push('extraC3593');
FS['extraC3594'] = {
  name: 'Запись_4995.html',
  icon: '🌐',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 4995,
};
FS['videos'].children.push('extraC3594');
FS['extraC3595'] = {
  name: 'Данные_4996.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 4996,
};
FS['projects'].children.push('extraC3595');
FS['extraC3596'] = {
  name: 'Файл_4997.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 4997,
};
FS['school'].children.push('extraC3596');
FS['extraC3597'] = {
  name: 'Элемент_4998.md',
  icon: '📝',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 4998,
};
FS['work'].children.push('extraC3597');
FS['extraC3598'] = {
  name: 'Заготовка_4999.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 4999,
};
FS['archive'].children.push('extraC3598');
FS['extraC3599'] = {
  name: 'Шаблон_5000.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 5000,
};
FS['backup'].children.push('extraC3599');
FS['extraC3600'] = {
  name: 'Документ_5001.txt',
  icon: '📝',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 5001,
};
FS['documents'].children.push('extraC3600');
FS['extraC3601'] = {
  name: 'Отчёт_5002.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 5002,
};
FS['pictures'].children.push('extraC3601');
FS['extraC3602'] = {
  name: 'Заметка_5003.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 5003,
};
FS['music'].children.push('extraC3602');
FS['extraC3603'] = {
  name: 'Проект_5004.mp3',
  icon: '🎵',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 5004,
};
FS['downloads'].children.push('extraC3603');
FS['extraC3604'] = {
  name: 'Презентация_5005.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 5005,
};
FS['videos'].children.push('extraC3604');
FS['extraC3605'] = {
  name: 'Таблица_5006.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 5006,
};
FS['projects'].children.push('extraC3605');
FS['extraC3606'] = {
  name: 'Фото_5007.docx',
  icon: '📘',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 5007,
};
FS['school'].children.push('extraC3606');
FS['extraC3607'] = {
  name: 'Рисунок_5008.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 5008,
};
FS['work'].children.push('extraC3607');
FS['extraC3608'] = {
  name: 'Трек_5009.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 5009,
};
FS['archive'].children.push('extraC3608');
FS['extraC3609'] = {
  name: 'Видео_5010.css',
  icon: '🎨',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 5010,
};
FS['backup'].children.push('extraC3609');
FS['extraC3610'] = {
  name: 'Архив_5011.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 5011,
};
FS['documents'].children.push('extraC3610');
FS['extraC3611'] = {
  name: 'Программа_5012.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 5012,
};
FS['pictures'].children.push('extraC3611');
FS['extraC3612'] = {
  name: 'Инструкция_5013.zip',
  icon: '🗜️',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 5013,
};
FS['music'].children.push('extraC3612');
FS['extraC3613'] = {
  name: 'Список_5014.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 5014,
};
FS['downloads'].children.push('extraC3613');
FS['extraC3614'] = {
  name: 'Черновик_5015.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 5015,
};
FS['videos'].children.push('extraC3614');
FS['extraC3615'] = {
  name: 'Финал_5016.pptx',
  icon: '📊',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 5016,
};
FS['projects'].children.push('extraC3615');
FS['extraC3616'] = {
  name: 'Копия_5017.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 5017,
};
FS['school'].children.push('extraC3616');
FS['extraC3617'] = {
  name: 'Резерв_5018.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 5018,
};
FS['work'].children.push('extraC3617');
FS['extraC3618'] = {
  name: 'Материал_5019.png',
  icon: '🖼️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 5019,
};
FS['archive'].children.push('extraC3618');
FS['extraC3619'] = {
  name: 'Запись_5020.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 5020,
};
FS['backup'].children.push('extraC3619');
FS['extraC3620'] = {
  name: 'Данные_5021.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 5021,
};
FS['documents'].children.push('extraC3620');
FS['extraC3621'] = {
  name: 'Файл_5022.pdf',
  icon: '📕',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 5022,
};
FS['pictures'].children.push('extraC3621');
FS['extraC3622'] = {
  name: 'Элемент_5023.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 5023,
};
FS['music'].children.push('extraC3622');
FS['extraC3623'] = {
  name: 'Заготовка_5024.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 5024,
};
FS['downloads'].children.push('extraC3623');
FS['extraC3624'] = {
  name: 'Шаблон_5025.js',
  icon: '💻',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 5025,
};
FS['videos'].children.push('extraC3624');
FS['extraC3625'] = {
  name: 'Документ_5026.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 5026,
};
FS['projects'].children.push('extraC3625');
FS['extraC3626'] = {
  name: 'Отчёт_5027.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 5027,
};
FS['school'].children.push('extraC3626');
FS['extraC3627'] = {
  name: 'Заметка_5028.py',
  icon: '🐍',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 5028,
};
FS['work'].children.push('extraC3627');
FS['extraC3628'] = {
  name: 'Проект_5029.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 5029,
};
FS['archive'].children.push('extraC3628');
FS['extraC3629'] = {
  name: 'Презентация_5030.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 5030,
};
FS['backup'].children.push('extraC3629');
FS['extraC3630'] = {
  name: 'Таблица_5031.exe',
  icon: '💿',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 5031,
};
FS['documents'].children.push('extraC3630');
FS['extraC3631'] = {
  name: 'Фото_5032.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 5032,
};
FS['pictures'].children.push('extraC3631');
FS['extraC3632'] = {
  name: 'Рисунок_5033.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 5033,
};
FS['music'].children.push('extraC3632');
FS['extraC3633'] = {
  name: 'Трек_5034.jpg',
  icon: '🖼️',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 5034,
};
FS['downloads'].children.push('extraC3633');
FS['extraC3634'] = {
  name: 'Видео_5035.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 5035,
};
FS['videos'].children.push('extraC3634');
FS['extraC3635'] = {
  name: 'Архив_5036.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 5036,
};
FS['projects'].children.push('extraC3635');
FS['extraC3636'] = {
  name: 'Программа_5037.mp4',
  icon: '🎬',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 5037,
};
FS['school'].children.push('extraC3636');
FS['extraC3637'] = {
  name: 'Инструкция_5038.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 5038,
};
FS['work'].children.push('extraC3637');
FS['extraC3638'] = {
  name: 'Список_5039.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 5039,
};
FS['archive'].children.push('extraC3638');
FS['extraC3639'] = {
  name: 'Черновик_5040.xlsx',
  icon: '📗',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 5040,
};
FS['backup'].children.push('extraC3639');
FS['extraC3640'] = {
  name: 'Финал_5041.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 5041,
};
FS['documents'].children.push('extraC3640');
FS['extraC3641'] = {
  name: 'Копия_5042.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 5042,
};
FS['pictures'].children.push('extraC3641');
FS['extraC3642'] = {
  name: 'Резерв_5043.html',
  icon: '🌐',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 5043,
};
FS['music'].children.push('extraC3642');
FS['extraC3643'] = {
  name: 'Материал_5044.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 5044,
};
FS['downloads'].children.push('extraC3643');
FS['extraC3644'] = {
  name: 'Запись_5045.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 5045,
};
FS['videos'].children.push('extraC3644');
FS['extraC3645'] = {
  name: 'Данные_5046.md',
  icon: '📝',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 5046,
};
FS['projects'].children.push('extraC3645');
FS['extraC3646'] = {
  name: 'Файл_5047.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 5047,
};
FS['school'].children.push('extraC3646');
FS['extraC3647'] = {
  name: 'Элемент_5048.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 5048,
};
FS['work'].children.push('extraC3647');
FS['extraC3648'] = {
  name: 'Заготовка_5049.txt',
  icon: '📝',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 5049,
};
FS['archive'].children.push('extraC3648');
FS['extraC3649'] = {
  name: 'Шаблон_5050.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 5050,
};
FS['backup'].children.push('extraC3649');
FS['extraC3650'] = {
  name: 'Документ_5051.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 5051,
};
FS['documents'].children.push('extraC3650');
FS['extraC3651'] = {
  name: 'Отчёт_5052.mp3',
  icon: '🎵',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 5052,
};
FS['pictures'].children.push('extraC3651');
FS['extraC3652'] = {
  name: 'Заметка_5053.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 5053,
};
FS['music'].children.push('extraC3652');
FS['extraC3653'] = {
  name: 'Проект_5054.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 5054,
};
FS['downloads'].children.push('extraC3653');
FS['extraC3654'] = {
  name: 'Презентация_5055.docx',
  icon: '📘',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 5055,
};
FS['videos'].children.push('extraC3654');
FS['extraC3655'] = {
  name: 'Таблица_5056.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 5056,
};
FS['projects'].children.push('extraC3655');
FS['extraC3656'] = {
  name: 'Фото_5057.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 5057,
};
FS['school'].children.push('extraC3656');
FS['extraC3657'] = {
  name: 'Рисунок_5058.css',
  icon: '🎨',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 5058,
};
FS['work'].children.push('extraC3657');
FS['extraC3658'] = {
  name: 'Трек_5059.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 5059,
};
FS['archive'].children.push('extraC3658');
FS['extraC3659'] = {
  name: 'Видео_5060.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 5060,
};
FS['backup'].children.push('extraC3659');
FS['extraC3660'] = {
  name: 'Архив_5061.zip',
  icon: '🗜️',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 5061,
};
FS['documents'].children.push('extraC3660');
FS['extraC3661'] = {
  name: 'Программа_5062.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 5062,
};
FS['pictures'].children.push('extraC3661');
FS['extraC3662'] = {
  name: 'Инструкция_5063.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 5063,
};
FS['music'].children.push('extraC3662');
FS['extraC3663'] = {
  name: 'Список_5064.pptx',
  icon: '📊',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 5064,
};
FS['downloads'].children.push('extraC3663');
FS['extraC3664'] = {
  name: 'Черновик_5065.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 5065,
};
FS['videos'].children.push('extraC3664');
FS['extraC3665'] = {
  name: 'Финал_5066.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 5066,
};
FS['projects'].children.push('extraC3665');
FS['extraC3666'] = {
  name: 'Копия_5067.png',
  icon: '🖼️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 5067,
};
FS['school'].children.push('extraC3666');
FS['extraC3667'] = {
  name: 'Резерв_5068.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 5068,
};
FS['work'].children.push('extraC3667');
FS['extraC3668'] = {
  name: 'Материал_5069.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 5069,
};
FS['archive'].children.push('extraC3668');
FS['extraC3669'] = {
  name: 'Запись_5070.pdf',
  icon: '📕',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 5070,
};
FS['backup'].children.push('extraC3669');
FS['extraC3670'] = {
  name: 'Данные_5071.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 5071,
};
FS['documents'].children.push('extraC3670');
FS['extraC3671'] = {
  name: 'Файл_5072.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 5072,
};
FS['pictures'].children.push('extraC3671');
FS['extraC3672'] = {
  name: 'Элемент_5073.js',
  icon: '💻',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 5073,
};
FS['music'].children.push('extraC3672');
FS['extraC3673'] = {
  name: 'Заготовка_5074.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 5074,
};
FS['downloads'].children.push('extraC3673');
FS['extraC3674'] = {
  name: 'Шаблон_5075.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 5075,
};
FS['videos'].children.push('extraC3674');
FS['extraC3675'] = {
  name: 'Документ_5076.py',
  icon: '🐍',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 5076,
};
FS['projects'].children.push('extraC3675');
FS['extraC3676'] = {
  name: 'Отчёт_5077.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 5077,
};
FS['school'].children.push('extraC3676');
FS['extraC3677'] = {
  name: 'Заметка_5078.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 5078,
};
FS['work'].children.push('extraC3677');
FS['extraC3678'] = {
  name: 'Проект_5079.exe',
  icon: '💿',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 5079,
};
FS['archive'].children.push('extraC3678');
FS['extraC3679'] = {
  name: 'Презентация_5080.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 5080,
};
FS['backup'].children.push('extraC3679');
FS['extraC3680'] = {
  name: 'Таблица_5081.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 5081,
};
FS['documents'].children.push('extraC3680');
FS['extraC3681'] = {
  name: 'Фото_5082.jpg',
  icon: '🖼️',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 5082,
};
FS['pictures'].children.push('extraC3681');
FS['extraC3682'] = {
  name: 'Рисунок_5083.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 5083,
};
FS['music'].children.push('extraC3682');
FS['extraC3683'] = {
  name: 'Трек_5084.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 5084,
};
FS['downloads'].children.push('extraC3683');
FS['extraC3684'] = {
  name: 'Видео_5085.mp4',
  icon: '🎬',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 5085,
};
FS['videos'].children.push('extraC3684');
FS['extraC3685'] = {
  name: 'Архив_5086.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 5086,
};
FS['projects'].children.push('extraC3685');
FS['extraC3686'] = {
  name: 'Программа_5087.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 5087,
};
FS['school'].children.push('extraC3686');
FS['extraC3687'] = {
  name: 'Инструкция_5088.xlsx',
  icon: '📗',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 5088,
};
FS['work'].children.push('extraC3687');
FS['extraC3688'] = {
  name: 'Список_5089.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 5089,
};
FS['archive'].children.push('extraC3688');
FS['extraC3689'] = {
  name: 'Черновик_5090.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 5090,
};
FS['backup'].children.push('extraC3689');
FS['extraC3690'] = {
  name: 'Финал_5091.html',
  icon: '🌐',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 5091,
};
FS['documents'].children.push('extraC3690');
FS['extraC3691'] = {
  name: 'Копия_5092.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 5092,
};
FS['pictures'].children.push('extraC3691');
FS['extraC3692'] = {
  name: 'Резерв_5093.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 5093,
};
FS['music'].children.push('extraC3692');
FS['extraC3693'] = {
  name: 'Материал_5094.md',
  icon: '📝',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 5094,
};
FS['downloads'].children.push('extraC3693');
FS['extraC3694'] = {
  name: 'Запись_5095.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 5095,
};
FS['videos'].children.push('extraC3694');
FS['extraC3695'] = {
  name: 'Данные_5096.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 5096,
};
FS['projects'].children.push('extraC3695');
FS['extraC3696'] = {
  name: 'Файл_5097.txt',
  icon: '📝',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 5097,
};
FS['school'].children.push('extraC3696');
FS['extraC3697'] = {
  name: 'Элемент_5098.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 5098,
};
FS['work'].children.push('extraC3697');
FS['extraC3698'] = {
  name: 'Заготовка_5099.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 5099,
};
FS['archive'].children.push('extraC3698');
FS['extraC3699'] = {
  name: 'Шаблон_5100.mp3',
  icon: '🎵',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 5100,
};
FS['backup'].children.push('extraC3699');
FS['extraC3700'] = {
  name: 'Документ_5101.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 5101,
};
FS['documents'].children.push('extraC3700');
FS['extraC3701'] = {
  name: 'Отчёт_5102.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 5102,
};
FS['pictures'].children.push('extraC3701');
FS['extraC3702'] = {
  name: 'Заметка_5103.docx',
  icon: '📘',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 5103,
};
FS['music'].children.push('extraC3702');
FS['extraC3703'] = {
  name: 'Проект_5104.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 5104,
};
FS['downloads'].children.push('extraC3703');
FS['extraC3704'] = {
  name: 'Презентация_5105.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 5105,
};
FS['videos'].children.push('extraC3704');
FS['extraC3705'] = {
  name: 'Таблица_5106.css',
  icon: '🎨',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 5106,
};
FS['projects'].children.push('extraC3705');
FS['extraC3706'] = {
  name: 'Фото_5107.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 5107,
};
FS['school'].children.push('extraC3706');
FS['extraC3707'] = {
  name: 'Рисунок_5108.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 5108,
};
FS['work'].children.push('extraC3707');
FS['extraC3708'] = {
  name: 'Трек_5109.zip',
  icon: '🗜️',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 5109,
};
FS['archive'].children.push('extraC3708');
FS['extraC3709'] = {
  name: 'Видео_5110.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 5110,
};
FS['backup'].children.push('extraC3709');
FS['extraC3710'] = {
  name: 'Архив_5111.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 5111,
};
FS['documents'].children.push('extraC3710');
FS['extraC3711'] = {
  name: 'Программа_5112.pptx',
  icon: '📊',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 5112,
};
FS['pictures'].children.push('extraC3711');
FS['extraC3712'] = {
  name: 'Инструкция_5113.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 5113,
};
FS['music'].children.push('extraC3712');
FS['extraC3713'] = {
  name: 'Список_5114.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 5114,
};
FS['downloads'].children.push('extraC3713');
FS['extraC3714'] = {
  name: 'Черновик_5115.png',
  icon: '🖼️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 5115,
};
FS['videos'].children.push('extraC3714');
FS['extraC3715'] = {
  name: 'Финал_5116.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 5116,
};
FS['projects'].children.push('extraC3715');
FS['extraC3716'] = {
  name: 'Копия_5117.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 5117,
};
FS['school'].children.push('extraC3716');
FS['extraC3717'] = {
  name: 'Резерв_5118.pdf',
  icon: '📕',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 5118,
};
FS['work'].children.push('extraC3717');
FS['extraC3718'] = {
  name: 'Материал_5119.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 5119,
};
FS['archive'].children.push('extraC3718');
FS['extraC3719'] = {
  name: 'Запись_5120.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 5120,
};
FS['backup'].children.push('extraC3719');
FS['extraC3720'] = {
  name: 'Данные_5121.js',
  icon: '💻',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 5121,
};
FS['documents'].children.push('extraC3720');
FS['extraC3721'] = {
  name: 'Файл_5122.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 5122,
};
FS['pictures'].children.push('extraC3721');
FS['extraC3722'] = {
  name: 'Элемент_5123.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 5123,
};
FS['music'].children.push('extraC3722');
FS['extraC3723'] = {
  name: 'Заготовка_5124.py',
  icon: '🐍',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 5124,
};
FS['downloads'].children.push('extraC3723');
FS['extraC3724'] = {
  name: 'Шаблон_5125.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 5125,
};
FS['videos'].children.push('extraC3724');
FS['extraC3725'] = {
  name: 'Документ_5126.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 5126,
};
FS['projects'].children.push('extraC3725');
FS['extraC3726'] = {
  name: 'Отчёт_5127.exe',
  icon: '💿',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 5127,
};
FS['school'].children.push('extraC3726');
FS['extraC3727'] = {
  name: 'Заметка_5128.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 5128,
};
FS['work'].children.push('extraC3727');
FS['extraC3728'] = {
  name: 'Проект_5129.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 5129,
};
FS['archive'].children.push('extraC3728');
FS['extraC3729'] = {
  name: 'Презентация_5130.jpg',
  icon: '🖼️',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 5130,
};
FS['backup'].children.push('extraC3729');
FS['extraC3730'] = {
  name: 'Таблица_5131.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 5131,
};
FS['documents'].children.push('extraC3730');
FS['extraC3731'] = {
  name: 'Фото_5132.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 5132,
};
FS['pictures'].children.push('extraC3731');
FS['extraC3732'] = {
  name: 'Рисунок_5133.mp4',
  icon: '🎬',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 5133,
};
FS['music'].children.push('extraC3732');
FS['extraC3733'] = {
  name: 'Трек_5134.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 5134,
};
FS['downloads'].children.push('extraC3733');
FS['extraC3734'] = {
  name: 'Видео_5135.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 5135,
};
FS['videos'].children.push('extraC3734');
FS['extraC3735'] = {
  name: 'Архив_5136.xlsx',
  icon: '📗',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 5136,
};
FS['projects'].children.push('extraC3735');
FS['extraC3736'] = {
  name: 'Программа_5137.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 5137,
};
FS['school'].children.push('extraC3736');
FS['extraC3737'] = {
  name: 'Инструкция_5138.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 5138,
};
FS['work'].children.push('extraC3737');
FS['extraC3738'] = {
  name: 'Список_5139.html',
  icon: '🌐',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 5139,
};
FS['archive'].children.push('extraC3738');
FS['extraC3739'] = {
  name: 'Черновик_5140.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 5140,
};
FS['backup'].children.push('extraC3739');
FS['extraC3740'] = {
  name: 'Финал_5141.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 5141,
};
FS['documents'].children.push('extraC3740');
FS['extraC3741'] = {
  name: 'Копия_5142.md',
  icon: '📝',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 5142,
};
FS['pictures'].children.push('extraC3741');
FS['extraC3742'] = {
  name: 'Резерв_5143.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 5143,
};
FS['music'].children.push('extraC3742');
FS['extraC3743'] = {
  name: 'Материал_5144.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 5144,
};
FS['downloads'].children.push('extraC3743');
FS['extraC3744'] = {
  name: 'Запись_5145.txt',
  icon: '📝',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 5145,
};
FS['videos'].children.push('extraC3744');
FS['extraC3745'] = {
  name: 'Данные_5146.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 5146,
};
FS['projects'].children.push('extraC3745');
FS['extraC3746'] = {
  name: 'Файл_5147.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 5147,
};
FS['school'].children.push('extraC3746');
FS['extraC3747'] = {
  name: 'Элемент_5148.mp3',
  icon: '🎵',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 5148,
};
FS['work'].children.push('extraC3747');
FS['extraC3748'] = {
  name: 'Заготовка_5149.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 5149,
};
FS['archive'].children.push('extraC3748');
FS['extraC3749'] = {
  name: 'Шаблон_5150.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 5150,
};
FS['backup'].children.push('extraC3749');
FS['extraC3750'] = {
  name: 'Документ_5151.docx',
  icon: '📘',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 5151,
};
FS['documents'].children.push('extraC3750');
FS['extraC3751'] = {
  name: 'Отчёт_5152.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 5152,
};
FS['pictures'].children.push('extraC3751');
FS['extraC3752'] = {
  name: 'Заметка_5153.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 5153,
};
FS['music'].children.push('extraC3752');
FS['extraC3753'] = {
  name: 'Проект_5154.css',
  icon: '🎨',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 5154,
};
FS['downloads'].children.push('extraC3753');
FS['extraC3754'] = {
  name: 'Презентация_5155.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 5155,
};
FS['videos'].children.push('extraC3754');
FS['extraC3755'] = {
  name: 'Таблица_5156.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 5156,
};
FS['projects'].children.push('extraC3755');
FS['extraC3756'] = {
  name: 'Фото_5157.zip',
  icon: '🗜️',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 5157,
};
FS['school'].children.push('extraC3756');
FS['extraC3757'] = {
  name: 'Рисунок_5158.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 5158,
};
FS['work'].children.push('extraC3757');
FS['extraC3758'] = {
  name: 'Трек_5159.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 5159,
};
FS['archive'].children.push('extraC3758');
FS['extraC3759'] = {
  name: 'Видео_5160.pptx',
  icon: '📊',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 5160,
};
FS['backup'].children.push('extraC3759');
FS['extraC3760'] = {
  name: 'Архив_5161.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 5161,
};
FS['documents'].children.push('extraC3760');
FS['extraC3761'] = {
  name: 'Программа_5162.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 5162,
};
FS['pictures'].children.push('extraC3761');
FS['extraC3762'] = {
  name: 'Инструкция_5163.png',
  icon: '🖼️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 5163,
};
FS['music'].children.push('extraC3762');
FS['extraC3763'] = {
  name: 'Список_5164.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 5164,
};
FS['downloads'].children.push('extraC3763');
FS['extraC3764'] = {
  name: 'Черновик_5165.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 5165,
};
FS['videos'].children.push('extraC3764');
FS['extraC3765'] = {
  name: 'Финал_5166.pdf',
  icon: '📕',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 5166,
};
FS['projects'].children.push('extraC3765');
FS['extraC3766'] = {
  name: 'Копия_5167.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 5167,
};
FS['school'].children.push('extraC3766');
FS['extraC3767'] = {
  name: 'Резерв_5168.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 5168,
};
FS['work'].children.push('extraC3767');
FS['extraC3768'] = {
  name: 'Материал_5169.js',
  icon: '💻',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 5169,
};
FS['archive'].children.push('extraC3768');
FS['extraC3769'] = {
  name: 'Запись_5170.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 5170,
};
FS['backup'].children.push('extraC3769');
FS['extraC3770'] = {
  name: 'Данные_5171.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 5171,
};
FS['documents'].children.push('extraC3770');
FS['extraC3771'] = {
  name: 'Файл_5172.py',
  icon: '🐍',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 5172,
};
FS['pictures'].children.push('extraC3771');
FS['extraC3772'] = {
  name: 'Элемент_5173.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 5173,
};
FS['music'].children.push('extraC3772');
FS['extraC3773'] = {
  name: 'Заготовка_5174.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 5174,
};
FS['downloads'].children.push('extraC3773');
FS['extraC3774'] = {
  name: 'Шаблон_5175.exe',
  icon: '💿',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 5175,
};
FS['videos'].children.push('extraC3774');
FS['extraC3775'] = {
  name: 'Документ_5176.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 5176,
};
FS['projects'].children.push('extraC3775');
FS['extraC3776'] = {
  name: 'Отчёт_5177.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 5177,
};
FS['school'].children.push('extraC3776');
FS['extraC3777'] = {
  name: 'Заметка_5178.jpg',
  icon: '🖼️',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 5178,
};
FS['work'].children.push('extraC3777');
FS['extraC3778'] = {
  name: 'Проект_5179.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 5179,
};
FS['archive'].children.push('extraC3778');
FS['extraC3779'] = {
  name: 'Презентация_5180.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 5180,
};
FS['backup'].children.push('extraC3779');
FS['extraC3780'] = {
  name: 'Таблица_5181.mp4',
  icon: '🎬',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 5181,
};
FS['documents'].children.push('extraC3780');
FS['extraC3781'] = {
  name: 'Фото_5182.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 5182,
};
FS['pictures'].children.push('extraC3781');
FS['extraC3782'] = {
  name: 'Рисунок_5183.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 5183,
};
FS['music'].children.push('extraC3782');
FS['extraC3783'] = {
  name: 'Трек_5184.xlsx',
  icon: '📗',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 5184,
};
FS['downloads'].children.push('extraC3783');
FS['extraC3784'] = {
  name: 'Видео_5185.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 5185,
};
FS['videos'].children.push('extraC3784');
FS['extraC3785'] = {
  name: 'Архив_5186.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 5186,
};
FS['projects'].children.push('extraC3785');
FS['extraC3786'] = {
  name: 'Программа_5187.html',
  icon: '🌐',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 5187,
};
FS['school'].children.push('extraC3786');
FS['extraC3787'] = {
  name: 'Инструкция_5188.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 5188,
};
FS['work'].children.push('extraC3787');
FS['extraC3788'] = {
  name: 'Список_5189.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 5189,
};
FS['archive'].children.push('extraC3788');
FS['extraC3789'] = {
  name: 'Черновик_5190.md',
  icon: '📝',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 5190,
};
FS['backup'].children.push('extraC3789');
FS['extraC3790'] = {
  name: 'Финал_5191.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 5191,
};
FS['documents'].children.push('extraC3790');
FS['extraC3791'] = {
  name: 'Копия_5192.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 5192,
};
FS['pictures'].children.push('extraC3791');
FS['extraC3792'] = {
  name: 'Резерв_5193.txt',
  icon: '📝',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 5193,
};
FS['music'].children.push('extraC3792');
FS['extraC3793'] = {
  name: 'Материал_5194.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 5194,
};
FS['downloads'].children.push('extraC3793');
FS['extraC3794'] = {
  name: 'Запись_5195.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 5195,
};
FS['videos'].children.push('extraC3794');
FS['extraC3795'] = {
  name: 'Данные_5196.mp3',
  icon: '🎵',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 5196,
};
FS['projects'].children.push('extraC3795');
FS['extraC3796'] = {
  name: 'Файл_5197.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 5197,
};
FS['school'].children.push('extraC3796');
FS['extraC3797'] = {
  name: 'Элемент_5198.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 5198,
};
FS['work'].children.push('extraC3797');
FS['extraC3798'] = {
  name: 'Заготовка_5199.docx',
  icon: '📘',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 5199,
};
FS['archive'].children.push('extraC3798');
FS['extraC3799'] = {
  name: 'Шаблон_5200.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 5200,
};
FS['backup'].children.push('extraC3799');
FS['extraC3800'] = {
  name: 'Документ_5201.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 5201,
};
FS['documents'].children.push('extraC3800');
FS['extraC3801'] = {
  name: 'Отчёт_5202.css',
  icon: '🎨',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 5202,
};
FS['pictures'].children.push('extraC3801');
FS['extraC3802'] = {
  name: 'Заметка_5203.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 5203,
};
FS['music'].children.push('extraC3802');
FS['extraC3803'] = {
  name: 'Проект_5204.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 5204,
};
FS['downloads'].children.push('extraC3803');
FS['extraC3804'] = {
  name: 'Презентация_5205.zip',
  icon: '🗜️',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 5205,
};
FS['videos'].children.push('extraC3804');
FS['extraC3805'] = {
  name: 'Таблица_5206.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 5206,
};
FS['projects'].children.push('extraC3805');
FS['extraC3806'] = {
  name: 'Фото_5207.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 5207,
};
FS['school'].children.push('extraC3806');
FS['extraC3807'] = {
  name: 'Рисунок_5208.pptx',
  icon: '📊',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 5208,
};
FS['work'].children.push('extraC3807');
FS['extraC3808'] = {
  name: 'Трек_5209.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 5209,
};
FS['archive'].children.push('extraC3808');
FS['extraC3809'] = {
  name: 'Видео_5210.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 5210,
};
FS['backup'].children.push('extraC3809');
FS['extraC3810'] = {
  name: 'Архив_5211.png',
  icon: '🖼️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 5211,
};
FS['documents'].children.push('extraC3810');
FS['extraC3811'] = {
  name: 'Программа_5212.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 5212,
};
FS['pictures'].children.push('extraC3811');
FS['extraC3812'] = {
  name: 'Инструкция_5213.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 5213,
};
FS['music'].children.push('extraC3812');
FS['extraC3813'] = {
  name: 'Список_5214.pdf',
  icon: '📕',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 5214,
};
FS['downloads'].children.push('extraC3813');
FS['extraC3814'] = {
  name: 'Черновик_5215.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 5215,
};
FS['videos'].children.push('extraC3814');
FS['extraC3815'] = {
  name: 'Финал_5216.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 5216,
};
FS['projects'].children.push('extraC3815');
FS['extraC3816'] = {
  name: 'Копия_5217.js',
  icon: '💻',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 5217,
};
FS['school'].children.push('extraC3816');
FS['extraC3817'] = {
  name: 'Резерв_5218.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 5218,
};
FS['work'].children.push('extraC3817');
FS['extraC3818'] = {
  name: 'Материал_5219.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 5219,
};
FS['archive'].children.push('extraC3818');
FS['extraC3819'] = {
  name: 'Запись_5220.py',
  icon: '🐍',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 5220,
};
FS['backup'].children.push('extraC3819');
FS['extraC3820'] = {
  name: 'Данные_5221.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 5221,
};
FS['documents'].children.push('extraC3820');
FS['extraC3821'] = {
  name: 'Файл_5222.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 5222,
};
FS['pictures'].children.push('extraC3821');
FS['extraC3822'] = {
  name: 'Элемент_5223.exe',
  icon: '💿',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 5223,
};
FS['music'].children.push('extraC3822');
FS['extraC3823'] = {
  name: 'Заготовка_5224.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 5224,
};
FS['downloads'].children.push('extraC3823');
FS['extraC3824'] = {
  name: 'Шаблон_5225.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 5225,
};
FS['videos'].children.push('extraC3824');
FS['extraC3825'] = {
  name: 'Документ_5226.jpg',
  icon: '🖼️',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 5226,
};
FS['projects'].children.push('extraC3825');
FS['extraC3826'] = {
  name: 'Отчёт_5227.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 5227,
};
FS['school'].children.push('extraC3826');
FS['extraC3827'] = {
  name: 'Заметка_5228.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 5228,
};
FS['work'].children.push('extraC3827');
FS['extraC3828'] = {
  name: 'Проект_5229.mp4',
  icon: '🎬',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 5229,
};
FS['archive'].children.push('extraC3828');
FS['extraC3829'] = {
  name: 'Презентация_5230.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 5230,
};
FS['backup'].children.push('extraC3829');
FS['extraC3830'] = {
  name: 'Таблица_5231.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 5231,
};
FS['documents'].children.push('extraC3830');
FS['extraC3831'] = {
  name: 'Фото_5232.xlsx',
  icon: '📗',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 5232,
};
FS['pictures'].children.push('extraC3831');
FS['extraC3832'] = {
  name: 'Рисунок_5233.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 5233,
};
FS['music'].children.push('extraC3832');
FS['extraC3833'] = {
  name: 'Трек_5234.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 5234,
};
FS['downloads'].children.push('extraC3833');
FS['extraC3834'] = {
  name: 'Видео_5235.html',
  icon: '🌐',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 5235,
};
FS['videos'].children.push('extraC3834');
FS['extraC3835'] = {
  name: 'Архив_5236.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 5236,
};
FS['projects'].children.push('extraC3835');
FS['extraC3836'] = {
  name: 'Программа_5237.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 5237,
};
FS['school'].children.push('extraC3836');
FS['extraC3837'] = {
  name: 'Инструкция_5238.md',
  icon: '📝',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 5238,
};
FS['work'].children.push('extraC3837');
FS['extraC3838'] = {
  name: 'Список_5239.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 5239,
};
FS['archive'].children.push('extraC3838');
FS['extraC3839'] = {
  name: 'Черновик_5240.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 5240,
};
FS['backup'].children.push('extraC3839');
FS['extraC3840'] = {
  name: 'Финал_5241.txt',
  icon: '📝',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 5241,
};
FS['documents'].children.push('extraC3840');
FS['extraC3841'] = {
  name: 'Копия_5242.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 5242,
};
FS['pictures'].children.push('extraC3841');
FS['extraC3842'] = {
  name: 'Резерв_5243.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 5243,
};
FS['music'].children.push('extraC3842');
FS['extraC3843'] = {
  name: 'Материал_5244.mp3',
  icon: '🎵',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 5244,
};
FS['downloads'].children.push('extraC3843');
FS['extraC3844'] = {
  name: 'Запись_5245.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 5245,
};
FS['videos'].children.push('extraC3844');
FS['extraC3845'] = {
  name: 'Данные_5246.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 5246,
};
FS['projects'].children.push('extraC3845');
FS['extraC3846'] = {
  name: 'Файл_5247.docx',
  icon: '📘',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 5247,
};
FS['school'].children.push('extraC3846');
FS['extraC3847'] = {
  name: 'Элемент_5248.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 5248,
};
FS['work'].children.push('extraC3847');
FS['extraC3848'] = {
  name: 'Заготовка_5249.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 5249,
};
FS['archive'].children.push('extraC3848');
FS['extraC3849'] = {
  name: 'Шаблон_5250.css',
  icon: '🎨',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 5250,
};
FS['backup'].children.push('extraC3849');
FS['extraC3850'] = {
  name: 'Документ_5251.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 5251,
};
FS['documents'].children.push('extraC3850');
FS['extraC3851'] = {
  name: 'Отчёт_5252.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 5252,
};
FS['pictures'].children.push('extraC3851');
FS['extraC3852'] = {
  name: 'Заметка_5253.zip',
  icon: '🗜️',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 5253,
};
FS['music'].children.push('extraC3852');
FS['extraC3853'] = {
  name: 'Проект_5254.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 5254,
};
FS['downloads'].children.push('extraC3853');
FS['extraC3854'] = {
  name: 'Презентация_5255.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 5255,
};
FS['videos'].children.push('extraC3854');
FS['extraC3855'] = {
  name: 'Таблица_5256.pptx',
  icon: '📊',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 5256,
};
FS['projects'].children.push('extraC3855');
FS['extraC3856'] = {
  name: 'Фото_5257.txt',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 5257,
};
FS['school'].children.push('extraC3856');
FS['extraC3857'] = {
  name: 'Рисунок_5258.jpg',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 5258,
};
FS['work'].children.push('extraC3857');
FS['extraC3858'] = {
  name: 'Трек_5259.png',
  icon: '🖼️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 5259,
};
FS['archive'].children.push('extraC3858');
FS['extraC3859'] = {
  name: 'Видео_5260.mp3',
  icon: '🎵',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 5260,
};
FS['backup'].children.push('extraC3859');
FS['extraC3860'] = {
  name: 'Архив_5261.mp4',
  icon: '🎬',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 5261,
};
FS['documents'].children.push('extraC3860');
FS['extraC3861'] = {
  name: 'Программа_5262.pdf',
  icon: '📕',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 5262,
};
FS['pictures'].children.push('extraC3861');
FS['extraC3862'] = {
  name: 'Инструкция_5263.docx',
  icon: '📘',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 5263,
};
FS['music'].children.push('extraC3862');
FS['extraC3863'] = {
  name: 'Список_5264.xlsx',
  icon: '📗',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 5264,
};
FS['downloads'].children.push('extraC3863');
FS['extraC3864'] = {
  name: 'Черновик_5265.js',
  icon: '💻',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 5265,
};
FS['videos'].children.push('extraC3864');
FS['extraC3865'] = {
  name: 'Финал_5266.css',
  icon: '🎨',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 5266,
};
FS['projects'].children.push('extraC3865');
FS['extraC3866'] = {
  name: 'Копия_5267.html',
  icon: '🌐',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 5267,
};
FS['school'].children.push('extraC3866');
FS['extraC3867'] = {
  name: 'Резерв_5268.py',
  icon: '🐍',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 5268,
};
FS['work'].children.push('extraC3867');
FS['extraC3868'] = {
  name: 'Материал_5269.zip',
  icon: '🗜️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 5269,
};
FS['archive'].children.push('extraC3868');
FS['extraC3869'] = {
  name: 'Запись_5270.md',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 5270,
};
FS['backup'].children.push('extraC3869');
FS['extraC3870'] = {
  name: 'Данные_5271.exe',
  icon: '💿',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 5271,
};
FS['documents'].children.push('extraC3870');
FS['extraC3871'] = {
  name: 'Файл_5272.pptx',
  icon: '📊',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 5272,
};
FS['pictures'].children.push('extraC3871');
FS['extraC3872'] = {
  name: 'Элемент_5273.txt',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 5273,
};
FS['music'].children.push('extraC3872');
FS['extraC3873'] = {
  name: 'Заготовка_5274.jpg',
  icon: '🖼️',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 5274,
};
FS['downloads'].children.push('extraC3873');
FS['extraC3874'] = {
  name: 'Шаблон_5275.png',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 5275,
};
FS['videos'].children.push('extraC3874');
FS['extraC3875'] = {
  name: 'Документ_5276.mp3',
  icon: '🎵',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 5276,
};
FS['projects'].children.push('extraC3875');
FS['extraC3876'] = {
  name: 'Отчёт_5277.mp4',
  icon: '🎬',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 5277,
};
FS['school'].children.push('extraC3876');
FS['extraC3877'] = {
  name: 'Заметка_5278.pdf',
  icon: '📕',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 5278,
};
FS['work'].children.push('extraC3877');
FS['extraC3878'] = {
  name: 'Проект_5279.docx',
  icon: '📘',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 5279,
};
FS['archive'].children.push('extraC3878');
FS['extraC3879'] = {
  name: 'Презентация_5280.xlsx',
  icon: '📗',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 5280,
};
FS['backup'].children.push('extraC3879');
FS['extraC3880'] = {
  name: 'Таблица_5281.js',
  icon: '💻',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 5281,
};
FS['documents'].children.push('extraC3880');
FS['extraC3881'] = {
  name: 'Фото_5282.css',
  icon: '🎨',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 5282,
};
FS['pictures'].children.push('extraC3881');
FS['extraC3882'] = {
  name: 'Рисунок_5283.html',
  icon: '🌐',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 5283,
};
FS['music'].children.push('extraC3882');
FS['extraC3883'] = {
  name: 'Трек_5284.py',
  icon: '🐍',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 5284,
};
FS['downloads'].children.push('extraC3883');
FS['extraC3884'] = {
  name: 'Видео_5285.zip',
  icon: '🗜️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 5285,
};
FS['videos'].children.push('extraC3884');
FS['extraC3885'] = {
  name: 'Архив_5286.md',
  icon: '📝',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 5286,
};
FS['projects'].children.push('extraC3885');
FS['extraC3886'] = {
  name: 'Программа_5287.exe',
  icon: '💿',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 5287,
};
FS['school'].children.push('extraC3886');
FS['extraC3887'] = {
  name: 'Инструкция_5288.pptx',
  icon: '📊',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 5288,
};
FS['work'].children.push('extraC3887');
FS['extraC3888'] = {
  name: 'Список_5289.txt',
  icon: '📝',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 5289,
};
FS['archive'].children.push('extraC3888');
FS['extraC3889'] = {
  name: 'Черновик_5290.jpg',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 5290,
};
FS['backup'].children.push('extraC3889');
FS['extraC3890'] = {
  name: 'Финал_5291.png',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 5291,
};
FS['documents'].children.push('extraC3890');
FS['extraC3891'] = {
  name: 'Копия_5292.mp3',
  icon: '🎵',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 5292,
};
FS['pictures'].children.push('extraC3891');
FS['extraC3892'] = {
  name: 'Резерв_5293.mp4',
  icon: '🎬',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 5293,
};
FS['music'].children.push('extraC3892');
FS['extraC3893'] = {
  name: 'Материал_5294.pdf',
  icon: '📕',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 5294,
};
FS['downloads'].children.push('extraC3893');
FS['extraC3894'] = {
  name: 'Запись_5295.docx',
  icon: '📘',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 5295,
};
FS['videos'].children.push('extraC3894');
FS['extraC3895'] = {
  name: 'Данные_5296.xlsx',
  icon: '📗',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 5296,
};
FS['projects'].children.push('extraC3895');
FS['extraC3896'] = {
  name: 'Файл_5297.js',
  icon: '💻',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 5297,
};
FS['school'].children.push('extraC3896');
FS['extraC3897'] = {
  name: 'Элемент_5298.css',
  icon: '🎨',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 5298,
};
FS['work'].children.push('extraC3897');
FS['extraC3898'] = {
  name: 'Заготовка_5299.html',
  icon: '🌐',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 5299,
};
FS['archive'].children.push('extraC3898');
FS['extraC3899'] = {
  name: 'Шаблон_5300.py',
  icon: '🐍',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 5300,
};
FS['backup'].children.push('extraC3899');
FS['extraC3900'] = {
  name: 'Документ_5301.zip',
  icon: '🗜️',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 5301,
};
FS['documents'].children.push('extraC3900');
FS['extraC3901'] = {
  name: 'Отчёт_5302.md',
  icon: '📝',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 5302,
};
FS['pictures'].children.push('extraC3901');
FS['extraC3902'] = {
  name: 'Заметка_5303.exe',
  icon: '💿',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 5303,
};
FS['music'].children.push('extraC3902');
FS['extraC3903'] = {
  name: 'Проект_5304.pptx',
  icon: '📊',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 5304,
};
FS['downloads'].children.push('extraC3903');
FS['extraC3904'] = {
  name: 'Презентация_5305.txt',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 5305,
};
FS['videos'].children.push('extraC3904');
FS['extraC3905'] = {
  name: 'Таблица_5306.jpg',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 5306,
};
FS['projects'].children.push('extraC3905');
FS['extraC3906'] = {
  name: 'Фото_5307.png',
  icon: '🖼️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 5307,
};
FS['school'].children.push('extraC3906');
FS['extraC3907'] = {
  name: 'Рисунок_5308.mp3',
  icon: '🎵',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 5308,
};
FS['work'].children.push('extraC3907');
FS['extraC3908'] = {
  name: 'Трек_5309.mp4',
  icon: '🎬',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 5309,
};
FS['archive'].children.push('extraC3908');
FS['extraC3909'] = {
  name: 'Видео_5310.pdf',
  icon: '📕',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 5310,
};
FS['backup'].children.push('extraC3909');
FS['extraC3910'] = {
  name: 'Архив_5311.docx',
  icon: '📘',
  type: 'file',
  size: '5.4 МБ',
  folder: 'documents',
  index: 5311,
};
FS['documents'].children.push('extraC3910');
FS['extraC3911'] = {
  name: 'Программа_5312.xlsx',
  icon: '📗',
  type: 'file',
  size: '6.5 МБ',
  folder: 'pictures',
  index: 5312,
};
FS['pictures'].children.push('extraC3911');
FS['extraC3912'] = {
  name: 'Инструкция_5313.js',
  icon: '💻',
  type: 'file',
  size: '43 КБ',
  folder: 'music',
  index: 5313,
};
FS['music'].children.push('extraC3912');
FS['extraC3913'] = {
  name: 'Список_5314.css',
  icon: '🎨',
  type: 'file',
  size: '8.7 МБ',
  folder: 'downloads',
  index: 5314,
};
FS['downloads'].children.push('extraC3913');
FS['extraC3914'] = {
  name: 'Черновик_5315.html',
  icon: '🌐',
  type: 'file',
  size: '9.8 МБ',
  folder: 'videos',
  index: 5315,
};
FS['videos'].children.push('extraC3914');
FS['extraC3915'] = {
  name: 'Финал_5316.py',
  icon: '🐍',
  type: 'file',
  size: '46 КБ',
  folder: 'projects',
  index: 5316,
};
FS['projects'].children.push('extraC3915');
FS['extraC3916'] = {
  name: 'Копия_5317.zip',
  icon: '🗜️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'school',
  index: 5317,
};
FS['school'].children.push('extraC3916');
FS['extraC3917'] = {
  name: 'Резерв_5318.md',
  icon: '📝',
  type: 'file',
  size: '3.2 МБ',
  folder: 'work',
  index: 5318,
};
FS['work'].children.push('extraC3917');
FS['extraC3918'] = {
  name: 'Материал_5319.exe',
  icon: '💿',
  type: 'file',
  size: '49 КБ',
  folder: 'archive',
  index: 5319,
};
FS['archive'].children.push('extraC3918');
FS['extraC3919'] = {
  name: 'Запись_5320.pptx',
  icon: '📊',
  type: 'file',
  size: '5.4 МБ',
  folder: 'backup',
  index: 5320,
};
FS['backup'].children.push('extraC3919');
FS['extraC3920'] = {
  name: 'Данные_5321.txt',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'documents',
  index: 5321,
};
FS['documents'].children.push('extraC3920');
FS['extraC3921'] = {
  name: 'Файл_5322.jpg',
  icon: '🖼️',
  type: 'file',
  size: '52 КБ',
  folder: 'pictures',
  index: 5322,
};
FS['pictures'].children.push('extraC3921');
FS['extraC3922'] = {
  name: 'Элемент_5323.png',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'music',
  index: 5323,
};
FS['music'].children.push('extraC3922');
FS['extraC3923'] = {
  name: 'Заготовка_5324.mp3',
  icon: '🎵',
  type: 'file',
  size: '9.8 МБ',
  folder: 'downloads',
  index: 5324,
};
FS['downloads'].children.push('extraC3923');
FS['extraC3924'] = {
  name: 'Шаблон_5325.mp4',
  icon: '🎬',
  type: 'file',
  size: '55 КБ',
  folder: 'videos',
  index: 5325,
};
FS['videos'].children.push('extraC3924');
FS['extraC3925'] = {
  name: 'Документ_5326.pdf',
  icon: '📕',
  type: 'file',
  size: '2.1 МБ',
  folder: 'projects',
  index: 5326,
};
FS['projects'].children.push('extraC3925');
FS['extraC3926'] = {
  name: 'Отчёт_5327.docx',
  icon: '📘',
  type: 'file',
  size: '3.2 МБ',
  folder: 'school',
  index: 5327,
};
FS['school'].children.push('extraC3926');
FS['extraC3927'] = {
  name: 'Заметка_5328.xlsx',
  icon: '📗',
  type: 'file',
  size: '58 КБ',
  folder: 'work',
  index: 5328,
};
FS['work'].children.push('extraC3927');
FS['extraC3928'] = {
  name: 'Проект_5329.js',
  icon: '💻',
  type: 'file',
  size: '5.4 МБ',
  folder: 'archive',
  index: 5329,
};
FS['archive'].children.push('extraC3928');
FS['extraC3929'] = {
  name: 'Презентация_5330.css',
  icon: '🎨',
  type: 'file',
  size: '6.5 МБ',
  folder: 'backup',
  index: 5330,
};
FS['backup'].children.push('extraC3929');
FS['extraC3930'] = {
  name: 'Таблица_5331.html',
  icon: '🌐',
  type: 'file',
  size: '61 КБ',
  folder: 'documents',
  index: 5331,
};
FS['documents'].children.push('extraC3930');
FS['extraC3931'] = {
  name: 'Фото_5332.py',
  icon: '🐍',
  type: 'file',
  size: '8.7 МБ',
  folder: 'pictures',
  index: 5332,
};
FS['pictures'].children.push('extraC3931');
FS['extraC3932'] = {
  name: 'Рисунок_5333.zip',
  icon: '🗜️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'music',
  index: 5333,
};
FS['music'].children.push('extraC3932');
FS['extraC3933'] = {
  name: 'Трек_5334.md',
  icon: '📝',
  type: 'file',
  size: '64 КБ',
  folder: 'downloads',
  index: 5334,
};
FS['downloads'].children.push('extraC3933');
FS['extraC3934'] = {
  name: 'Видео_5335.exe',
  icon: '💿',
  type: 'file',
  size: '2.1 МБ',
  folder: 'videos',
  index: 5335,
};
FS['videos'].children.push('extraC3934');
FS['extraC3935'] = {
  name: 'Архив_5336.pptx',
  icon: '📊',
  type: 'file',
  size: '3.2 МБ',
  folder: 'projects',
  index: 5336,
};
FS['projects'].children.push('extraC3935');
FS['extraC3936'] = {
  name: 'Программа_5337.txt',
  icon: '📝',
  type: 'file',
  size: '67 КБ',
  folder: 'school',
  index: 5337,
};
FS['school'].children.push('extraC3936');
FS['extraC3937'] = {
  name: 'Инструкция_5338.jpg',
  icon: '🖼️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'work',
  index: 5338,
};
FS['work'].children.push('extraC3937');
FS['extraC3938'] = {
  name: 'Список_5339.png',
  icon: '🖼️',
  type: 'file',
  size: '6.5 МБ',
  folder: 'archive',
  index: 5339,
};
FS['archive'].children.push('extraC3938');
FS['extraC3939'] = {
  name: 'Черновик_5340.mp3',
  icon: '🎵',
  type: 'file',
  size: '70 КБ',
  folder: 'backup',
  index: 5340,
};
FS['backup'].children.push('extraC3939');
FS['extraC3940'] = {
  name: 'Финал_5341.mp4',
  icon: '🎬',
  type: 'file',
  size: '8.7 МБ',
  folder: 'documents',
  index: 5341,
};
FS['documents'].children.push('extraC3940');
FS['extraC3941'] = {
  name: 'Копия_5342.pdf',
  icon: '📕',
  type: 'file',
  size: '9.8 МБ',
  folder: 'pictures',
  index: 5342,
};
FS['pictures'].children.push('extraC3941');
FS['extraC3942'] = {
  name: 'Резерв_5343.docx',
  icon: '📘',
  type: 'file',
  size: '73 КБ',
  folder: 'music',
  index: 5343,
};
FS['music'].children.push('extraC3942');
FS['extraC3943'] = {
  name: 'Материал_5344.xlsx',
  icon: '📗',
  type: 'file',
  size: '2.1 МБ',
  folder: 'downloads',
  index: 5344,
};
FS['downloads'].children.push('extraC3943');
FS['extraC3944'] = {
  name: 'Запись_5345.js',
  icon: '💻',
  type: 'file',
  size: '3.2 МБ',
  folder: 'videos',
  index: 5345,
};
FS['videos'].children.push('extraC3944');
FS['extraC3945'] = {
  name: 'Данные_5346.css',
  icon: '🎨',
  type: 'file',
  size: '76 КБ',
  folder: 'projects',
  index: 5346,
};
FS['projects'].children.push('extraC3945');
FS['extraC3946'] = {
  name: 'Файл_5347.html',
  icon: '🌐',
  type: 'file',
  size: '5.4 МБ',
  folder: 'school',
  index: 5347,
};
FS['school'].children.push('extraC3946');
FS['extraC3947'] = {
  name: 'Элемент_5348.py',
  icon: '🐍',
  type: 'file',
  size: '6.5 МБ',
  folder: 'work',
  index: 5348,
};
FS['work'].children.push('extraC3947');
FS['extraC3948'] = {
  name: 'Заготовка_5349.zip',
  icon: '🗜️',
  type: 'file',
  size: '79 КБ',
  folder: 'archive',
  index: 5349,
};
FS['archive'].children.push('extraC3948');
FS['extraC3949'] = {
  name: 'Шаблон_5350.md',
  icon: '📝',
  type: 'file',
  size: '8.7 МБ',
  folder: 'backup',
  index: 5350,
};
FS['backup'].children.push('extraC3949');
FS['extraC3950'] = {
  name: 'Документ_5351.exe',
  icon: '💿',
  type: 'file',
  size: '9.8 МБ',
  folder: 'documents',
  index: 5351,
};
FS['documents'].children.push('extraC3950');
FS['extraC3951'] = {
  name: 'Отчёт_5352.pptx',
  icon: '📊',
  type: 'file',
  size: '82 КБ',
  folder: 'pictures',
  index: 5352,
};
FS['pictures'].children.push('extraC3951');
FS['extraC3952'] = {
  name: 'Заметка_5353.txt',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'music',
  index: 5353,
};
FS['music'].children.push('extraC3952');
FS['extraC3953'] = {
  name: 'Проект_5354.jpg',
  icon: '🖼️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'downloads',
  index: 5354,
};
FS['downloads'].children.push('extraC3953');
FS['extraC3954'] = {
  name: 'Презентация_5355.png',
  icon: '🖼️',
  type: 'file',
  size: '85 КБ',
  folder: 'videos',
  index: 5355,
};
FS['videos'].children.push('extraC3954');
FS['extraC3955'] = {
  name: 'Таблица_5356.mp3',
  icon: '🎵',
  type: 'file',
  size: '5.4 МБ',
  folder: 'projects',
  index: 5356,
};
FS['projects'].children.push('extraC3955');
FS['extraC3956'] = {
  name: 'Фото_5357.mp4',
  icon: '🎬',
  type: 'file',
  size: '6.5 МБ',
  folder: 'school',
  index: 5357,
};
FS['school'].children.push('extraC3956');
FS['extraC3957'] = {
  name: 'Рисунок_5358.pdf',
  icon: '📕',
  type: 'file',
  size: '88 КБ',
  folder: 'work',
  index: 5358,
};
FS['work'].children.push('extraC3957');
FS['extraC3958'] = {
  name: 'Трек_5359.docx',
  icon: '📘',
  type: 'file',
  size: '8.7 МБ',
  folder: 'archive',
  index: 5359,
};
FS['archive'].children.push('extraC3958');
FS['extraC3959'] = {
  name: 'Видео_5360.xlsx',
  icon: '📗',
  type: 'file',
  size: '9.8 МБ',
  folder: 'backup',
  index: 5360,
};
FS['backup'].children.push('extraC3959');
FS['extraC3960'] = {
  name: 'Архив_5361.js',
  icon: '💻',
  type: 'file',
  size: '1 КБ',
  folder: 'documents',
  index: 5361,
};
FS['documents'].children.push('extraC3960');
FS['extraC3961'] = {
  name: 'Программа_5362.css',
  icon: '🎨',
  type: 'file',
  size: '2.1 МБ',
  folder: 'pictures',
  index: 5362,
};
FS['pictures'].children.push('extraC3961');
FS['extraC3962'] = {
  name: 'Инструкция_5363.html',
  icon: '🌐',
  type: 'file',
  size: '3.2 МБ',
  folder: 'music',
  index: 5363,
};
FS['music'].children.push('extraC3962');
FS['extraC3963'] = {
  name: 'Список_5364.py',
  icon: '🐍',
  type: 'file',
  size: '4 КБ',
  folder: 'downloads',
  index: 5364,
};
FS['downloads'].children.push('extraC3963');
FS['extraC3964'] = {
  name: 'Черновик_5365.zip',
  icon: '🗜️',
  type: 'file',
  size: '5.4 МБ',
  folder: 'videos',
  index: 5365,
};
FS['videos'].children.push('extraC3964');
FS['extraC3965'] = {
  name: 'Финал_5366.md',
  icon: '📝',
  type: 'file',
  size: '6.5 МБ',
  folder: 'projects',
  index: 5366,
};
FS['projects'].children.push('extraC3965');
FS['extraC3966'] = {
  name: 'Копия_5367.exe',
  icon: '💿',
  type: 'file',
  size: '7 КБ',
  folder: 'school',
  index: 5367,
};
FS['school'].children.push('extraC3966');
FS['extraC3967'] = {
  name: 'Резерв_5368.pptx',
  icon: '📊',
  type: 'file',
  size: '8.7 МБ',
  folder: 'work',
  index: 5368,
};
FS['work'].children.push('extraC3967');
FS['extraC3968'] = {
  name: 'Материал_5369.txt',
  icon: '📝',
  type: 'file',
  size: '9.8 МБ',
  folder: 'archive',
  index: 5369,
};
FS['archive'].children.push('extraC3968');
FS['extraC3969'] = {
  name: 'Запись_5370.jpg',
  icon: '🖼️',
  type: 'file',
  size: '10 КБ',
  folder: 'backup',
  index: 5370,
};
FS['backup'].children.push('extraC3969');
FS['extraC3970'] = {
  name: 'Данные_5371.png',
  icon: '🖼️',
  type: 'file',
  size: '2.1 МБ',
  folder: 'documents',
  index: 5371,
};
FS['documents'].children.push('extraC3970');
FS['extraC3971'] = {
  name: 'Файл_5372.mp3',
  icon: '🎵',
  type: 'file',
  size: '3.2 МБ',
  folder: 'pictures',
  index: 5372,
};
FS['pictures'].children.push('extraC3971');
FS['extraC3972'] = {
  name: 'Элемент_5373.mp4',
  icon: '🎬',
  type: 'file',
  size: '13 КБ',
  folder: 'music',
  index: 5373,
};
FS['music'].children.push('extraC3972');
FS['extraC3973'] = {
  name: 'Заготовка_5374.pdf',
  icon: '📕',
  type: 'file',
  size: '5.4 МБ',
  folder: 'downloads',
  index: 5374,
};
FS['downloads'].children.push('extraC3973');
FS['extraC3974'] = {
  name: 'Шаблон_5375.docx',
  icon: '📘',
  type: 'file',
  size: '6.5 МБ',
  folder: 'videos',
  index: 5375,
};
FS['videos'].children.push('extraC3974');
FS['extraC3975'] = {
  name: 'Документ_5376.xlsx',
  icon: '📗',
  type: 'file',
  size: '16 КБ',
  folder: 'projects',
  index: 5376,
};
FS['projects'].children.push('extraC3975');
FS['extraC3976'] = {
  name: 'Отчёт_5377.js',
  icon: '💻',
  type: 'file',
  size: '8.7 МБ',
  folder: 'school',
  index: 5377,
};
FS['school'].children.push('extraC3976');
FS['extraC3977'] = {
  name: 'Заметка_5378.css',
  icon: '🎨',
  type: 'file',
  size: '9.8 МБ',
  folder: 'work',
  index: 5378,
};
FS['work'].children.push('extraC3977');
FS['extraC3978'] = {
  name: 'Проект_5379.html',
  icon: '🌐',
  type: 'file',
  size: '19 КБ',
  folder: 'archive',
  index: 5379,
};
FS['archive'].children.push('extraC3978');
FS['extraC3979'] = {
  name: 'Презентация_5380.py',
  icon: '🐍',
  type: 'file',
  size: '2.1 МБ',
  folder: 'backup',
  index: 5380,
};
FS['backup'].children.push('extraC3979');
FS['extraC3980'] = {
  name: 'Таблица_5381.zip',
  icon: '🗜️',
  type: 'file',
  size: '3.2 МБ',
  folder: 'documents',
  index: 5381,
};
FS['documents'].children.push('extraC3980');
FS['extraC3981'] = {
  name: 'Фото_5382.md',
  icon: '📝',
  type: 'file',
  size: '22 КБ',
  folder: 'pictures',
  index: 5382,
};
FS['pictures'].children.push('extraC3981');
FS['extraC3982'] = {
  name: 'Рисунок_5383.exe',
  icon: '💿',
  type: 'file',
  size: '5.4 МБ',
  folder: 'music',
  index: 5383,
};
FS['music'].children.push('extraC3982');
FS['extraC3983'] = {
  name: 'Трек_5384.pptx',
  icon: '📊',
  type: 'file',
  size: '6.5 МБ',
  folder: 'downloads',
  index: 5384,
};
FS['downloads'].children.push('extraC3983');
FS['extraC3984'] = {
  name: 'Видео_5385.txt',
  icon: '📝',
  type: 'file',
  size: '25 КБ',
  folder: 'videos',
  index: 5385,
};
FS['videos'].children.push('extraC3984');
FS['extraC3985'] = {
  name: 'Архив_5386.jpg',
  icon: '🖼️',
  type: 'file',
  size: '8.7 МБ',
  folder: 'projects',
  index: 5386,
};
FS['projects'].children.push('extraC3985');
FS['extraC3986'] = {
  name: 'Программа_5387.png',
  icon: '🖼️',
  type: 'file',
  size: '9.8 МБ',
  folder: 'school',
  index: 5387,
};
FS['school'].children.push('extraC3986');
FS['extraC3987'] = {
  name: 'Инструкция_5388.mp3',
  icon: '🎵',
  type: 'file',
  size: '28 КБ',
  folder: 'work',
  index: 5388,
};
FS['work'].children.push('extraC3987');
FS['extraC3988'] = {
  name: 'Список_5389.mp4',
  icon: '🎬',
  type: 'file',
  size: '2.1 МБ',
  folder: 'archive',
  index: 5389,
};
FS['archive'].children.push('extraC3988');
FS['extraC3989'] = {
  name: 'Черновик_5390.pdf',
  icon: '📕',
  type: 'file',
  size: '3.2 МБ',
  folder: 'backup',
  index: 5390,
};
FS['backup'].children.push('extraC3989');
FS['extraC3990'] = {
  name: 'Финал_5391.docx',
  icon: '📘',
  type: 'file',
  size: '31 КБ',
  folder: 'documents',
  index: 5391,
};
FS['documents'].children.push('extraC3990');
FS['extraC3991'] = {
  name: 'Копия_5392.xlsx',
  icon: '📗',
  type: 'file',
  size: '5.4 МБ',
  folder: 'pictures',
  index: 5392,
};
FS['pictures'].children.push('extraC3991');
FS['extraC3992'] = {
  name: 'Резерв_5393.js',
  icon: '💻',
  type: 'file',
  size: '6.5 МБ',
  folder: 'music',
  index: 5393,
};
FS['music'].children.push('extraC3992');
FS['extraC3993'] = {
  name: 'Материал_5394.css',
  icon: '🎨',
  type: 'file',
  size: '34 КБ',
  folder: 'downloads',
  index: 5394,
};
FS['downloads'].children.push('extraC3993');
FS['extraC3994'] = {
  name: 'Запись_5395.html',
  icon: '🌐',
  type: 'file',
  size: '8.7 МБ',
  folder: 'videos',
  index: 5395,
};
FS['videos'].children.push('extraC3994');
FS['extraC3995'] = {
  name: 'Данные_5396.py',
  icon: '🐍',
  type: 'file',
  size: '9.8 МБ',
  folder: 'projects',
  index: 5396,
};
FS['projects'].children.push('extraC3995');
FS['extraC3996'] = {
  name: 'Файл_5397.zip',
  icon: '🗜️',
  type: 'file',
  size: '37 КБ',
  folder: 'school',
  index: 5397,
};
FS['school'].children.push('extraC3996');
FS['extraC3997'] = {
  name: 'Элемент_5398.md',
  icon: '📝',
  type: 'file',
  size: '2.1 МБ',
  folder: 'work',
  index: 5398,
};
FS['work'].children.push('extraC3997');
FS['extraC3998'] = {
  name: 'Заготовка_5399.exe',
  icon: '💿',
  type: 'file',
  size: '3.2 МБ',
  folder: 'archive',
  index: 5399,
};
FS['archive'].children.push('extraC3998');
FS['extraC3999'] = {
  name: 'Шаблон_5400.pptx',
  icon: '📊',
  type: 'file',
  size: '40 КБ',
  folder: 'backup',
  index: 5400,
};
FS['backup'].children.push('extraC3999');

/* ---------- Конец данных ---------- */
