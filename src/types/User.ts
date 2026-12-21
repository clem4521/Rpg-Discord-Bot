import { APIEmbed, APIEmbedField, APIEmbedImage, CommandInteraction, Interaction } from "discord.js";
import { mongodb } from "../config/MongoDBConfig.js";
import { Classes } from "./Classes.js";

export interface User{
    userID:string,
    class:string,
    health:number,
    coins:number
    level:number,
    exp:number
}


export async function hasAnAccount(interaction:CommandInteraction):Promise<boolean>{
    const db = await mongodb.db("test");
    const userDB = await db.collection<User>("Users").find({userID:interaction.user.id}).toArray();

    if(userDB.length === 0){
        return false;
    }
    return true;
}

export async function createNewAccount(classes:Classes,interaction:CommandInteraction):Promise<void>{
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

export async function userEmbed(interaction:CommandInteraction):Promise<APIEmbed>{
    const db = await mongodb.db("test");
    const userDB = await db.collection<User>("Users").find({userID:interaction.user.id}).toArray();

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

    return userEmbed;

}