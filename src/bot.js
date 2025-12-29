require('dotenv').config();
const { Telegraf } = require('telegraf');
const { roll, formatRollResult } = require('./dice');
const { diceKeyboard } = require('./keyboards');

const bot = new Telegraf(process.env.BOT_TOKEN);

// Команда /start
bot.start((ctx) => {
  ctx.reply(
    '🎲 *Roll Bot* — бросай кубики для НРИ!\n\n' +
    'Выбери кубик кнопкой или напиши в чат:\n' +
    '`20` · `2d6` · `3 20 5`\n\n' +
    'Подробнее: /help',
    {
      parse_mode: 'Markdown',
      ...diceKeyboard
    }
  );
});

// Команда /help
bot.help((ctx) => {
  ctx.reply(
    '*Форматы ввода:*\n\n' +
    '*Простой:*\n' +
    '• `20` — d20\n' +
    '• `20+5` — d20 с модификатором\n\n' +
    '*Стандартный (dice notation):*\n' +
    '• `d20` — d20\n' +
    '• `2d6` — 2d6\n' +
    '• `2d6+3` — с модификатором\n\n' +
    '*С пробелами:*\n' +
    '• `3 20` — 3d20\n' +
    '• `3 20 5` — 3d20+5\n' +
    '• `3 20 -5` — 3d20-5',
    {
      parse_mode: 'Markdown',
      ...diceKeyboard
    }
  );
});

// Обработка текстовых сообщений (включая нажатия на кнопки)
bot.on('text', (ctx) => {
  let text = ctx.message.text;

  // Игнорируем команды
  if (text.startsWith('/')) return;

  // Убираем эмодзи кубика от кнопок: "🎲 d20" → "d20"
  text = text.replace(/^🎲\s*/, '');

  const result = roll(text);

  if (result) {
    ctx.reply(formatRollResult(result), { parse_mode: 'Markdown' });
  } else {
    ctx.reply(
      `Не понял: \`${text}\`\n\nПримеры: \`20\` \`2d6\` \`3 20 5\``,
      { parse_mode: 'Markdown' }
    );
  }
});

// Запуск бота
bot.launch()
  .then(() => console.log('🎲 Roll Bot запущен!'))
  .catch((err) => console.error('Ошибка запуска:', err));

// Graceful shutdown
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
