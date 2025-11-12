import mongoose from 'mongooose';

let cashed = gobal.mongoose

if(!cashed){
    cashed = gobal.mongoose = { conn:null, promise:null }
}

async function connectDB() {

    if(cashed.conn){
        return cashed.conn
    }

    if(!cashed.promise){
        const opts = {
            BufferCommand:false
        }
        cashed.promise = mongoose.connect(`${process.env.MONGODB_URI}/quickcart`,opts)
        .then(mongoose => {
            return mongoose
        })
        
    }

    cashed.conn = await cashed.promise
    return cashed.conn
    
}

export default connectDB