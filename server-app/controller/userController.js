import userModel from "../model/userModel.js";

export const create = async (req, res) => {
    try {
        const newUser = new userModel(req.body);
        const { email } = newUser;
        const userExist = await userModel.findOne({ email });
        if (userExist) return res.status(400).json({ message: 'User already exists' });
        const savedUser = await newUser.save();
        // res.status(201).json(savedUser);
        res.status(200).json({message:"User Created Successfully"});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getAllusers=async (req, res)=>{
   try{
     const userData=await userModel.find();
     if(!userData || userData.length === 0) {
        return res.status(404).json({message:"No users found"});
     }
        res.status(200).json(userData);
   }
   catch(error){
    res.status(500).json({message:error.message});
   }
}

export const getUserById = async (req, res) => {
    try{
        const user = await userModel.findById(req.params.id);
        if(!user) return res.status(404).json({message:"User not found"});
        res.status(200).json(user);

    }catch(error){
        res.status(500).json({message:error.message});
    }
}

export const updateUser = async (req, res) => {
    try{
        const id = req.params.id;
        const userExist = await userModel.findById(id);
        if(!userExist){
            return res.status(404).json({message:"User not found"});
        }
        const updatedData= await userModel.findByIdAndUpdate(id, req.body, {new: true});
        res.status(201).json({message:"User Updated Successfully"});
        
    }catch(error){
        res.status(500).json({message:error.message});
    }
}

export const deleteUser = async (req, res) => {
    try{
        const id = req.params.id;
        const userExist = await userModel.findById(id);
        if(!userExist){
            return res.status(404).json({message:"User not found"});
        }
        await userModel.findByIdAndDelete(id);
        res.status(200).json({message:"User deleted successfully"});
    }catch(error){
        res.status(500).json({message:error.message});
    }
}
