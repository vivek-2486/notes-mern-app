import jwt from 'jsonwebtoken'
import config from '../config.js'

export async function authToken(req,res,next){

    const authHeader = req.headers['authorization'];
    console.log('--------------',authHeader)
    const token = authHeader && authHeader.split(" ")[1];

    if(!token) return res.status(401).json({message: "access denied: No token provided"});

    jwt.verify(token,config.jsonwebtoken, (err,user) =>{
        if(err) {
            return res.status(403).json({ message: "Token is not valid" })
        }
        console.log(user)
        req.user = user;
        next();
    })
}