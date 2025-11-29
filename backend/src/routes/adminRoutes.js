import express from 'express'
const adminRoutes = express.Router();



adminRoutes.get('/dashboard', (req, res) => {

    console.log(req.user)
    res.status(200).json({
        status: true,
        msg: "Welcome to the Admin Dashboard"
    });
});

export default adminRoutes;