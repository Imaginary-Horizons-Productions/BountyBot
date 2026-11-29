import { ApplicationCommandType, InteractionContextType, PermissionsBitField, SlashCommandSubcommandBuilder } from 'discord.js';
import * as fs from 'fs';
import type { CommandFunctionality, ContextMenuFunctionality } from '../source/frontend/classes/index.ts';
import { commandFiles } from '../source/frontend/commands/_commandDictionary.ts';
import { contextMenuFiles } from '../source/frontend/context_menus/_contextMenuDictionary.ts';
import { sentenceListEN } from '../source/frontend/shared/stringConstructors.ts';

const contextDictionary = {
	[InteractionContextType.BotDM]: "DMs",
	[InteractionContextType.Guild]: "Servers",
	[InteractionContextType.PrivateChannel]: "Group DMs"
}

let text = "";

if (commandFiles.length > 0) {
	text += "## Slash Commands\n";
	for (const filename of commandFiles) {
		const command = (await import(`./../source/frontend/commands/${filename}`)).default as CommandFunctionality;
		text += `### /${command.mainId}\n`;
		if (command.isPremium) {
			text += `> 💎 Premium Command 💎\n\n`
		}
		if (command.builder.contexts) {
			text += `> Usable in: ${sentenceListEN(command.builder.contexts.map(context => contextDictionary[context]))}\n\n`;
		}
		if (command.cooldown === 1000) {
			text += `> Cooldown: 1 second\n\n`;
		} else {
			text += `> Cooldown: ${command.cooldown / 1000} seconds\n\n`
		}
		if (command.builder.default_member_permissions) {
			text += `> Permission Level: ${new PermissionsBitField(BigInt(command.builder.default_member_permissions)).toArray().join(", ")}\n\n`;
		}
		if (!command.builder.options[0] || !(command.builder.options[0] instanceof SlashCommandSubcommandBuilder)) {
			text += `${command.builder.description}\n`;
		}
		for (const optionData of command.builder.options) {
			let optionName = "#### ";
			if (optionData instanceof SlashCommandSubcommandBuilder) {
				optionName += `/${command.mainId} ${optionData.name}\n`;
			} else {
				// @ts-expect-error Discord.js types incorrect
				if (optionData.required) {
					// @ts-expect-error Discord.js types incorrect
					optionName += `${optionData.name}\n`;
				} else {
					// @ts-expect-error Discord.js types incorrect
					optionName += `${optionData.name} (optional)\n`;
				}
			}
			text += optionName;
			// @ts-expect-error Discord.js types incorrect
			if (optionData.choices?.length > 0) {
				// @ts-expect-error Discord.js types incorrect
				text += `> Choices: \`${optionData.choices.map(choice => choice.name).join("`, `")}\`\n\n`;
			}
			// @ts-expect-error Discord.js types incorrect
			text += `${optionData.description}\n`;
		}
	}
}

if (contextMenuFiles.length > 0) {
	text += "## Context Menu Options\n";
	for (const file of contextMenuFiles) {
		const contextMenu = (await import(`./../source/frontend/context_menus/${file}`)).default as ContextMenuFunctionality;
		text += `### ${contextMenu.builder.type === ApplicationCommandType.User ? "User -> Apps" : "Message -> Apps"} -> ${contextMenu.mainId}\n`;
		if (contextMenu.isPremium) {
			text += `> 💎 Premium Feature 💎\n\n`
		}
		if (contextMenu.builder.contexts) {
			text += `> Usable in: ${sentenceListEN(contextMenu.builder.contexts.map(context => contextDictionary[context]))}\n\n`;
		}
		if (contextMenu.cooldown === 1000) {
			text += `> Cooldown: 1 second\n\n`;
		} else {
			text += `> Cooldown: ${contextMenu.cooldown / 1000} seconds\n\n`
		}
		if (contextMenu.builder.default_member_permissions) {
			text += `> Permission Level: ${new PermissionsBitField(BigInt(contextMenu.builder.default_member_permissions)).toArray().join(", ")}\n\n`;
		}
	}
}

fs.writeFile('wiki/Commands.md', text, (error) => {
	if (error) {
		console.error(error);
	}
});
