import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    phone: {
        type: String,
        required: false, // Make phone optional
    },
    accountType: {
        type: String,
        required: true,
        enum: ['individual', 'company']
    },
    // Company fields - only required for company accounts
    companyName: {
        type: String,
        required: function() {
            return this.accountType === 'company';
        }
    },
    companyLocation: {
        type: String,
        required: function() {
            return this.accountType === 'company';
        }
    },
    companyEmail: {
        type: String,
        required: function() {
            return this.accountType === 'company';
        }
    },
    password: {
        type: String,
        required: true,
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields
})

export default mongoose.model("users", userSchema);