import { prisma } from "../../config/db.config.js"
import bcrypt from 'bcrypt'
const register = async (data) => {
  try {
    console.log("Registering user:", data);

    const user = await prisma.user.create({
      data: {
        full_name: data.full_name,
        email: data.email,
        password: data.password,
        role: data.role, // Make sure this matches your enum: ADMIN, STUDENT, ADVISOR
      },
    });

    // console.log("User created:", user);
    return user;

  } catch (error) {
    console.error("Prisma Error during registration:", error);
    // Optionally, you can throw error to controller
    throw error;
  }
};



const login =async(data)=>{
    try {
        
        const user = await prisma.user.findUnique({
            where:{
                email:data.email
            }
        })
        if(!user){
            return null
        }
        const ismatch =  bcrypt.compareSync(data.password,user.password)
        if(!ismatch){
            return null
        }
     return user
    } catch (error) {
        console.log(error)
        throw error
    }
}


const checkUserExists = async(email)=>{
  try {
    const user = await prisma.user.findUnique({
      where:{
        email:email
      }
    })

    if(!user){
      return null
    }
    return user

  } catch (error) {
    console.log(error)
  }
}

export default {
    login,register,checkUserExists
}