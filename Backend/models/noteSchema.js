import mongoose from "mongoose";

const {Schema} = mongoose;

const notes = new Schema({
    title: {
        type : String,
        required: true
    },
    description:{
        type: String,
        required: true
    },
},
    {
        timestamps: true
    }
)

export default mongoose.model("notes",notes);

