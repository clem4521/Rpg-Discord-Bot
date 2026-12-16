import { Client } from "discord.js";

export class BotReady{
    async execute(client:Client): Promise<void> {
        console.log(`${client.user?.username} had started.`);
    }
}