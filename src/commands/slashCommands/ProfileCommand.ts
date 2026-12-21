import { APIEmbed, APIEmbedField, APIEmbedImage, CommandInteraction } from "discord.js";
import { Command } from "../../types/Command.js";
import { mongodb } from "../../config/MongoDBConfig.js";
import { User } from "../../types/User.js";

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
        const db = await mongodb.db("test");
        const userDB = await db.collection<User>("Users").find({userID:interaction.user.id}).toArray();

        if(userDB.length === 0){
            await interaction.reply({
                content:'You need to create an account to use this command',
                ephemeral:true
            });
            return;
        }

        const classLabel:APIEmbedField = {
            name:"Class",
            value:userDB[0].class.toUpperCase()
        }
        const coinsLabel:APIEmbedField = {
            name:"Coins",
            value:userDB[0].coins.toString()
        }

        const healthLabel:APIEmbedField = {
            name:"Health",
            value:userDB[0].health.toString()
        }

        const levelLabel:APIEmbedField = {
            name:"Level",
            value:userDB[0].level.toString()
        }
        const expLabel:APIEmbedField = {
            name:"Exp",
            value:userDB[0].exp.toString()
        }

        const avatarURL:APIEmbedImage = {
            url:interaction.user.displayAvatarURL()!
        }

        const userEmbed:APIEmbed={
            color:1992512,
            title:`${interaction.user.displayName} Profile`,
            author:{
                name:interaction.user.displayName,
                icon_url:interaction.user.displayAvatarURL()??undefined
            },
            thumbnail:avatarURL,
            fields:[classLabel,coinsLabel,healthLabel,levelLabel,expLabel]
        }
        await interaction.reply({embeds:[userEmbed]});
    }

}