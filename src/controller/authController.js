import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const users = [];

export const signup = async (req, res) => {
    const {email, password} = req.body;

    //basic validation
    if (!email || !password) {
        return res.status(400).json({message: "email and password required"});
    }

    //check if user exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        return res.status(409).json({message: "User already exists"});
    }

    //hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //create a new user
    const newUser = {
        id: users.length + 1,
        email,
        password: hashedPassword
    }

    users.push(newUser);

    return res.status(200).json({message: "User created successfully"});
};

export const login = async (req, res) => {
    const {email, password} = req.body;

    //check if the credentials are correct
    //user will store the details of the first user that matches the email
    const user = users.find(user => user.email === email);
    if (!user) {
        return res.status(401).json({message: "Invalid credentials"});
    }

    //now that the user is present we will check for password
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) {
        return res.status(401).json({message: "Invalid credentials"});
    }

    //now that we have confirmed that password matches we will create a JWT 
    //inside the jwt.sign function you pass the payload that it signs
    const token = jwt.sign(
        {userId : user.id},
        "supersecretkey",
        {expiresIn: "1h"}
    );

    return res.status(200).json({message: "Login Successful", token});       
};