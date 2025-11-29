import express from 'express'
import authoControllers   from '../controllers/authControllers.js'
const authRouter = express.Router()


authRouter.post('/register', authoControllers.register)

authRouter.post('/login', authoControllers.login)





export default authRouter 
