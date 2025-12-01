const user = require("../models/user")
const bcrypt = require("bcrypt")

async function Login_check(req,res){
    const{Mail_Phone,password} = req.body
    try {
        const phone_check  =await  user.findOne({where:{user_Phone:Mail_Phone}})
        if(phone_check == null){
            const email_check  = await user.findOne({where:{email:Mail_Phone}})
             if(email_check == null){
                res.status(400).send("User not found")
                return
             }
        }
        const isMatch = bcrypt.compare(password,phone_check.password||email_check)
                
        if (!isMatch) { 
            return res.status(400).json("Wrong password")
        }

        res.status(200).send({msg:"Success"})
    } catch (error) {
        res.send(error)
    }
}

module.exports = {Login_check}