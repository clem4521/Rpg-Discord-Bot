import { CommandInteraction, ComponentType, StringSelectMenuInteraction } from "discord.js";
import { Command } from "../../types/Command.js";
import { mongodb } from "../../config/MongoDBConfig.js";
import { User } from "../../types/User.js";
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
        const userDB = await db.collection<User>("Users").find({userID:interaction.user.id}).toArray();

        if(userDB.length == 1){
            await interaction.reply({content:'You already created an account',ephemeral:true});
            return;
        }

        const res = await interaction.reply({
			content: 'Choose your Character!',
			components: [classesMenuAction],
            ephemeral:true,
            withResponse:true
		});        

        const collector = res.resource?.message?.createMessageComponentCollector({
            componentType:ComponentType.StringSelect,
            time:60_000
        });

        collector?.on("collect",async (inter:StringSelectMenuInteraction)=>{
            switch (inter.values[0]) {
                case Classes.Wiard:
                    await this.createNewAccount(Classes.Wiard,interaction)
                    await inter.update({content:'You had chosen to be a Wizard',components:[]});
                    break;
                case Classes.Knight:
                    await this.createNewAccount(Classes.Knight,interaction)
                    await inter.update({content:'You had chosen to be a Knight',components:[]});
                    break;
                case Classes.Archer:
                    await this.createNewAccount(Classes.Archer,interaction)
                    await inter.update({content:'You had chosen to be a Archer',components:[]});
                    break;
                default:
                    break;
            }
        });
    }
    
    async createNewAccount(classes:Classes,interaction:CommandInteraction){
        const db = await mongodb.db("test");
        const userDB = db.collection<User>("Users");

        await userDB.insertOne({
            userID:interaction.user.id,
            class:classes,
            health:100,
            coins:100,
            level:1,
            exp:0
        });
    }
}