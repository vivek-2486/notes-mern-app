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
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
},
    {
        timestamps: true
    }
)

export default mongoose.model("notes",notes);

