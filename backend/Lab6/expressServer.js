import express from "express"

const port=3000;
const app=express();

const userData=[
    {
        id:101,
        name:"Abhishek",
        email:"abc@gmail.com",
    },
    {
        id:102,
        name:"Adarsh",
        email:"abc@gmail.com",
    },
];

// const registerData =[];
/* app.get
app.register("/login", (req,res)=>{

});

app.post("/login", (req,res)=>{

});

*/

app.listen(port,()=>{
    console.log(`server is running on ${port}`);

});

app.get("/",(req,res)=>{
    res.status(200).json({
        message: "welcome user",
    });
});
app.get("/user",(req,res)=>{
    try{
        res.status(200).json({message:"data received", userData})
    }catch(err){
        console.error("Error", err.message);
    }
});

app.post("/create",(req,res)=>{
    try{
        const{name,email}=req.body;
        const newUser = {
            // id:userData.length+1,
            name,
            email,
        };
        userData.push(newUser);
        res.status(201).json({message:"User created successfully", newUser});
    }catch(err){
        console.error("Error", err.message);
    }
    
});

/* app.get("/user/:id",(req,res)=>{
    try{
        res.status(200).json({message:"data received", userData})
    }catch(err){
        console.error("Error", err.message);
    }
}) */

/* app.get("/registered",(req,res)=>{
    
})


app.get("/",(req,res)=>{
    
})
app.get("/",(req,res)=>{
    
})
 */