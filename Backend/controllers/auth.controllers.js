import generateToken from "../config/token.js";
import { User, RegisteredUser, Reservation } from "../models/user.model.js";




import bcrypt from "bcryptjs"
export const signUp = async (req, res) => {
    try {
        const { firstName, lastName, email, password, userName } = req.body


        if (!firstName || !lastName || !email || !password || !userName) {
            return res.status(400).json({ message: "send all details" })
        }

        let existUser = await RegisteredUser.findOne({ email });

        if (existUser) {
            return res.status(400).json({ message: "User already exist" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await RegisteredUser.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            userName
        })
        let token;
        try {
            token = generateToken(user._id)
        } catch (error) {
            console.log(error);

        }
        if (!token) {
            return res.status(500).json({ message: "Failed to generate token" });
        }
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })


        return res.status(201).json({
            user: {
                firstName,
                lastName,
                email,
                userName
            }
        })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });

    }
}


export const contactUs = async (req, res) => {
    try {
        const { Name, email, subject, Message } = req.body;

        // Optional: check if required fields exist
        if (!Name || !email || !subject || !Message) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Save to database
        const contactMessage = new User({ Name, email, subject, Message });
        await contactMessage.save();

        res.status(201).json({ message: "Message sent successfully!" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        let existUser = await RegisteredUser.findOne({ email })
        if (!existUser) {
            return res.status(400).json({ message: "User does not exist" })
        }

        let match = await bcrypt.compare(password, existUser.password)
        if (!match) {
            return res.status(400).json({ message: "Incorrect Password" })
        }
        let token;
        try {
            token = generateToken(existUser._id)
        } catch (error) {
            console.log(error);
        }
        if (!token) {
            return res.status(500).json({ message: "Failed to generate token" });
        }
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.status(200).json({
            user: {
                firstName: existUser.firstName,
                lastName: existUser.lastName,
                email: existUser.email,
                userName: existUser.userName
            }
        })

    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const Logout = async (req, res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({ message: "logout successfully" })

    } catch (error) {
        return res.status(500).json(error)
    }
}

export const BookTable = async (req, res) => {

    try {
        const { date, time, Name, PhoneNo, NumberOfPerson } = req.body;

        if (!date || !time || !Name || !PhoneNo || !NumberOfPerson) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const Details = new Reservation({ date, time, Name, PhoneNo, NumberOfPerson });
        await Details.save();

        res.status(201).json({ message: "Message sent successfully!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}