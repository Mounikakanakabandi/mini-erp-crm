const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Mini@12345",
    database: "mini_erp_crm"
});


db.connect((err)=>{
    if(err){
        console.log("MySQL Connection Failed", err);
    }
    else{
        console.log("MySQL Connected Successfully");
    }
});

app.use(cors());
app.use(express.json());


// ================= DATABASE =================

let customers = [];
let products = [];
let inventories = [];
let sales = [];


let customerId = 1;
let productId = 1;
let inventoryId = 1;
let saleId = 1;



// ================= HOME =================

app.get("/",(req,res)=>{

res.send("Mini ERP CRM Backend Running");

});





// ================= CUSTOMER =================


// Get Customers

app.get("/customers",(req,res)=>{

db.query("SELECT * FROM customers",(err,result)=>{

if(err){
return res.status(500).json({
message:"Database Error"
});
}

res.json(result);

});

});

// Add Customer

app.post("/customers",(req,res)=>{


const customer={


id:customerId++,


customerCode:"CUS-"+Date.now(),


name:req.body.name,


mobile:req.body.mobile,


email:req.body.email,


business:req.body.business,


gstNumber:req.body.gstNumber,


type:req.body.type,


address:req.body.address,


city:req.body.city,


state:req.body.state,


status:req.body.status || "Lead",


followUpDate:req.body.followUpDate,


notes:req.body.notes,


createdBy:"Admin"


};



const sql = `
INSERT INTO customers
(name,mobile,email,business,gstNumber,type,address,city,state,status,followUpDate,notes,createdBy)
VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)
`;

const values = [
customer.name,
customer.mobile,
customer.email,
customer.business,
customer.gstNumber,
customer.type,
customer.address,
customer.city,
customer.state,
customer.status,
customer.followUpDate,
customer.notes,
customer.createdBy
];


db.query(sql,values,(err,result)=>{

if(err){
return res.status(500).json({
message:"Customer Save Failed"
});
}

res.json({
message:"Customer Added Successfully",
id:result.insertId
});

});






});






// Update Customer

app.put("/customers/:id",(req,res)=>{


const id=Number(req.params.id);



const index=customers.findIndex(

c=>c.id===id

);



if(index===-1){

return res.status(404).json({

message:"Customer Not Found"

});

}



customers[index]={

...customers[index],

...req.body

};



res.json({

message:"Customer Updated Successfully",

data:customers[index]

});


});







// Delete Customer

app.delete("/customers/:id",(req,res)=>{

const id = Number(req.params.id);


const sql = "DELETE FROM customers WHERE id=?";


db.query(sql,[id],(err,result)=>{


if(err){

return res.status(500).json({

message:"Customer Delete Failed"

});

}



if(result.affectedRows===0){

return res.status(404).json({

message:"Customer Not Found"

});

}



res.json({

message:"Customer Deleted Successfully"

});


});


});





// ================= PRODUCTS =================



// Get Products

app.get("/products",(req,res)=>{

db.query("SELECT * FROM products",(err,result)=>{

if(err){
return res.status(500).json({
message:"Database Error"
});
}

res.json(result);

});

});




// Add Product

app.post("/products",(req,res)=>{


const product={


id:productId++,


productCode:"PRD-"+Date.now(),


sku:req.body.sku,


name:req.body.name,


category:req.body.category,


price:req.body.price,


stock:req.body.stock,


minimumStock:req.body.minimumStock,


warehouseLocation:req.body.warehouseLocation,


createdBy:"Admin"


};



const sql = `
INSERT INTO products
(name,sku,category,price,stock,minimumStock,warehouseLocation,createdBy)
VALUES (?,?,?,?,?,?,?,?)
`;

const values = [
product.name,
product.sku,
product.category,
product.price,
product.stock,
product.minimumStock,
product.warehouseLocation,
product.createdBy
];


db.query(sql,values,(err,result)=>{

if(err){
return res.status(500).json({
message:"Product Save Failed"
});
}

res.json({
message:"Product Added Successfully",
id:result.insertId
});

});




});







// Update Product


