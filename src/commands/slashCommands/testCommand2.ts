import { CommandInteraction } from "discord.js";
import { Command } from "../../utils/Command.js";

export default class TestCommand2 implements Command{
    name: string;
    description: string;
    permessions: number[];
    dev: boolean;
    disable: boolean;
    
    constructor(){
        this.name = "test2";
        this.description = "Just a test 2 slash command";
        this.permessions = [];
        this.dev = true;
        this.disable = false;
    }
    
    async execute(interaction:CommandInteraction): Promise<void> {
        interaction.reply("Just a test 2");
    }

}