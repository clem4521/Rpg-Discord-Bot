import { CommandHandler } from "../handlers/CommandHandler.js";
import { REST, Routes } from "discord.js";

export class RegisterCommands{
    commands:{name:string,description:string}[] = [];

    constructor(){}

    async execute(commandHandler:CommandHandler){
        await commandHandler.execute();

        this.commands = commandHandler.commands.map(command => ({
            name: command.name,
            description: command.description
        }));

        const token = process.env.TOKEN;
        const clientId = process.env.CLIENTID;

        if (!token || !clientId) {
            throw new Error("TOKEN or CLIENTID is missing.");
        }

        const rest = new REST({ version: "10" }).setToken(token);

        try {
            console.log(`Started refreshing ${this.commands.length} application commands.`);

            const data: any = await rest.put(
                Routes.applicationCommands(clientId),
                { body: this.commands }
            );

            console.log(`Successfully reloaded ${data.length} application commands.`);

        } catch (error) {
            console.error("Failed to register commands:", error);
            throw error;
        }
    }
}