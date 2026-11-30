const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot is running!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'mcpixelsmp.aternos.me',
    port: 45190,
    username: 'AFK_Bot_247'
  });

  bot.on('spawn', () => {
    console.log('Bot server mein join ho gaya hai!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 15000);
  });

  bot.on('end', () => {
    console.log('Bot disconnect ho gaya, 10 second mein dobara try karega...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('Error:', err.message));
}

createBot();
