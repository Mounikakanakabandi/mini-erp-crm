const express = require("express");
const cors = require("cors");

const app = express();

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

res.json(customers);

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



customers.push(customer);



res.status(201).json({

message:"Customer Added Successfully",

data:customer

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


const id=Number(req.params.id);



customers=

customers.filter(

c=>c.id!==id

);



res.json({

message:"Customer Deleted Successfully"

});


});







// ================= PRODUCTS =================



// Get Products

app.get("/products",(req,res)=>{

res.json(products);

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



products.push(product);



res.status(201).json({

message:"Product Added Successfully",

data:product

});


});







// Update Product


app.put("/products/:id",(req,res)=>{


const id=Number(req.params.id);



const index=products.findIndex(

p=>p.id===id

);



if(index===-1){

return res.status(404).json({

message:"Product Not Found"

});

}



products[index]={

...products[index],

...req.body

};



res.json({

message:"Product Updated Successfully",

data:products[index]

});


});








// Delete Product


app.delete("/products/:id",(req,res)=>{


const id=Number(req.params.id);



products=

products.filter(

p=>p.id!==id

);



res.json({

message:"Product Deleted Successfully"

});


});
// ================= INVENTORY =================


// Get Inventory

app.get("/inventory",(req,res)=>{

res.json(inventories);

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



inventories.push(movement);



res.status(201).json({

message:"Inventory Added Successfully",

data:movement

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


const id=Number(req.params.id);



inventories=

inventories.filter(

i=>i.id!==id

);



res.json({

message:"Inventory Deleted Successfully"

});


});









// ================= SALES CHALLAN =================




// Get Sales

app.get("/sales",(req,res)=>{

res.json(sales);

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







// Check Stock

if(status==="Confirmed"){



for(let item of saleProducts){



const productIndex = products.findIndex(

p=>p.name===item.productName

);



if(productIndex===-1){


return res.status(404).json({

message:

`${item.productName} Not Found`

});


}






if(

Number(products[productIndex].stock)

<

Number(item.quantity)

){


return res.status(400).json({

message:

`Insufficient Stock for ${item.productName}`

});


}



}



}








// Reduce Stock + Create Inventory OUT Log


if(status==="Confirmed"){



saleProducts.forEach((item)=>{



const productIndex = products.findIndex(

p=>p.name===item.productName

);





products[productIndex].stock =

Number(products[productIndex].stock)

-

Number(item.quantity);






inventories.push({


id:inventoryId++,


product:item.productName,


movementType:"OUT",


quantity:item.quantity,


warehouseLocation:

products[productIndex].warehouseLocation,


reason:"Sales Challan",


createdBy:"Sales",


date:new Date()

.toISOString()

.split("T")[0]


});



});



}








const sale={



id:saleId++,



challanNumber:

"CH-"+Date.now(),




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

sum+

(Number(item.price)*Number(item.quantity)),

0

),




status:status || "Draft",




createdBy:"Sales",




date:new Date()

.toISOString()

.split("T")[0]



};





sales.push(sale);





res.status(201).json({

message:"Challan Created Successfully",

data:sale

});



});









// Update Challan


app.put("/sales/:id",(req,res)=>{


const id=Number(req.params.id);



const index=sales.findIndex(

s=>s.id===id

);



if(index===-1){


return res.status(404).json({

message:"Challan Not Found"

});


}





sales[index]={

...sales[index],

...req.body

};



res.json({

message:"Challan Updated Successfully",

data:sales[index]

});


});









// Delete Challan


app.delete("/sales/:id",(req,res)=>{


const id=Number(req.params.id);



sales=

sales.filter(

s=>s.id!==id

);



res.json({

message:"Challan Deleted Successfully"

});


});










// ================= SERVER =================


app.listen(5000,()=>{


console.log(

"🚀 Server running on port 5000"

);


});