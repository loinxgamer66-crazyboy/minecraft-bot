const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot is running!'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is listening on port ${PORT}`);
});

function createBot() {
  const bot = mineflayer.createBot({
    host: 'mcpixelsmp.aternos.me',
    port: 45190,
    username: 'AFK_Bot_247',
    version: '1.20.1',
    checkTimeoutInterval: 60000
  });

  let jumpInterval;

  bot.on('spawn', () => {
    console.log('Bot server mein join ho gaya hai!');
    setTimeout(() => {
      bot.chat('/register botpass123 botpass123');
      bot.chat('/login botpass123');
    }, 2000);

    if (jumpInterval) clearInterval(jumpInterval);
    jumpInterval = setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 15000);
  });

  bot.on('end', () => {
    if (jumpInterval) clearInterval(jumpInterval);
    console.log('Bot disconnect ho gaya, 10 second mein dobara try karega...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('Error:', err.message));
}

createBot();
