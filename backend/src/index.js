import verifyAuth from './midlewares/verifyAuth.js';
import adminRoutes from './routes/adminRoutes.js';
import authRouter from './routes/authoRoutes.js';
import studentRoutes from './routes/studentRoutes.js'
import advisorRoutes from './routes/advisorRoutes.js'

import express from 'express'
const router = express.Router();
router.use('/auth', authRouter);
router.use('/admin', verifyAuth.verifyAuth, verifyAuth.verifyRole("ADMIN"),  adminRoutes)
router.use('/student', verifyAuth.verifyAuth, verifyAuth.verifyRole("STUDENT"), studentRoutes)
router.use('/advisor', verifyAuth.verifyAuth, verifyAuth.verifyRole("ADVISOR"), advisorRoutes)

export default router 