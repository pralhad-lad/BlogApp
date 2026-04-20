import mongoose from "mongoose";

const connectDB = async () =>{
    try {
        mongoose.connection.on('connected', ()=>{
            console.log('Database Connected')
        })
        await mongoose.connect(`${process.env.MONGODB_URI}/quickblog`)
        // monggose.connect({.env stored variable}/database name which you want to create inside DB )

    } catch (error) {
        console.log(error.message)
    }
}

export default connectDB;
