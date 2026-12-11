const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot is running!'));
app.listen(process.env.PORT || 3000, () => {
  console.log('Web server chalu ho gaya hai!');
});

process.on('uncaughtException', (err) => {
  console.log('Crash bacha liya gaya:', err.message);
});

process.on('unhandledRejection', (err) => {
  console.log('Promise error bacha liya gaya:', err.message);
});

let reconnectTimeout;

function createBot() {
  if (reconnectTimeout) clearTimeout(reconnectTimeout);

  const bot = mineflayer.createBot({
    host: 'mcpixelsmp.aternos.me',
    username: 'AFK_Bot_247',
    version: '1.20.1',
    checkTimeoutInterval: 60000
  });

  let afkInterval;

  bot.on('spawn', () => {
    console.log('Bot server mein join ho gaya hai!');
    setTimeout(() => {
      bot.chat('/register botpass123 botpass123');
      bot.chat('/login botpass123');
    }, 2000);

    if (afkInterval) clearInterval(afkInterval);
    afkInterval = setInterval(() => {
      if (!bot.entity) return;
      bot.setControlState('jump', true);
      bot.look(Math.random() * Math.PI * 2, 0, true);
      setTimeout(() => {
        if (bot.entity) bot.setControlState('jump', false);
      }, 500);
    }, 15000);
  });

  bot.on('kicked', (reason) => {
    console.log('Bot ko kick kiya gaya:', reason);
  });

  bot.on('end', (reason) => {
    if (afkInterval) clearInterval(afkInterval);
    console.log('Bot disconnect ho gaya:', reason, '- 10 seconds mein wapas join karega...');
    reconnectTimeout = setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => {
    console.log('Bot error:', err.message);
  });
}

createBot();
