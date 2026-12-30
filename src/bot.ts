import { Client,GatewayIntentBits,Events} from "discord.js";
import dotenv from "dotenv";
import { connectToMongoDB,disconnectFromMongoDB } from "./config/MongoDBConfig.js";
import dns from "node:dns";
import { BotReady } from "./events/BotReady.js";
import { CommandHandler } from "./handlers/CommandHandler.js";
import { RegisterCommands } from "./utils/RegisterCommands.js";
import { InteractionCreate } from "./events/InteractionCreate.js";

dotenv.config({quiet:true});

const token = process.env.TOKEN;

const client:Client = new Client({intents:[GatewayIntentBits.Guilds]});

//--Utils--//
const registerCommands = new RegisterCommands();

//--Handlers--//
const commandHandler = new CommandHandler();

//--Events--//
const botReady = new BotReady();
const interactionCreate = new InteractionCreate();

client.once(Events.ClientReady,botReady.execute);

client.on(Events.InteractionCreate,(interaction)=>{
	interactionCreate.execute(interaction,commandHandler.commands);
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

main();

process.once("SIGINT",async ()=>{
    console.log("Closing mongodb connection");
    await disconnectFromMongoDB();
    process.exit(0);
})