import { CommandInteraction } from "discord.js";
import { Command } from "../../types/Command.js";
import { mongodb } from "../../config/MongoDBConfig.js";
import { Player } from "../../types/User.js";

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
        const userID = interaction.user.id;

        const db = await mongodb.db("test");
        const userDB = await db.collection<Player>("Users").find({userID:userID}).toArray();
 
        const userHealth = userDB[0].health;

        const damage = Math.floor(Math.random()*10)+1;
    
        let newHealth;

        if(userHealth == 0){
            await interaction.reply({content:"You can fight a monster since your health is zero"});
            return;
        }

        if(damage >= userHealth){
            newHealth = userHealth - userHealth;
        }else{
            newHealth = userHealth - damage;
        }

        console.log(newHealth);
        
        await db.collection<Player>("Users").updateOne({userID:userID},{$set:{health:newHealth}}); 

        await interaction.reply({content:`You kill a zombie and lost ${damage} health`});
    }

}