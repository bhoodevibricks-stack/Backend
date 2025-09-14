// user address model
/*
fullName: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    pincode: ''
*/
import mongoose from "mongoose";

const userAddressSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 100,
        validate: {
            validator: function(v) {
                return /^[a-zA-Z\s]+$/.test(v);
            },
            message: props => `${props.value} is not a valid name!`
        }
    },
    phone: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                // Accepts 10 digit numbers, optionally with +91 or 0 prefix
                return /^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/.test(v);
            },
            message: props => `${props.value} is not a valid phone number!`
        }
    },
    address: {
        type: String,
        required: true,
        trim: true,
        minlength: 5,
        maxlength: 200
    },
    city: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50,
        validate: {
            validator: function(v) {
                return /^[a-zA-Z\s]+$/.test(v);
            },
            message: props => `${props.value} is not a valid city name!`
        }
    },
    district: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50,
        validate: {
            validator: function(v) {
                return /^[a-zA-Z\s]+$/.test(v);
            },
            message: props => `${props.value} is not a valid district name!`
        }
    },
    pincode: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                // Indian pincode: 6 digits, not starting with 0
                return /^[1-9][0-9]{5}$/.test(v);
            },
            message: props => `${props.value} is not a valid pincode!`
        }
    },
}, {
    timestamps: true
});

export default mongoose.model("userAddress", userAddressSchema);