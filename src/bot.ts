import { Client,GatewayIntentBits,Events } from "discord.js";
import dotenv from "dotenv";
import { connectToMongoDB,disconnectFromMongoDB } from "./config/MongoDBConfig.js";
import dns from "node:dns";

dotenv.config({quiet:true});

const token = process.env.TOKEN;

const client = new Client({intents:[GatewayIntentBits.Guilds]});

client.on(Events.ClientReady,()=>{
    console.log(`${client.user?.username} is active`);
});

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

connectToMongoDB();

client.login(token);

process.on("SIGINT",async ()=>{
    console.log("Closing mongodb connection");
    await disconnectFromMongoDB();
})