import { Client,GatewayIntentBits,Events } from "discord.js";
import dotenv from "dotenv";

dotenv.config({quiet:true});

const token = process.env.TOKEN;

const client = new Client({intents:[GatewayIntentBits.Guilds]});

client.on(Events.ClientReady,()=>{
    console.log(`${client.user?.username} is active`);
});

client.login(token);