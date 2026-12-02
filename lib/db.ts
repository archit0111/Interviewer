import mongoose from "mongoose";
const MongoDB_URI = process.env.MONGODB_URI

if(!MongoDB_URI){
    throw new Error("Please define the MONGO_URI environment variable inside .env")
}

interface MongooseCache{
    promise:Promise<typeof mongoose> | null;
}

declare global{
    var mongooseCache:MongooseCache;
}

const cached:MongooseCache = global.mongooseCache ?? {promise:null};

if(!global.mongooseCache){
    global.mongooseCache = cached;
}

export default async function connectDB():Promise<typeof mongoose>{
    if(mongoose.connection.readyState === 1){
        return mongoose;
    }
    if(!cached.promise){
        cached.promise = mongoose.connect(MongoDB_URI!,{bufferCommands:false});
    }
    try{
        await cached.promise;
    }catch(e){
        cached.promise = null;
        throw e;
    }
    return mongoose;
}