/**
 * Парсит строку dice notation
 * Поддерживает:
 * - "d20", "2d6", "2d6+3" (стандартный формат)
 * - "20", "20+4" (только грани)
 * - "3 20", "3 20 5", "3 20 -5" (формат с пробелами)
 * @param {string} input - строка для парсинга
 * @returns {{ count: number, sides: number, modifier: number } | null}
 */
const { randomInt } = require('node:crypto');

function parseDiceNotation(input) {
  const trimmed = input.trim().toLowerCase();

  let count, sides, modifier;

  // Формат с "d": "d20", "2d6", "2d6+3"
  const diceMatch = trimmed.match(/^(\d+)?d(\d+)([+-]\d+)?$/);
  if (diceMatch) {
    const [, countStr, sidesStr, modifierStr] = diceMatch;
    count = countStr ? parseInt(countStr, 10) : 1;
    sides = parseInt(sidesStr, 10);
    modifier = modifierStr ? parseInt(modifierStr, 10) : 0;
    if (sides >= 1 && count >= 1) return { count, sides, modifier };
  }

  // Формат с пробелами: "3 20", "3 20 5", "3 20 -5"
  const spaceMatch = trimmed.match(/^(\d+)\s+(\d+)(?:\s+(-?\d+))?$/);
  if (spaceMatch) {
    const [, countStr, sidesStr, modifierStr] = spaceMatch;
    count = parseInt(countStr, 10);
    sides = parseInt(sidesStr, 10);
    modifier = modifierStr ? parseInt(modifierStr, 10) : 0;
    if (sides >= 1 && count >= 1) return { count, sides, modifier };
  }

  // Формат без "d": "20", "20+4"
  const numMatch = trimmed.match(/^(\d+)([+-]\d+)?$/);
  if (numMatch) {
    const [, sidesStr, modifierStr] = numMatch;
    count = 1;
    sides = parseInt(sidesStr, 10);
    modifier = modifierStr ? parseInt(modifierStr, 10) : 0;
    if (sides >= 1) return { count, sides, modifier };
  }

  return null;
}

/**
 * Бросает указанное количество кубиков
 * @param {number} count - количество кубиков
 * @param {number} sides - количество граней
 * @returns {number[]} массив результатов
 */
function rollDice(count, sides) {
  const results = [];
  for (let i = 0; i < count; i++) {
    results.push(randomInt(1, sides + 1));
  }
  return results;
}

/**
 * Выполняет бросок по dice notation
 * @param {string} input - строка dice notation
 * @returns {{ notation: string, rolls: number[], modifier: number, total: number } | null}
 */
function roll(input) {
  const parsed = parseDiceNotation(input);
  if (!parsed) return null;

  const { count, sides, modifier } = parsed;
  const rolls = rollDice(count, sides);
  const sum = rolls.reduce((a, b) => a + b, 0);
  const total = sum + modifier;

  // Формируем notation для отображения
  let notation = count > 1 ? `${count}d${sides}` : `d${sides}`;
  if (modifier !== 0) {
    notation += modifier > 0 ? `+${modifier}` : `${modifier}`;
  }

  return { notation, rolls, modifier, total };
}

/**
 * Форматирует результат броска для отображения
 * @param {{ notation: string, rolls: number[], modifier: number, total: number }} result
 * @returns {string}
 */
function formatRollResult(result) {
  const { notation, rolls, modifier, total } = result;

  if (rolls.length === 1 && modifier === 0) {
    return `🎲 ${notation}: **${total}**`;
  }

  let output = `🎲 ${notation}: [${rolls.join(', ')}]`;

  if (modifier !== 0) {
    output += modifier > 0 ? ` + ${modifier}` : ` - ${Math.abs(modifier)}`;
  }

  output += ` = **${total}**`;

  return output;
}

module.exports = {
  parseDiceNotation,
  rollDice,
  roll,
  formatRollResult
};
