import { CommandHandler } from "../handlers/CommandHandler.js";
import { REST, Routes } from "discord.js";

export class RegisterCommands{
    commands:{name:string,description:string,dev:boolean}[] = [];
    globalCommands:{name:string,description:string}[] = [];
    devCommands:{name:string,description:string}[] = [];

    constructor(){}

    async execute(commandHandler:CommandHandler){
        await commandHandler.execute();

       this.commands = commandHandler.commands.map(command => {
            const cmd = {
                name: command.name,
                description: command.description,
                dev: command.dev
            };

            if (cmd.dev) {
                this.devCommands.push(cmd);
            } else {
                this.globalCommands.push(cmd);
            }

            return cmd;
        });
        

        const token = process.env.TOKEN;
        const clientId = process.env.CLIENTID;

        if (!token || !clientId) {
            throw new Error("TOKEN or CLIENTID is missing.");
        }

        const rest = new REST({ version: "10" }).setToken(token);

        if(process.argv[2] === "register:global"){
            try {
                console.log(`Started refreshing ${this.globalCommands.length} application commands.`);

                const data: any = await rest.put(
                    Routes.applicationCommands(clientId),
                    { body: this.globalCommands }
                );

                console.log(`Successfully reloaded ${data.length} application commands.`);

            } catch (error) {
                console.error("Failed to register commands:", error);
                throw error;
            }
        }else if(process.argv[2] === "register:dev"){
            try {
                console.log(`Started refreshing ${this.devCommands.length} application commands.`);

                const data: any = await rest.put(
                    Routes.applicationGuildCommands(clientId,process.env.DEVGUILDID!),
                    { body: this.devCommands }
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