app.put("/products/:id",(req,res)=>{

const id = Number(req.params.id);

const sql = `
UPDATE products SET
name=?,
sku=?,
category=?,
price=?,
stock=?,
minimumStock=?,
warehouseLocation=?
WHERE id=?
`;

const values = [
req.body.name,
req.body.sku,
req.body.category,
req.body.price,
req.body.stock,
req.body.minimumStock,
req.body.warehouseLocation,
id
];


db.query(sql,values,(err,result)=>{

if(err){
return res.status(500).json({
message:"Product Update Failed"
});
}


if(result.affectedRows===0){
return res.status(404).json({
message:"Product Not Found"
});
}


res.json({
message:"Product Updated Successfully"
});

});

});


// Delete Product


app.delete("/products/:id",(req,res)=>{

const id = Number(req.params.id);


const sql = "DELETE FROM products WHERE id=?";


db.query(sql,[id],(err,result)=>{

if(err){

return res.status(500).json({
message:"Product Delete Failed"
});

}


if(result.affectedRows===0){

return res.status(404).json({
message:"Product Not Found"
});

}


res.json({

message:"Product Deleted Successfully"

});


});


});

// ================= INVENTORY =================


// Get Inventory

app.get("/inventory",(req,res)=>{

db.query("SELECT * FROM inventory",(err,result)=>{

if(err){
return res.status(500).json({
message:"Database Error"
});
}

res.json(result);

});

});





// Add Inventory Movement

app.post("/inventory",(req,res)=>{


const movement={


id:inventoryId++,


product:req.body.product,


movementType:req.body.movementType,


quantity:req.body.quantity,


warehouseLocation:req.body.warehouseLocation,


reason:req.body.reason,


createdBy:"Admin",


date:new Date()

.toISOString()

.split("T")[0]


};



const sql = `
INSERT INTO inventory
(product,quantity,movementType,reason,createdBy)
VALUES (?,?,?,?,?)
`;

const values = [
movement.product,
movement.quantity,
movement.movementType,
movement.reason,
movement.createdBy
];


db.query(sql,values,(err,result)=>{

if(err){
return res.status(500).json({
message:"Inventory Save Failed"
});
}

res.json({
message:"Inventory Added Successfully",
id:result.insertId
});

});






});







// Update Inventory


app.put("/inventory/:id",(req,res)=>{


const id=Number(req.params.id);



const index=inventories.findIndex(

i=>i.id===id

);



if(index===-1){

return res.status(404).json({

message:"Inventory Not Found"

});

}



inventories[index]={

...inventories[index],

...req.body

};



res.json({

message:"Inventory Updated Successfully",

data:inventories[index]

});


});







// Delete Inventory


app.delete("/inventory/:id",(req,res)=>{

const id = Number(req.params.id);


const sql = "DELETE FROM inventory WHERE id=?";


db.query(sql,[id],(err,result)=>{


if(err){

return res.status(500).json({

message:"Inventory Delete Failed"

});

}



if(result.affectedRows===0){

return res.status(404).json({

message:"Inventory Not Found"

});

}



res.json({

message:"Inventory Deleted Successfully"

});


});


});





// ================= SALES CHALLAN =================


// Get Sales

app.get("/sales",(req,res)=>{

db.query("SELECT * FROM sales",(err,result)=>{

if(err){
return res.status(500).json({
message:"Database Error"
});
}

res.json(result);

});

});




// Create Challan

app.post("/sales",(req,res)=>{


const {
customerName,
products:saleProducts,
status
}=req.body;



if(!customerName || !saleProducts || saleProducts.length===0){

return res.status(400).json({

message:"Customer and products required"

});

}




const sale={


challanNumber:"CH-"+Date.now(),


customerName,


products:saleProducts,



totalQuantity:
saleProducts.reduce(
(sum,item)=>
sum+Number(item.quantity),
0
),



totalAmount:
saleProducts.reduce(
(sum,item)=>
sum+(Number(item.price)*Number(item.quantity)),
0
),



status:status || "Draft",



createdBy:"Sales"

};





const sql = `
INSERT INTO sales
(challanNumber,customerName,products,totalQuantity,totalAmount,status,createdBy)
VALUES (?,?,?,?,?,?,?)
`;



const values=[

sale.challanNumber,

sale.customerName,

JSON.stringify(sale.products),

sale.totalQuantity,

sale.totalAmount,

sale.status,

sale.createdBy

];





db.query(sql,values,(err,result)=>{


if(err){

return res.status(500).json({

message:"Sales Save Failed"

});

}



res.json({

message:"Challan Created Successfully",

id:result.insertId

});



});


});








// ================= SERVER =================


app.listen(5000,()=>{


console.log(

"🚀 Server running on port 5000"

);


});