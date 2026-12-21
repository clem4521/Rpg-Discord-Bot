import { APIActionRowComponent, APISelectMenuOption, APIStringSelectComponent, CommandInteraction, ComponentType, StringSelectMenuInteraction } from "discord.js";
import { Command } from "../../types/Command.js";


export default class StartCommand implements Command{
    name: string;
    description: string;
    permessions: number[];
    dev: boolean;
    disable: boolean;
    
    constructor(){
        this.name = "start";
        this.description = "Start your journey";
        this.permessions = []
        this.dev = false;
        this.disable = false;
    }

    async execute(interaction:CommandInteraction): Promise<void> {

        const wizardOption:APISelectMenuOption = {
            label:"Wizard",
            value:"wizard",
            description:"Wiard Character"
        };
        const knightOption:APISelectMenuOption = {
            label:"Knight",
            value:"knight",
            description:"Knight Character"
        };
        const archerOption:APISelectMenuOption = {
            label:"Archer",
            value:"archer",
            description:"Archer Character"
        };
        

        const selectMenu:APIStringSelectComponent = {
            type:3,
            custom_id:"character_menu",
            options:[wizardOption,knightOption,archerOption]
        }

        const action:APIActionRowComponent<APIStringSelectComponent> = {
            type:1,
            components:[selectMenu]
        }

        const res = await interaction.reply({
			content: 'Choose your Character!',
			components: [action],
            ephemeral:true,
            withResponse:true
		});        
        const collector = res.resource?.message?.createMessageComponentCollector({
            componentType:ComponentType.StringSelect,
            time:60_000
        });

        collector?.on("collect",async (interaction:StringSelectMenuInteraction)=>{

            switch (interaction.values[0]) {
                case "wizard":
                    await interaction.update({content:'You had chosen to be a Wizard',components:[]});
                    break;
                case "knight":
                    await interaction.update({content:'You had chosen to be a Knight',components:[]});
                    break;
                case "archer":
                    await interaction.update({content:'You had chosen to be a Archer',components:[]});
                    break;
                default:
                    break;
            }
        })

    }
}