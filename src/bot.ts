import { Client,GatewayIntentBits,Events, MessageFlags } from "discord.js";
import dotenv from "dotenv";
import { connectToMongoDB,disconnectFromMongoDB } from "./config/MongoDBConfig.js";
import dns from "node:dns";
import { BotReady } from "./events/BotReady.js";
import { CommandHandler } from "./handlers/CommandHandler.js";
import { RegisterCommands } from "./utils/RegisterCommands.js";

dotenv.config({quiet:true});

const token = process.env.TOKEN;

const client:Client = new Client({intents:[GatewayIntentBits.Guilds]});

//--Utils--//
const registerCommands = new RegisterCommands();

//--Handlers--//
const commandHandler = new CommandHandler();

//--Events--//
const botReady = new BotReady();

client.once(Events.ClientReady,botReady.execute);

//TODO:Put the call back function in a separate file
client.on(Events.InteractionCreate,async (interaction)=>{
    if (!interaction.isChatInputCommand()) return;

	const command = commandHandler.commands.get(interaction.commandName);

	if (!command) {
		console.error(`No command matching ${interaction.commandName} was found.`);
		return;
	}
	try {
		if(command.disable){
			interaction.reply({content:'Command is disable',flags:MessageFlags.Ephemeral});
			return;
		}
		await command.execute(interaction);
	} catch (error) {
		console.error(error);
		if (interaction.replied || interaction.deferred) {
			await interaction.followUp({
				content: 'There was an error while executing this command!',
				flags: MessageFlags.Ephemeral,
			});
		} else {
			await interaction.reply({
				content: 'There was an error while executing this command!',
				flags: MessageFlags.Ephemeral,
			});
		}
	}
});

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

async function main() {
	switch (process.argv[2]) {
		case "register:global":
		case "register:dev":
		case "delete":
			await registerCommands.execute(commandHandler);
			return;
		default:
			break;
	}

    await commandHandler.execute();
    connectToMongoDB();
    client.login(token);
}

console.log(process.argv[2]);
main();

process.once("SIGINT",async ()=>{
    console.log("Closing mongodb connection");
    await disconnectFromMongoDB();
    process.exit(0);
})