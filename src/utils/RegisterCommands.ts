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

        if(process.argv[2] === "register"){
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
        }else if(process.argv[2] === "delete"){
            try {
                const cmds:any = await rest.get(Routes.applicationCommands(clientId));
                if(cmds.length == 0 ){
                    console.log("There is no commands to delete");
                    return;
                }
                const data:any = await rest.put(Routes.applicationCommands(clientId),{body:[]});
                console.log(`All commands were deleted \n`,data);
            } catch (error) {
                console.error(`Failed to delete all commands.\n`,error);
            }
        }
    }
}