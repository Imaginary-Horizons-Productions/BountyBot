import { ShardingManager, time } from "discord.js";
import { RunMode } from "./source/shared/json_serializers/DatabaseOptionsDictionary.ts";

const runMode = process.argv[2] as RunMode || RunMode.Development;
const log = console.log;

console.log = function () {
	log.apply(console, [`${time()} ${runMode} mode:`, ...arguments]);
}

const error = console.error;

console.error = function () {
	error.apply(console, [`${time()} ${runMode} mode:`, ...arguments]);
}
const manager = new ShardingManager("./source/bot.ts", {
	token: (await import("./config/auth.json", { with: { type: "json" } })).default.token,
	shardArgs: process.argv.slice(2)
});

manager.on("shardCreate", shard => console.log(`Launched shard ${shard.id}`));

manager.spawn();
