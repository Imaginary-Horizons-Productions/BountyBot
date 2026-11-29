import { SlashCommandStringOption } from "discord.js";
import { SubcommandFunctionality } from "../../classes/index.ts";

const subcommandOption = new SlashCommandStringOption();

export default new SubcommandFunctionality("", "",
	async function subcommandProcedure(interaction, theater, isDevMode, logicLayer) {

	}
).setOptions(
	subcommandOption
);
