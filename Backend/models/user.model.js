import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    subject: {
        type: String,
        required: true
    },
    Message: {
        type: String,
        required: true
    }
}, { timestamps: true })


const signUpSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,

    },
    userName: {
        type: String,
        required: true,
        unique: true
    }

}, { timestamps: true })
const BookingSchema = new mongoose.Schema({
    date: {
        type: String,
        required: true

    },
    time: {
        type: String,
        required: true
       
    },
    Name: {
        type: String,
        required: true
        
    },
    PhoneNo: {
        type: Number,
        required: true
        
    },
    NumberOfPerson: { type: mongoose.Schema.Types.Mixed, required: true }
}, { timestamps: true })

const User = mongoose.model("User", ContactSchema)
const RegisteredUser = mongoose.model("RegisteredUser", signUpSchema)
const Reservation = mongoose.model("Reservation",BookingSchema)
export { User, RegisteredUser,Reservation }
