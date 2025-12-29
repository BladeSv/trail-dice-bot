const { Markup } = require('telegraf');

const STANDARD_DICE = [4, 6, 8, 10, 12, 20, 100];

/**
 * Reply-клавиатура со стандартными кубиками (закреплена внизу экрана)
 */
const diceKeyboard = Markup.keyboard([
  ['🎲 d4', '🎲 d6', '🎲 d8'],
  ['🎲 d10', '🎲 d12', '🎲 d20'],
  ['🎲 d100'],
]).resize();

module.exports = {
  STANDARD_DICE,
  diceKeyboard
};
