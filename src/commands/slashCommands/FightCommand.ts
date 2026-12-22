import { CommandInteraction } from "discord.js";
import { Command } from "../../types/Command.js";

export default class FightCommand implements Command{
    name: string;
    description: string;
    permessions: number[];
    dev: boolean;
    disable: boolean;

    constructor(){
        this.name = "fight";
        this.description = "Fight monsters";
        this.permessions = [];
        this.dev = false;
        this.disable = false;
    }

    async execute(interaction:CommandInteraction): Promise<void> {
        await interaction.reply({content:"Fighting"});
    }

}