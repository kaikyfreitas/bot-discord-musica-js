module.exports = {
    name: 'skip',
    description: 'Pula para a próxima música na fila.',
    execute(message, args, client) {
        const serverQueue = client.queue.get(message.guild.id);
        if (!message.member.voice.channel) return message.channel.send('Você precisa estar em um canal de voz para pular a música!');
        if (!serverQueue) return message.channel.send('Não há nenhuma música que eu possa pular!');

        // .stop() no player faz com que ele entre no estado Idle, acionando o evento para tocar a próxima música.
        serverQueue.player.stop();
        message.channel.send('Música pulada!');
    },
};