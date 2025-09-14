
    import mongoose from 'mongoose';

const userOrderSchema = new mongoose.Schema({
    // User Information
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: false // Optional for guest orders
    },
    userEmail: {
        type: String,
        required: false // Optional for guest orders
    },
    
    // Shipping Address (matching CheckOut.jsx form fields)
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
                // Accepts 7-15 digit numbers, optionally with country code
                return /^(\+91[\-\s]?)?[0]?[1-9]\d{6,14}$/.test(v);
            },
            message: props => `${props.value} is not a valid phone number!`
        }
    },
    address: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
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
    state: {
        type: String,
        required: true,
        default: 'Karnataka',
        enum: ['Karnataka']
    },
    district: {
        type: String,
        required: true,
        trim: true,
        enum: [
            'Bangalore Urban', 'Bangalore Rural', 'Mysuru', 'Mangaluru', 
            'Hubballi-Dharwad', 'Belagavi', 'Shivamogga', 'Ballari', 
            'Davangere', 'Tumakuru', 'Udupi', 'Dakshina Kannada', 
            'Uttara Kannada', 'Chikkamagaluru', 'Hassan', 'Mandya', 
            'Chamarajanagar', 'Kodagu', 'Kolar', 'Chikkaballapur', 
            'Ramanagara', 'Chitradurga', 'Koppal', 'Raichur', 'Yadgir', 
            'Kalaburagi', 'Bidar', 'Vijayapura', 'Bagalkot', 'Gadag', 
            'Haveri', 'Dharwad', 'Vijayanagara'
        ]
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

    // Order Items (matching cart structure from CheckOut.jsx)
    items: [{
        id: {
            type: String,
            required: true
        },
        type: {
            type: String,
            required: true,
            enum: ['Clay Bricks', 'Concrete Bricks', 'Engineering Bricks', 'Fire Bricks', 'Eco-Friendly Bricks', 'Facing Bricks']
        },
        size: {
            type: String,
            required: true,
            enum: ['Standard', 'Modular', 'Jumbo', 'Custom']
        },
        dimensions: {
            type: String,
            required: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        area: {
            type: Number,
            required: true,
            min: 0
        },
        weight: {
            type: Number,
            required: true,
            min: 0
        },
        image: {
            type: String,
            required: true
        },
        basePrice: {
            type: Number,
            required: true,
            min: 0
        }
    }],

    // Product Information - removed individual fields as they are included in items array

    // Order Summary
    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },
    totalItems: {
        type: Number,
        required: true,
        min: 1
    },
    totalWeight: {
        type: Number,
        required: true,
        min: 0
    },
    totalArea: {
        type: Number,
        required: true,
        min: 0
    },

    // Order Status
    status: {
        type: String,
        required: true,
        default: 'pending',
        enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
    },

    // Delivery Information
    deliveryDate: {
        type: Date,
        required: false
    },
    estimatedDelivery: {
        type: String,
        default: '3-5 business days'
    },
    deliveryNotes: {
        type: String,
        maxlength: 500
    },

    // Payment Information
    paymentStatus: {
        type: String,
        required: true,
        default: 'pending',
        enum: ['pending', 'paid', 'failed', 'refunded']
    },
    paymentMethod: {
        type: String,
        enum: ['cash_on_delivery', 'online', 'bank_transfer']
    },

    // Additional Information
    notes: {
        type: String,
        maxlength: 1000
    },
    specialInstructions: {
        type: String,
        maxlength: 500
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields
});

export default mongoose.model("userOrder", userOrderSchema);
