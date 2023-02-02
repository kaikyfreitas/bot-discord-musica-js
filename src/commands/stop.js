module.exports = {
    name: 'stop',
    description: 'Para a música e limpa a fila.',
    execute(message, args, client) {
        const serverQueue = client.queue.get(message.guild.id);
        if (!message.member.voice.channel) return message.channel.send('Você precisa estar em um canal de voz para parar a música!');
        if (!serverQueue) return message.channel.send('Não há nenhuma música para eu parar!');

        serverQueue.songs = []; // Limpa a fila
        serverQueue.connection.destroy(); // Desconecta
        client.queue.delete(message.guild.id); // Deleta a entrada da fila no mapa
        message.channel.send('Música parada e fila limpa!');
    },
};