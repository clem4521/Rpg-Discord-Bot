import { CommandInteraction } from "discord.js";
import { Command } from "../../types/Command.js";

export default class TestCommand implements Command{
    name: string;
    description: string;
    permessions: number[];
    dev: boolean;
    disable: boolean;
    
    constructor(){
        this.name = "test";
        this.description = "Just a test slash command";
        this.permessions = [];
        this.dev = true;
        this.disable = false;
    }
    
    async execute(interaction:CommandInteraction): Promise<void> {
        interaction.reply("Just a test");
    }

}