import mongoose from "mongoose";
import bcrypt from 'bcryptjs'

const addressSchema = new mongoose.Schema({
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
    }
})

const addressModel = mongoose.model("address", addressSchema);

export default addressModel