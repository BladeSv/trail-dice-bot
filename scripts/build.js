const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

// Файлы для копирования
const FILES = [
  'src/bot.js',
  'src/dice.js',
  'src/keyboards.js',
  'package.json',
  'package-lock.json',
  '.env.example'
];

// Очистка dist/
if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true });
}
fs.mkdirSync(DIST, { recursive: true });

// Копирование файлов
for (const file of FILES) {
  const src = path.join(ROOT, file);
  const dest = path.join(DIST, path.basename(file));

  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`✓ ${file} → dist/${path.basename(file)}`);
  } else {
    console.log(`✗ ${file} не найден`);
  }
}

console.log('\n✅ Build завершён: dist/');
