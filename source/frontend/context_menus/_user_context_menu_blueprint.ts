import { InteractionContextType } from 'discord.js';
import type { LogicLayer } from '../../logic';
import { UserContextMenuFunctionality } from '../classes/index.ts';

let logicLayer: LogicLayer;

const mainId = "";
export default new UserContextMenuFunctionality(mainId, null, false, [InteractionContextType.Guild], 3000,
	/** Specs */
	async (interaction, theater, isDevMode) => {

	}
).setLogicLinker(logicBlob => {
	logicLayer = logicBlob;
});
