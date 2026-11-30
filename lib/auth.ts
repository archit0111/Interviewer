import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

const secretKey = process.env.AUTH_SECRET;
if (!secretKey) {
  throw new Error("Please define AUTH_SECRET in .env");
};

const key = new TextEncoder().encode(secretKey);

export const SESSION_COOKIE_NAME = "orato_session";

export async function hashPassword(password:string){
    return bcrypt.hash(password,12);
}

export async function verifyPassword(password:string, hashedPassword:string){
    return bcrypt.compare(password,hashedPassword);
}

export async function createSessionToken(payload:{
    userId:string,
    name:string,
    email:string
}){
    return new SignJWT(payload)
    .setProtectedHeader({alg:"HS256"})
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);
}

export async function verifySessionToken(token:string){
    try{
        const {payload}=await jwtVerify(token,key);
        return payload as {userId:string,name:string,email:string};
    }catch{
        return null;
    }
}