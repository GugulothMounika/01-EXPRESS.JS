const express = require("express");
const UserRoute = require("./routes/users.js");
const ProductRoute = require("./routes/product.js");
const OrderRoute = require("./routes/order.js");
const app = express()

app.use("/api/users",UserRoute);
app.use("/api/product",ProductRoute);
app.use("/api/order",OrderRoute);

const port = 3000;


app.get("/text",(req,res)=>{
    res.json("the get data is created");

});
// http://localhost:3000/text

app.post("/post-users",(req,res)=>{
    res.send("post the  data")
});
//http://localhost:3000/post-users

app.put("/put-user",(req,res)=>{
    res.send("update the data")

});
//http://localhost:3000/put-user

app.delete("/delete",(req,res)=>{
    res.send("remove the data ")
});
//http://localhost:3000/delete

app.listen(3000,()=>{
    console.log("sever shoud be started")
});