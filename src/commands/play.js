const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const ytdl = require('ytdl-core');
const ytSearch = require('yt-search');

module.exports = {
    name: 'play',
    description: 'Toca uma música do YouTube no canal de voz.',
    async execute(message, args, client) {
        const voiceChannel = message.member.voice.channel;
        if (!voiceChannel) {
            return message.channel.send('Você precisa estar em um canal de voz para tocar música!');
        }

        const permissions = voiceChannel.permissionsFor(message.client.user);
        if (!permissions.has('CONNECT') || !permissions.has('SPEAK')) {
            return message.channel.send('Preciso de permissão para entrar e falar no seu canal de voz!');
        }

        if (!args.length) {
            return message.channel.send('Você precisa me dizer o que tocar!');
        }

        const serverQueue = client.queue.get(message.guild.id);
        let songInfo;

        // Valida se é um link ou busca pelo nome
        if (ytdl.validateURL(args[0])) {
            songInfo = await ytdl.getInfo(args[0]);
        } else {
            const { videos } = await ytSearch(args.join(' '));
            if (!videos.length) return message.channel.send('Não encontrei nenhuma música com esse nome!');
            songInfo = await ytdl.getInfo(videos[0].url);
        }

        const song = {
            title: songInfo.videoDetails.title,
            url: songInfo.videoDetails.video_url,
        };

        if (!serverQueue) {
            const queueContruct = {
                textChannel: message.channel,
                voiceChannel: voiceChannel,
                connection: null,
                songs: [],
                player: createAudioPlayer(),
                playing: true,
            };

            client.queue.set(message.guild.id, queueContruct);
            queueContruct.songs.push(song);

            try {
                const connection = joinVoiceChannel({
                    channelId: voiceChannel.id,
                    guildId: message.guild.id,
                    adapterCreator: message.guild.voiceAdapterCreator,
                });
                queueContruct.connection = connection;
                connection.subscribe(queueContruct.player);
                play(message.guild, queueContruct.songs[0], client);
            } catch (err) {
                console.log(err);
                client.queue.delete(message.guild.id);
                return message.channel.send(err);
            }
        } else {
            serverQueue.songs.push(song);
            return message.channel.send(`**${song.title}** foi adicionada à fila!`);
        }
    },
};

function play(guild, song, client) {
    const serverQueue = client.queue.get(guild.id);
    if (!song) {
        serverQueue.connection.destroy();
        client.queue.delete(guild.id);
        return;
    }

    const stream = ytdl(song.url, { filter: 'audioonly' });
    const resource = createAudioResource(stream);

    serverQueue.player.play(resource);
    serverQueue.textChannel.send(`Começando a tocar: **${song.title}**`);

    serverQueue.player.once(AudioPlayerStatus.Idle, () => {
        serverQueue.songs.shift();
        play(guild, serverQueue.songs[0], client);
    });
}