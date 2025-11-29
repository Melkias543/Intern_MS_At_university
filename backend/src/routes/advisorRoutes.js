import express from 'express'


const advisorRoutes = express.Router();


advisorRoutes.get('/dashboard', (req, res) => {

    console.log(req.user)
    res.status(200).json({
        status: true,
        msg: "Welcome to the Advisor Dashboard"
    });
});

export default advisorRoutes;