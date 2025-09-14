import users from "../model/userModel.js";
import bcrypt from "bcryptjs";

export const create=async(req,res)=>{
    try {
        const userData=new users(req.body);
        const {email}=userData;
        const existingUser=await users.findOne({email:email});
        if(existingUser){
            return res.status(400).json({message:"user already exists"});
        }
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(userData.password,salt);
        userData.password=hashedPassword;
        const savedUer=await userData.save();
        res.status(201).json(savedUer);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}


export const updateuser=async(req,res)=>{
    try {
        const {id}=req.params;
        const updatedUser=await users.findOne({_id:id});
        if(!updatedUser){   
            return res.status(404).json({message:"user not found"});
        }  
        const updateUser=await users.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json(updateUser);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

export const deleteOneuser=async(req,res)=>{
    try {
        const {id}=req.params;
        const deletedUser=await users.findOne({_id:id});
        if(!deletedUser){   
            return res.status(404).json({message:"user not found"});
        }  
        await users.findByIdAndDelete(id);
        res.status(201).json({message:"user deleted successfully"});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
export const login = async (req, res) => {
    try {
        console.log('Login attempt:', req.body);
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }
        
        const user = await users.findOne({ email: email });
        console.log('User found:', user ? 'Yes' : 'No');
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        const isMatch = await bcrypt.compare(password, user.password);
        console.log('Password match:', isMatch);
        
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }
        
        // Return user data (excluding password)
        const userResponse = {
            id: user._id,
            name: user.name,
            email: user.email,
            accountType: user.accountType,
            companyName: user.companyName,
            companyLocation: user.companyLocation,
            companyEmail: user.companyEmail
        };
        
        console.log('Login successful for:', user.email);
        res.status(200).json({ 
            message: "Login successful", 
            user: userResponse 
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ message: err.message });
    }
}

export const gmailLogin = async (req, res) => {
    try {
        const { token, email, name, picture } = req.body;
        
        if (!email || !name) {
            return res.status(400).json({ message: "Email and name are required" });
        }

        // Check if user already exists
        let user = await users.findOne({ email: email });
        
        if (!user) {
            // Create new user if doesn't exist
            const newUser = new users({
                name: name,
                email: email,
                phone: '', // Google doesn't provide phone by default
                accountType: 'individual', // Default to individual
                password: 'google_oauth_' + Date.now() // Dummy password for Google users
            });
            
            user = await newUser.save();
            console.log('New Google user created:', user.email);
        }

        // Return user data (excluding password)
        const userResponse = {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            accountType: user.accountType,
            companyName: user.companyName,
            companyLocation: user.companyLocation,
            companyEmail: user.companyEmail,
            picture: picture // Include Google profile picture
        };
        
        console.log('Google login successful for:', user.email);
        res.status(200).json({ 
            message: "Google login successful", 
            user: userResponse 
        });
    } catch (err) {
        console.error('Google login error:', err);
        res.status(500).json({ message: err.message });
    }
}

export const fetch= async(req,res)=>{
    try{
        const allUsers=await users.find({});
        res.status(200).json(allUsers);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
};

export const getCurrentUser = async (req, res) => {
    try {
        // For now, we'll get user by email from query params
        // In a real app, you'd get this from JWT token or session
        const { email } = req.query;
        
        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }
        
        const user = await users.findOne({ email: email });
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        // Return user data (excluding password)
        const userResponse = {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            accountType: user.accountType,
            companyName: user.companyName,
            companyLocation: user.companyLocation,
            companyEmail: user.companyEmail
        };
        
        res.status(200).json({ 
            message: "User data retrieved successfully", 
            user: userResponse 
        });
    } catch (err) {
        console.error('Get current user error:', err);
        res.status(500).json({ message: err.message });
    }
};
import userOrderModel from "../model/userOredrModel.js";

// Create a new user order
export const createUserOrder = async (req, res) => {
    try {
        const orderData = req.body;

        // Optionally, you can add logic to associate userId from auth if available
        // For now, we accept userId/userEmail as provided in body

        const newOrder = new userOrderModel(orderData);
        await newOrder.save();

        res.status(201).json({
            message: "Order placed successfully",
            order: newOrder
        });
    } catch (err) {
        console.error("Create user order error:", err);
        res.status(400).json({ message: err.message });
    }
};

// Get all orders (admin or for listing)
export const getAllUserOrders = async (req, res) => {
    try {
        const orders = await userOrderModel.find().sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get orders for a specific user (by userId or userEmail)
export const getUserOrders = async (req, res) => {
    try {
        const { userId, userEmail } = req.query;
        let filter = {};
        if (userId) filter.userId = userId;
        if (userEmail) filter.userEmail = userEmail;

        if (!userId && !userEmail) {
            return res.status(400).json({ message: "userId or userEmail is required" });
        }

        const orders = await userOrderModel.find(filter).sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get a single order by order ID
export const getUserOrderById = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await userOrderModel.findById(orderId);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.status(200).json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Optionally: Update order status (for admin)
export const updateUserOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;
        const order = await userOrderModel.findByIdAndUpdate(
            orderId,
            { status },
            { new: true }
        );
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.status(200).json({
            message: "Order status updated",
            order
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
