const {Router} = require("express")
const route = Router();

route.get("/get-product",(req,res)=>{
    res.send("product data");
});

// http://localhost:3000/api/product/get-product

route.post("/new-product",(req,res)=>{
    res.send("product new data");
});

// http://localhost:3000/api/product/new-product

route.put("/update-product",(req,res)=>{
    res.send("update the product data");
});

// http://localhost:3000/api/product/update-product

route.delete("/remove-product",(req,res)=>{
    res.send("remove the product daata");
});

// http://localhost:3000/api/product/remove-product

module.exports = route;