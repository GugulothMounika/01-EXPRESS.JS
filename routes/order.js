const {Router} = require("express");
const route = Router();

route.get("/get-order",(req,res)=>{
    res.send("order data");
});

// http://localhost:3000/api/order/get-order

route.post("/new-order",(req,res)=>{
    res.send("order new data");
});

// http://localhost:3000/api/order/new-order

route.put("/update-order",(req,res)=>{
    res.send("update the order data");
});

// http://localhost:3000/api/order/update-order

route.delete("/remove-order",(req,res)=>{
    res.send("remove the order daata");
});

// http://localhost:3000/api/order/remove-order

module.exports = route;