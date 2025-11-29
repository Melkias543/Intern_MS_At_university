import express from 'express';
 const studentRoutes = express.Router();
    studentRoutes.get('/dashboard', (req, res) => {
    console.log(req.user);
    res.status(200).json({
        status: true,
        msg: "Welcome to the Student Dashboard"
    });
});



 export default studentRoutes;
    
 