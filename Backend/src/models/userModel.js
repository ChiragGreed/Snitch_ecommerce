import mongoose from "mongoose";
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        unique: true,
        required: [true, "Fullname is required"]
    },
    email: {
        type: String,
        unique: true,
        required: [true, "email is required"]
    },
    password: {
        type: String,
        select: false,
        required: function () {
            return !this.googleId
        },
    },
    contact: {
        type: String,
        unique: true,
        required: false
    },
    address: {
        type: {
            pin: {
                type: Number,
                required: [true, "Pin code  feild is required"]
            },
            city: {
                type: String,
                required: [true, "City/Town feild is required"]
            },
            state: {
                type: String,
                required: [true, "State feild is required"],
                enum: ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"]
            },
            residence: {
                type: String,
                required: [true, "Residence detail feild is required"],
            },
            area: {
                type: String,
                required: [true, "Area feild is required"]
            },
            Label: {
                type: String,
                required: [true, "Residence feild is required"],
                enum: ["home", "work", "other"]
            },
            LandMark: {
                type: String,
            },
        }
    },
    googleId: {
        type: String,
        unique: true,
    },
    role: {
        type: String,
        default: "isBuyer",
        enum: ["isSeller", "isBuyer"]
    }

})


userSchema.pre('save', async function () {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
});

const userModel = mongoose.model("users", userSchema);

export default userModel