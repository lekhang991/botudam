const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = "MTQ5OTAzNDYyMzUyNTc4MTY4Ng.GSRQAf.MQc6yoL5bBLItv3m5Xzdevs7pBzehO4fYWxO2c";

// danh sách emoji
const emojis = ["🔥","❤️","👍","😎"];

// phản hồi theo từ khóa
function getReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes("chào")) return "Chào bạn 😄";
  if (msg.includes("haiz")) return "Có chuyện gì thế 😢";
  if (msg.includes("buồn quá")) return "Lạc quan lên nha🔥";
  if (msg.includes("người yêu thầy")) return "Gọi mình đó hả 🤖";
  
  return null; // không match thì không reply
}

client.on("ready", () => {
  console.log(`Bot online: ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  try {
    // 🎯 1. Auto thả emoji random
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    await message.react(emoji);

    // 💬 2. Auto reply nếu có từ khóa
    const reply = getReply(message.content);
    if (reply) {
      await message.reply(reply);
    }

  } catch (err) {
    console.error(err);
  }
});

client.login(TOKEN);