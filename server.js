const { urlencoded } = require("body-parser")
const express = require("express")
const mongoose = require("mongoose")
const app = express()
const port = 8988
const dotenv = require("dotenv").config()


app.use(express.urlencoded({extended: true}))
app.use(express.static("public"))


let mongodb = async ()=>{
   await mongoose.connect(process.env.MongoAtlas)
   console.log("mongo connected sucessfully")
}

const LoginSchema = new mongoose.Schema({
    email: { type: String, required: true },
    password: { type: String, required: true, trim: true }
})

const LoginModel = mongoose.model("user",LoginSchema)

app.get("/",(req,res)=>{
 res.send("Working fine!")
})

app.post("/login", async (req, res) => {
    const {email,password} = req.body
    const user = new LoginModel({
        email,
        password
    })
    await user.save()
    res.send("form submited sucessfully")
});


app.listen(port,()=>{
    console.log(`server i running on port:${port}`)
})

mongodb()