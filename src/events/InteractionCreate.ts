import { Collection, MessageFlags } from "discord.js";
import { Command } from "../types/Command.js";

export class InteractionCreate{
    async execute(interaction:any,commands:Collection<string,Command>): Promise<void> {
        if (!interaction.isChatInputCommand()) return;
        
            const command = commands.get(interaction.commandName);
        
            if (!command) {
                console.error(`No command matching ${interaction.commandName} was found.`);
                return;
            }
            try {
                if(command.disable){
                    interaction.reply({content:'Command is disable',flags:MessageFlags.Ephemeral});
                    return;
                }
                await command.execute(interaction);
            } catch (error) {
                console.error(error);
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({
                        content: 'There was an error while executing this command!',
                        flags: MessageFlags.Ephemeral,
                    });
                } else {
                    await interaction.reply({
                        content: 'There was an error while executing this command!',
                        flags: MessageFlags.Ephemeral,
                    });
                }
            }
    }
}