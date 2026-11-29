import { SlashCommandSubcommandBuilder } from "discord.js";
import { BuildError, type SelectOptionFunctionality, type SelectOptionProcedure, type SubcommandFunctionality, type SubcommandProcedure } from "../classes/index.ts";

export async function aggregateSubcommands(mainId: string, fileList: string[]) {
	const mappings: { subcommandBuilders: SlashCommandSubcommandBuilder[], subcommandProcedureDictionary: Record<string, SubcommandProcedure> } = {
		subcommandBuilders: [],
		subcommandProcedureDictionary: {}
	};
	for (const fileName of fileList) {
		const subcommand = (await import(`../commands/${mainId}/${fileName}`)).default as SubcommandFunctionality;
		mappings.subcommandBuilders.push(subcommand.builder);
		mappings.subcommandProcedureDictionary[subcommand.builder.name] = subcommand.procedure;
	};
	return mappings;
};

export async function aggregateSelectOptionMap<T>(mainId: string, fileList: string[]) {
	const selectOptionMap: Record<string, SelectOptionProcedure<T>> = {};
	for (const fileName of fileList) {
		const option = (await import(`../selects/${mainId}/${fileName}`)).default as SelectOptionFunctionality<T>;
		if (option.name in selectOptionMap) {
			throw new BuildError(`duplicate select option name: ${option.name}`);
		}
		selectOptionMap[option.name] = option.execute;
	};
	return selectOptionMap;
}
