import { Colors, EmbedBuilder, InteractionContextType, MessageFlags } from 'discord.js';
import fs from "fs";
import { fileURLToPath } from 'url';
import { BOUNTYBOT_INVITE_URL } from '../../shared/constants.ts';
import { CommandFunctionality } from '../classes/index.ts';

const mainId = "about";
export default new CommandFunctionality(mainId, "Get BountyBot's description and contributors", null, false, [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel], 3000,
	/** Get BountyBot's description and contributors */
	async (interaction, theater, isDevMode) => {
		fs.promises.stat(fileURLToPath(import.meta.url)).then(stats => {
			const avatarURL = interaction.client.user.avatarURL();
			interaction.reply({
				embeds: [
					new EmbedBuilder().setColor(Colors.Blurple)
						.setAuthor({ name: "Imaginary Horizons Productions", iconURL: "https://cdn.discordapp.com/icons/353575133157392385/c78041f52e8d6af98fb16b8eb55b849a.png", url: "https://discord.gg/3QqFqHc" })
						.setTitle("About BountyBot (v2.12.0fib)")
						.setURL(BOUNTYBOT_INVITE_URL)
						.setThumbnail(avatarURL)
						.setDescription("BountyBot is a Discord bot that facilitates community interaction by allowing users to create server-wide quests and rewarding active server particpation.")
						.addFields(
							{ name: "Design & Engineering", value: "Nathaniel Tseng ( <@106122478715150336> | [Bluesky](https://bsky.app/profile/arcane-ish.bsky.social) )" },
							{ name: "Engineering", value: "Lucas Ensign ( <@112785244733628416> )" },
							{ name: "Art", value: "Ryan Rivera ( [Twitter](https://twitter.com/rymmage) )\nAngela Lee ( [Website](https://www.angelasylee.com/) )" },
							{ name: "Embed Thumbnails", value: "[game-icons.net](https://game-icons.net/)" }
						)
						.setFooter({ text: "Click \"About BountyBot\" to add BountyBot to your own server! Click \"Imaginary Horizons Productions\" to go to the BountyBot announcements channel!", iconURL: avatarURL ?? undefined })
						.setTimestamp(stats.mtime)
				],
				flags: MessageFlags.Ephemeral
			})
		});
	}
);
