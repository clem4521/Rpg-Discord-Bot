import { Client, Collection } from "discord.js";
import { Handler } from "../utils/Handler.js";
import  path from "node:path";
import fs from "node:fs";
import { Command } from "../utils/Command.js";
import { fileURLToPath, pathToFileURL } from 'node:url';

//TODO:Put it in a separate file
export const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);
export const commandsFolder = path.resolve(__dirname,'../commands/slashCommands');

export class CommandHandler implements Handler{
   commands:Collection<string,Command>;

    constructor(){
        this.commands = new Collection;
    }

    async execute(): Promise<void> {
        const commandFiles = fs.readdirSync(commandsFolder);
        for(const file of commandFiles){
            const file_path = path.join(commandsFolder,file);
            const module = await import(pathToFileURL(file_path).href);
                        
            const CommandClass = module.default;
            const slashCommand = new CommandClass();
            
            if(slashCommand && typeof slashCommand.execute === "function" && typeof slashCommand.name === "string"){
                this.commands.set(slashCommand.name,slashCommand as Command)
            }else{
                console.log(`[WARNING] The command at ${file_path} is missing a required "data" or "execute" property.`);
            }
        }
    }
}