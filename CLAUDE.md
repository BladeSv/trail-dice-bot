# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Telegram bot for dice rolling in tabletop RPGs (НРИ). Built with Node.js and Telegraf.

## Commands

```bash
npm start       # Run the bot
npm run dev     # Run with --watch for development
```

## Architecture

- `src/bot.js` — Entry point, Telegraf bot initialization, text message handler
- `src/dice.js` — Dice notation parser and roll logic (supports `NdX+M` format)
- `src/keyboards.js` — Inline keyboard layouts for standard dice buttons

## Dice Notation

The bot parses text input as dice notation:
- Just a number: `20` → d20
- Number with modifier: `20+4` → d20+4
- Full notation: `[count]d<sides>[+/-modifier]`

Examples: `20`, `20+4`, `d20`, `2d6`, `2d6+3`

## Environment

Requires `BOT_TOKEN` environment variable (Telegram bot token from @BotFather).
