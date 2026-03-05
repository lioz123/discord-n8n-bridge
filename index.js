require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const axios = require('axios');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag}! Listening for messages...`);
});

client.on('messageCreate', async (message) => {
  // 1. Ignore if message is from a bot
  if (message.author.bot) return;

  // 2. Prepare the data for n8n
  const payload = {
    author: message.author.username,
    content: message.content,
    channel: message.channel.name,
    timestamp: new Date()
  };

  // 3. Send it to n8n via Webhook
  try {
    await axios.post(process.env.N8N_WEBHOOK_URL, payload);
    console.log(`Sent message from ${message.author.username} to n8n`);
  } catch (err) {
    console.error('Error forwarding to n8n:', err.message);
  }
});

client.login(process.env.DISCORD_TOKEN);