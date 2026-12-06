import { InteractionContextType, MessageFlags } from 'discord.js';
import { CommandFunctionality } from '../classes/index.ts';

const mainId = "data-policy";
export default new CommandFunctionality(mainId, "Get a link to BountyBot's data policy page", null, false, [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel], 3000,
	/** Link the user to the repo Data Policy wiki page (automatically updated) */
	async (interaction, theater, isDevMode) => {
		interaction.reply({ content: "Here's a [link to the BountyBot Data Policy page](<https://github.com/Imaginary-Horizons-Productions/BountyBot/wiki/Data-Policy>).", flags: MessageFlags.Ephemeral });
	}
);
