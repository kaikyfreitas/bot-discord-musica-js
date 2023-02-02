# Bot de Música para Discord (JavaScript)

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![discord.js](https://img.shields.io/badge/discord.js-v14.15-7289DA?logo=discord)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Um bot para Discord focado em tocar músicas de alta qualidade do YouTube diretamente em canais de voz. Possui um sistema de fila por servidor e comandos essenciais para controle da reprodução.

## ✨ Features

-   **Tocar Música:** Toca áudio de vídeos do YouTube através de um link ou de uma busca por nome.
-   **Fila por Servidor:** Gerencia uma fila de músicas independente para cada servidor em que está.
-   **Controles de Reprodução:** Comandos para `play`, `skip` (pular) e `stop` (parar e limpar a fila).
-   **Busca Integrada:** Se não for um link, o bot busca no YouTube e toca o primeiro resultado.

## ⚠️ Pré-requisitos

-   **Node.js v16.9.0 ou superior.**
-   **FFmpeg:** O bot depende do FFmpeg para processamento de áudio. O pacote `ffmpeg-static` deve cuidar disso, mas em alguns sistemas pode ser necessária uma instalação manual.
-   **Permissões no Discord:** O cargo do bot no servidor precisa das permissões de **Conectar** e **Falar** nos canais de voz.

## 📦 Instalação e Configuração

1.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd bot-discord-musica-js
    npm install
    ```

2.  **Configure suas credenciais:**
    -   Crie um arquivo `.env` na raiz do projeto.
    -   Adicione seu token: `TOKEN=SEU_TOKEN_DO_DISCORD_AQUI`

## ▶️ Como Executar

Use `node .` para iniciar o bot.

```bash
node index.js