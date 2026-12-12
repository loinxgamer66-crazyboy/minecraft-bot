const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

let bot = null;
let reconnectTimeout;
let isConnecting = false;

app.get('/', (req, res) => {
  res.send(bot && bot.entity ? 'Bot server mein ONLINE hai!' : 'Bot server ka intezar kar raha hai...');
});

app.get('/join', (req, res) => {
  if (!isConnecting && (!bot || !bot.entity)) {
    createBot();
  }
  res.send('Bot check ho gaya!');
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Web server chalu ho gaya hai!');
});

process.on('uncaughtException', (err) => {
  console.log('Crash bacha liya gaya:', err.message);
});

process.on('unhandledRejection', (err) => {
  console.log('Promise error bacha liya gaya:', err.message);
});

function createBot() {
  if (isConnecting) return;
  if (bot && bot.entity) return;
  isConnecting = true;
  if (reconnectTimeout) clearTimeout(reconnectTimeout);

  bot = mineflayer.createBot({
    host: 'mcpixelsmp.aternos.me',
    username: 'AFK_Bot_247',
    version: '1.20.1',
    checkTimeoutInterval: 60000
  });

  let afkInterval;

  bot.on('spawn', () => {
    isConnecting = false;
    console.log('Bot server mein join ho gaya hai!');

    setTimeout(() => {
      if (bot && bot.entity) {
        bot.chat('/register botpass123');
      }
    }, 2000);

    setTimeout(() => {
      if (bot && bot.entity) {
        bot.chat('/login botpass123');
      }
    }, 4000);

    if (afkInterval) clearInterval(afkInterval);
    afkInterval = setInterval(() => {
      if (!bot || !bot.entity) return;
      bot.setControlState('jump', true);
      setTimeout(() => {
        if (bot && bot.entity) bot.setControlState('jump', false);
      }, 500);
    }, 15000);
  });

  bot.on('kicked', (reason) => {
    isConnecting = false;
    console.log('Bot ko kick kiya gaya:', reason);
  });

  bot.on('end', (reason) => {
    isConnecting = false;
    bot = null;
    if (afkInterval) clearInterval(afkInterval);
    console.log('Bot disconnect ho gaya:', reason, '- 10 seconds mein wapas try karega...');
    reconnectTimeout = setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => {
    isConnecting = false;
    console.log('Bot error:', err.message);
  });
}

createBot();
