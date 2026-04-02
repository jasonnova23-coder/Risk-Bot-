const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on('messageCreate', message => {
  if (message.author.bot) return;

  if (message.content.startsWith('!risk')) {
    const args = message.content.split(' ');

    if (args.length < 4) {
      return message.reply('Usage: !risk account risk% stoploss\nExample: !risk 5000 1 5');
    }

    const account = parseFloat(args[1]);
    const riskPercent = parseFloat(args[2]);
    const stopLoss = parseFloat(args[3]);

    if (isNaN(account) || isNaN(riskPercent) || isNaN(stopLoss)) {
      return message.reply('❌ Invalid numbers.');
    }

    const riskAmount = account * (riskPercent / 100);
    const positionSize = riskAmount / stopLoss;

    const embed = new EmbedBuilder()
      .setTitle('📊 Risk Calculator')
      .setColor('#00ff99')
      .addFields(
        { name: '💰 Risk Amount', value: `$${riskAmount.toFixed(2)}`, inline: true },
        { name: '📈 Position Size', value: positionSize.toFixed(2), inline: true }
      )
      .setFooter({ text: 'Risk management is your edge.' });

    message.reply({ embeds: [embed] });
  }
});

client.login(process.env.TOKEN);