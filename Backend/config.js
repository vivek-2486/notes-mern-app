import dotenv from 'dotenv'

dotenv.config()

if(!process.env.VITE_MONGODB_URI){
    throw new Error ("Mongo uri s not found");
}
if(!process.env.VITE_JWT_SECRET){
    throw new Error ("Mongo uri s not found");
}
const config = {
    MONGO_URI : process.env.VITE_MONGODB_URI,
    jsonwebtoken : process.env.VITE_JWT_SECRET
}


export default config;