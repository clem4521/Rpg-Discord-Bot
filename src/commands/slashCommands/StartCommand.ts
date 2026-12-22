import { CommandInteraction, ComponentType, MessageFlags, StringSelectMenuInteraction } from "discord.js";
import { Command } from "../../types/Command.js";
import { mongodb } from "../../config/MongoDBConfig.js";
import { createNewAccount, Player } from "../../types/User.js";
import { Classes, classesMenuAction } from "../../types/Classes.js";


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
        const db = await mongodb.db("test");
        const userDB = await db.collection<Player>("Users").find({userID:interaction.user.id}).toArray();

        const userID = interaction.user.id;

        if(userDB.length == 1){
            await interaction.reply({content:'You already created an account',flags:MessageFlags.Ephemeral});
            return;
        }

        const res = await interaction.reply({
			content: 'Choose your Character!',
			components: [classesMenuAction],
            flags:MessageFlags.Ephemeral,
            withResponse:true
		});        

        const collector = res.resource?.message?.createMessageComponentCollector({
            componentType:ComponentType.StringSelect,
            time:60_000
        });

        collector?.on("collect",async (inter:StringSelectMenuInteraction)=>{
            switch (inter.values[0]) {
                case Classes.Wiard:
                    await createNewAccount(Classes.Wiard,userID);
                    await inter.update({content:'You had chosen to be a Wizard',components:[]});
                    break;
                case Classes.Knight:
                    await createNewAccount(Classes.Knight,userID);
                    await inter.update({content:'You had chosen to be a Knight',components:[]});
                    break;
                case Classes.Archer:
                    await createNewAccount(Classes.Archer,userID);
                    await inter.update({content:'You had chosen to be a Archer',components:[]});
                    break;
                default:
                    break;
            }
        });
    }
}