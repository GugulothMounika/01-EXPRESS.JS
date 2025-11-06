const {Router} = require("express")
const route = Router();

route.get("/get-users",(req,res)=>{
    res.send("users data");
});

// http://localhost:3000/api/users/get-users

route.post("/new-users",(req,res)=>{
    res.send("users new data");
});

// http://localhost:3000/api/users/new-users

route.put("/update-users",(req,res)=>{
    res.send("update the users data");
});

// http://localhost:3000/api/users/update-users

route.delete("/remove-users",(req,res)=>{
    res.send("remove the users daata");
});

// http://localhost:3000/api/users/remove-users
module.exports = route;