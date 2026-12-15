import mongoose, { Schema } from "mongoose";

export interface IUser {
    handle: string,
    name: string,
    email: string,
    password: string
};

const user = new Schema({
    handle: {
        type: String,
        trim: true,
        required: true,
        lowercase: true,
        unique: true
    },
    name: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        trim: true,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        trim: true,
        required: true
    }
});

const User = mongoose.model<IUser>('User', user);

export default User;