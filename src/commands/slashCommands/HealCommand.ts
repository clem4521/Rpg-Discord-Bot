import { CommandInteraction, MessageFlags } from "discord.js";
import { Command } from "../../types/Command.js";
import { mongodb } from "../../config/MongoDBConfig.js";
import { Player } from "../../types/User.js";

export default class HealCommand implements Command{
    name: string;
    description: string;
    permessions: number[];
    dev: boolean;
    disable: boolean;

    constructor(){
        this.name = "heal"
        this.description = "Heal Your self"
        this.permessions = []
        this.dev = true
        this.disable = false
    }
    async execute(interaction:CommandInteraction): Promise<void> {
        const userID = interaction.user.id;
        
        const db = await mongodb.db("test");
        const userDB = await db.collection<Player>("Users").find({userID:userID}).toArray();
        const userHealth = userDB[0].health;

        const addHealth = userHealth + 10;

        await db.collection<Player>("Users").updateOne({userID:userID},{$set:{health:addHealth}}); 

        await interaction.reply({content:`${addHealth} health`,flags:MessageFlags.Ephemeral});

    }
}