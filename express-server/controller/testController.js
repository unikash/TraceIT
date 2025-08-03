// Functions / APIs are made here.
 
const User = require('../models/userModel')
const bcrypt = require('bcrypt');
require("dotenv").config();
const jwt = require('jsonwebtoken');
 
const loginUser = async (req, res) => {
    console.log(req.body)
    try {
        console.log(`hiiii err`)
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email }});
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        const token = jwt.sign (
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_TOKEN,
            { expiresIn: '24h' }  
        );
        return res.status(200).json({
            success: true, message: 'Login successful', token, user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });
    }
    catch (error) {
        res.status(400).json({ error: error });
    }
};
 
const createUser = async (req, res) => {
    console.log(req.body)
    console.log( req.files?.length ? req.files[0].path : null) //with space is ternary operator without space is arko operator
    try {
        //JOI VALIDATION
        const { userName, email, password } = req.body;
        if (!userName || !email || !password) {
            return res.json({ success: false, message: "please enter all fields"})
        }
   
        //password encryption
        const image=req.file?.length ? req.files[0].path : null;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
       
        const userExist = await User.findOne({ 
            where: 
            {username: userName }
        });
        if (userExist) {
            return res.json({ message: "user already exist, use different username"})
        }
 
        const emailExist = await User.findOne({ 
            where: 
            {email: email }
        });
        if (emailExist) {
            return res.json({ message: "user already exist, use different email"})
        }
 
        const newUser= await User.create({ 
            username:userName, 
            email: email, 
            password: hashedPassword, 
            image, 
            role: req.body.role});  //first ko db ko ho and second user input.
        res.status(201).json({ 
            success: true, 
            user:newUser, 
            message:"User Created!!"
        })
    } catch (error) {
        res.status(400).json({ error: error });
    }
};
 
const getAllUsers = async (req, res) => {
    console.log(req.headers.authorization)
    try {
        const users = await User.findAll({ 
            attributes: 
            {exclude:
                ['password', 'email', 'id']
            }
        });
        res.json({ success: true, users: users });
    }
    catch (error) {
        res.status(500).json({ error: "Error fetching users"});
    }
};
 
 
const updateUsers = async (req, res) => {
    const userId = req.user.id;
    try {
        const userExist = await User.findByPk(userId);
        if (userExist) {
            console.log("user exist")
            const { username, hashedPassword, email } = req.body;
            const updateduser = await User.update({ 
                username: username, 
                password: hashedPassword, 
                email: email
            },
                { where: 
                    { id: userId}, 
                    returning: true});
           
                res.status(201).json({ updateduser });
        }
        else {
            res.json({message: "user donot exist"})
        }
    }
    catch (error) {
        res.status(400).json({ error: error});
    }
};
 
const deleteUsers = async (req, res) => {
    const userId = req.user.id;
    try {
        const userExist = await User.findByPk(userId);
        if (userExist) {
            const deleteUsers = await User.destroy(
                {where: { id: userId } });
            res.json({
                success: true,
                message: "User deleted", deleteUsers
            })
        }
        else {
            res.json({ success: false, message: "user not found"})
        }
    }
    catch (error) {
        res.status(400).json({ error: error});
    }
};
 
const getUserById = async (req, res) => {
    const userId = req.params.id;
 
    try {
        const user = await User.findByPk(userId);
 
        if (user) {
            res.status(200).json(user); // or you can select specific fields to return
        } else {
            res.status(404).json({ message: "User does not exist" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
 
 
 
module.exports={createUser, getAllUsers, updateUsers, deleteUsers, getUserById, loginUser}