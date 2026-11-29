import { InteractionContextType, MessageFlags, PermissionFlagsBits, unorderedList } from 'discord.js';
import type { LogicLayer } from '../../logic';
import { CommandFunctionality } from '../classes/index.ts';
import { attachOverflowingContentAsFile, commandMention } from '../shared/index.ts';

let logicLayer: LogicLayer;

const mainId = "inventory";
export default new CommandFunctionality(mainId, "Show your inventory of usable items", PermissionFlagsBits.ViewChannel, false, [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel], 3000,
	async (interaction, theater, isDevMode) => {
		logicLayer.items.getInventory(interaction.user.id).then(inventoryMap => {
			let content = `Here are the items in your inventory (use them with ${commandMention("item")}):\n`;
			if (inventoryMap.size > 0) {
				content += unorderedList(Array.from(inventoryMap.entries()).map(([itemName, count]) => `${itemName} x ${count}`));
			} else {
				content += "(None yet, do some bounties to find some!)";
			}
			interaction.reply(attachOverflowingContentAsFile(content, { flags: MessageFlags.Ephemeral }, "inventory.txt"));
		});
	}
).setLogicLinker(logicBlob => {
	logicLayer = logicBlob;
});
