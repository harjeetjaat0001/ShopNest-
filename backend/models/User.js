import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    isVerified: {
        type: Boolean,
        default: false
    },
    emailOtpHash: {
    type: String,
    default: null,
    select: false
},

emailOtpExpiresAt: {
    type: Date,
    default: null,
    select: false
},

    addresses: [{
        street: String,
        city: String,
        state: String,
        pincode: String,
        country: String,
        phone: String
    }]

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;