// register.js
import 'dotenv/config';
import { REST, Routes, SlashCommandBuilder } from 'discord.js';

// /tareas (modo: hoy | atrasadas) + opcionales persona/area
const commands = [
  new SlashCommandBuilder()
    .setName('tareas') // en minúsculas
    .setDescription('Consultar tareas desde Notion')
    .addStringOption(o =>
      o.setName('modo')
        .setDescription('hoy | atrasadas')
        .setRequired(true)
        .addChoices(
          { name: 'hoy', value: 'hoy' },
          { name: 'atrasadas', value: 'atrasadas' },
        ),
    )
    .addStringOption(o =>
      o.setName('persona').setDescription('Nombre del responsable en Notion'),
    )
    .addStringOption(o =>
      o.setName('area').setDescription('Área en Notion (Contenido, Marketing, etc.)'),
    ),
].map(c => c.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.BOT_TOKEN);

(async () => {
  try {
    // Global (aparece en todos los servidores donde esté tu bot)
    await rest.put(
      Routes.applicationCommands(process.env.APP_ID),
      { body: commands },
    );
    console.log('✅ Comando /tareas registrado');
  } catch (err) {
    console.error('❌ Error registrando comandos:', err);
    process.exit(1);
  }
})();
