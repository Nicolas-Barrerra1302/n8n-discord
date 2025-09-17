import 'dotenv/config';
import { Client, GatewayIntentBits, Partials } from 'discord.js';
import fetch from 'node-fetch';

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
  partials: [Partials.Channel],
});

client.once('ready', () => console.log(`✅ Bot listo: ${client.user.tag}`));

client.on('interactionCreate', async (i) => {
  if (!i.isChatInputCommand()) return;
  if (i.commandName !== 'tareas') return;

  const modo = i.options.getString('modo'); // 'hoy'
  await i.deferReply({ ephemeral: false });

  try {
    const r = await fetch(process.env.N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modo, channelId: i.channelId })
    });
    const data = await r.json(); // espera { content: "texto a enviar" }
    await i.editReply({ content: data.content || '✅ Sin resultados.' });
  } catch (e) {
    console.error(e);
    await i.editReply('❌ Error consultando tareas.');
  }
});

client.login(process.env.BOT_TOKEN);
