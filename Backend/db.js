import mongoose from "mongoose";

async function connectDb(){
    try {
        mongoose.connect('mongodb://localhost:27017/Notes');
        console.log("moongoose connectes suuccessfully");
    } catch (error) {
        console.error(err)
    }
}

export default connectDb;