import { APIEmbed, APIEmbedField, APIEmbedImage,User } from "discord.js";
import { mongodb } from "../config/MongoDBConfig.js";
import { Classes } from "./Classes.js";

export interface Player{
    userID:string,
    class:string,
    health:number,
    coins:number
    level:number,
    exp:number
}


export async function hasAnAccount(userID:string):Promise<boolean>{
    const db = await mongodb.db("test");
    const userDB = await db.collection<Player>("Users").find({userID:userID}).toArray();
    if(userDB.length === 0){
        return false;
    }
    return true;
}

export async function createNewAccount(classes:Classes,userID:string):Promise<void>{
    const db = await mongodb.db("test");
    const userDB = db.collection<Player>("Users");

    await userDB.insertOne({
        userID:userID,
        class:classes,
        health:100,
        coins:100,
        level:1,
        exp:0
    });
    
}

export async function userEmbed(user:User):Promise<APIEmbed>{
    const db = await mongodb.db("test");
    const userDB = await db.collection<Player>("Users").find({userID:user.id}).toArray();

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
        url:user.displayAvatarURL()!
    }

    const userEmbed:APIEmbed={
        color:1992512,
        title:`${user.displayName} Profile`,
        author:{
            name:user.displayName,
            icon_url:user.displayAvatarURL()??undefined
        },
        thumbnail:avatarURL,
        fields:[classLabel,coinsLabel,healthLabel,levelLabel,expLabel]
    }

    return userEmbed;

}