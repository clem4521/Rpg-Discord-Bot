import { CommandInteraction } from "discord.js";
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

export async function createNewAccount(classes:Classes,interaction:CommandInteraction){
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