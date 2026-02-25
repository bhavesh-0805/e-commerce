
import { comparePassword, hashPassword } from "../helper/authHelper.js";
import usermodel from "../models/usermodel.js";
import JWT from "jsonwebtoken";
import orderModel from "../models/orderModel.js";

export const registerController=async(req, res)=>{
  const {name, email, password, phone, address, answer }=req.body;
  if(!name || !email || !phone || !address || !password || !answer)
  {
    return res.status(422).json({error:"plz fill all filled"});
  }
 try{
  const useExist=await  usermodel.findOne({email:email})
  if(useExist){
    return res.status(422).json({error:"email already Exist"});
  }
    const hashedPassword = await hashPassword(password);
    const user = new usermodel({name, email, password:hashedPassword, phone, address, answer});
  const userregister=await user.save();
  if(userregister)
  {
    res.status(201).json({message:"user registered successfuly"});
  }
}catch(err){
  console.log(err);
}
};


//POST LOGIN
export const loginController = async (req,res) => {
  try{
    const {email, password} = req.body;
    //validation
    if (!email || !password) {
      return res.status(404).send({
        success: false,
        message: "Invalid email or password", 
      });
    }
    //check user
    const user = await usermodel.findOne({email});
    if (!user){
      return res.status(404).send({
        success: false,
        message: "Email is not registerd,"
      });
    }
    const match = await comparePassword(password, user.password);
    if(!match) {
      return res.status(200).send({
        success: false,
        message: "Invalid Password",
      });
    }
    //token
    const token = await JWT.sign({_id: user._id},
      process.env.JWT_SECRET,{
        expiresIn: "7d",
      });
      console.log(token);
      res.status(200).send({
        success: true,
        message: "login successfully",
         user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          role: user.role,
         },
         token,
      });
  }catch(error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in login",
      error,
    });
  }
};

//test controller
export const testController = (req,res) => {
  try {
    res.send("Protected Routes");
  }catch(error) {
    console.log(error);
    res.send({error});
  }
};

//forgetPasswordController
export const forgetPasswordController = async (req, res) =>{
  try {
    const {email, answer, newPassword} = req.body;
    if (!email) {
      res.status(400).send({message: "Email is required"});
    }
    if (!answer) {
      res.status(400).send({message: "answer is required"});
    }
    if (!newPassword) {
      res.status(400).send({message: "New Password is required"});
    }
    //check
    const user = await usermodel.findOne({email, answer});
    //validation
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "wrong Email Or Answer",
      });
    }
    const hashed = await hashPassword(newPassword);
    await usermodel.findByIdAndUpdate(user.id, { password: hashed});
    res.status(200).send({
      success:true,
      message: "Password Reset Successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong",
      error,
    });
  }
};

//update profile
export const updateProfileController = async (req, res) => {
  try{
    const {name, email, password, address, phone} = req.body;
    const user = await usermodel.findById(req.user._id);
    //password
    if (password && password.length < 6) {
      return res.json({error: "Password is required and 6 character long"});
    }
    const hashedPassword = password ? await hashPassword(password) : undefined;
    const updatedUser = await usermodel.findByIdAndUpdate(
      req.user._id,
      {
        name: name || user.name,
        password: hashedPassword || user.password,
        phone: phone || user.phone,
        address: address || user.address,
      },
      { new: true }
    );
    res.status(200).send({
      success: true,
      message: "Profile Update Successfully",
      updatedUser,
    });
  }catch (error) {
    console.log(error);
    res.status(400).send({
      success:false,
      message: "Error While Update Profile",
      error,
    });
  }
};

//orders
export const getOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find({ buyer: req.user._id })
      .populate("products", "name")
      .populate("buyer", "name");
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error While Getting Orders",
      error,
    });
  }
};

//orders
export const getAllOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find({})
      .populate("products", "-photo")
      .populate("buyer", "name")
      .sort({ createdAt: "-1" });
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error WHile Geting Orders",
      error,
    });
  }
};

//order status
export const orderStatusController = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const orders = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error While Updateing Order",
      error,
    });
  }
};