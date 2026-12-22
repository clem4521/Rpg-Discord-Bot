import {  CommandInteraction } from "discord.js";
import { Command } from "../../types/Command.js";
import { hasAnAccount, userEmbed } from "../../types/User.js";

export default class ProfileCommand implements Command{
    name: string;
    description: string;
    permessions: number[];
    dev: boolean;
    disable: boolean;

    constructor(){
        this.name = "profile",
        this.description = "User profile"
        this.permessions = [];
        this.dev = false;
        this.disable = false
    }

    async execute(interaction:CommandInteraction): Promise<void> {
        if(!hasAnAccount(interaction.user.id)){
            await interaction.reply({
                content:'You need to create an account to use this command',
                ephemeral:true
            });
            return;
        }
        await interaction.reply({embeds:[await userEmbed(interaction.user)]});
    }

}