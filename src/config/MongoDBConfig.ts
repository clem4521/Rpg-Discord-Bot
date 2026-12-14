import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config({quiet:true});

const mongodb_url = process.env.MONGODB_URL!;

export const mongodb = new MongoClient(mongodb_url);

export async function connectToMongoDB():Promise<void> {
  try {
    await mongodb.connect();
    console.log("Connected to MongoDB successfully!");
  } catch (err) {
    console.dir(err);
  }
}

export async function disconnectFromMongoDB() {
  await mongodb.close();
}
