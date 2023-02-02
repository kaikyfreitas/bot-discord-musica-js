const fs = require('fs');
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const { prefix } = require('./config.json');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates // Intent crucial para estados de voz
    ]
});

// Gerenciador de filas de música para múltiplos servidores
client.queue = new Map();

// Carregador de Comandos
client.commands = new Collection();
const commandFiles = fs.readdirSync('./src/commands').filter(file => file.endsWith('.js'));
for (const file of commandFiles) {
    const command = require(`./src/commands/${file}`);
    client.commands.set(command.name, command);
}

client.once('ready', () => {
    console.log(`✅ Bot de Música online como: ${client.user.tag}`);
});

client.on('messageCreate', message => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);
    if (!command) return;

    try {
        // Passamos o 'client' para ter acesso à fila de qualquer comando
        command.execute(message, args, client);
    } catch (error) {
        console.error(error);
        message.reply('Houve um erro ao tentar executar esse comando!');
    }
});

client.login(process.env.TOKEN);