import moongoose from 'mongoose';

const userSchema = new moongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    }
})

const userModal = moongoose.model("userModal",userSchema);
export default userModal;