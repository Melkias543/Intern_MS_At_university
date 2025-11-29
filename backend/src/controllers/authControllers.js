import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken"

import StatusCodes, { BAD_REQUEST, CREATED, INTERNAL_SERVER_ERROR } from 'http-status-codes'
import authServices from '../services/authServices.js'
 const register =async (req, res) => {
try {
    
const {full_name, email,password , role} = req.body
// console.log(StatusCodes)
if(!full_name || !email || !password || !role){
return res.status(StatusCodes.BAD_REQUEST).json({
    status:false,
    msg:"All fields reguired."
})
}


const userExist =await authServices.checkUserExists(email)

if (role !== 'ADMIN' && role !== 'STUDENT' && role !== 'ADVISOR'){
    return res.status(BAD_REQUEST).json({
        status:false,
        msg:"This role is not valid."
    })
}

if(userExist){
    return res.status(BAD_REQUEST).json({
        status:false,
        msg:"User with this email already exists."
    })
}

const lowerCase = /[a-z]/;
const upperCase = /[A-Z]/;
const number = /[0-9]/;
const specialChar = /[!@#$%^&*(),.?":{}|<>]/;

if (  password.length < 8 ||
  !lowerCase.test(password) ||
  !upperCase.test(password) ||
  !number.test(password) ||
  !specialChar.test(password)){
    return res.status(BAD_REQUEST).json({
        status:false,

    msg: "Password must be at least 8 characters long and include lowercase, uppercase, number, and special characters."
})

  }

  const saltRounds = 10;

const salt = bcrypt.genSaltSync(saltRounds);

const hashedPassword = await bcrypt.hash(password, salt);


const body ={full_name, email,password:hashedPassword , role}



const registered = await authServices.register(body)

if (!registered){
     return res.status(BAD_REQUEST).json({
        status:false,
        msg:"Fail to register."

     })
}

return res.status(CREATED).json({
    status:true,
    msg:"Registered Succussfully You can Login Now."
})

} catch (error) {
    console.log(error)
    return res.status(INTERNAL_SERVER_ERROR).json({
        status:false,
        msg:"Internal Server Error."
    })
}




 }



 const login = async(req, res) => {

try {
    const {email, password} = req.body
if(!email || !password){
    return res.status(BAD_REQUEST).json({
        status:false,
        msg:"All fields reguired."
    })
    }

const body ={email, password}

const loggedIn = await authServices.login(body)


if (!loggedIn){
     return res.status(BAD_REQUEST).json({
        status:false,
        msg:"Invalid Credentials."

     })
}
const payload = {
    email: loggedIn.email,
    full_name: loggedIn.full_name,
    role: loggedIn.role
}

const token = jwt.sign(payload,process.env.JWT_SECRET, {expiresIn:'1d'})




return res.status(StatusCodes.OK).json({
    status:true,
    msg:"Login Successful.",
    data:{email:loggedIn.email,
    full_name:loggedIn.full_name,
    role:loggedIn.role,
}   ,
token:token
  
})


} catch (error) {
 console.log(error)
 return res.status(INTERNAL_SERVER_ERROR).json({
    status:false,
    msg:"Internal Server Error."})   
}



} 



const logout = async(req, res) => {

//delete token on client side



    return res.status(StatusCodes.OK).json({
        status:true,
        msg:"Logout Successful."
    })



}

export default {login, register,logout}
