const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

let users = [
    {id : 1, username: "admin", password:bcrypt.hashSync("admin123", 10)},
    {id : 2, username: "user1", password:bcrypt.hashSync("user123", 10)},
    {id : 3, username: "user2", password:bcrypt.hashSync("user456", 10)},
    {id : 4, username: "user3", password:bcrypt.hashSync("user789", 10)}
];

const login = (req,res) => {
    const {username, password} = req.body

    if(!username || !password){
        return res.status(400).json({message: "Username and password required"})
    }
    const user = users.find(u=>u.username === username);
    if(user) {
        const checkPass = bcrypt.compareSync(password, user.password)
        if(checkPass){
            const token = jwt.sign({id:user.id, user}, process.env.SECRET_KEY, {expiresIn: process.env.LOG_IN_EXPIRATION})
            return res.json({token})
        }
        else {
            return res.status(401).json({message: "Invalid password"}) 
        }
    } else {
        return res.status(404).json({message: "User not found"})
    }
}

const register = (req,res) => {
    const {username, password} = req.body

    if(!username || !password){
        return res.status(400).json({message: "Username and password required"})
    }
    const existingUser = users.find(u=>u.username === username) 
    if (existingUser) {
        return res.status(400).json({message: "Username already exists"})
    }
    const newUser = {
        id: users.length + 1,
        username,
        password: bcrypt.hashSync(password, 10)
    }
    users.push(newUser)
    
    //- After registering the user, log them in right away
    const token = jwt.sign({id:newUser.id, user:newUser}, process.env.SECRET_KEY, {expiresIn: process.env.LOG_IN_EXPIRATION})
    return res.status(201).json({token})
}

module.exports = {
    login,
    register
}

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlciI6eyJpZCI6MSwidXNlcm5hbWUiOiJhZG1pbiIsInBhc3N3b3JkIjoiJDJiJDEwJER0S2ExcDZKQmJtS0dSa0FLYXJsTWVsSkI3Ty9mLkIuQ3pVMUp1Z0daRkRNSHRVSEE0Vk5pIn0sImlhdCI6MTc3MTQyMTU1MSwiZXhwIjoxNzcxNDI1MTUxfQ.pqyeFDbH58DUYtfUmq6PNBUDRi83MU5PmvDRNixCg38