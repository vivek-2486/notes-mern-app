import mongoose from "mongoose";
import config from "./config.js";

async function connectDb(){
    try {
        mongoose.connect(config.MONGO_URI);
        console.log("moongoose connectes suuccessfully ",config.MONGO_URI);
    } catch (error) {
        console.error(err)
    }
}

export default connectDb;