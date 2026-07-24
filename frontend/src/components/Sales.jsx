import { useEffect, useState } from "react";


function Sales(){


const [customers,setCustomers]=useState([]);

const [products,setProducts]=useState([]);

const [sales,setSales]=useState([]);



const [sale,setSale]=useState({

customerName:"",

status:"Draft"

});



const [item,setItem]=useState({

productName:"",

price:"",

quantity:""

});



const [selectedProducts,setSelectedProducts]=useState([]);





// Load data

useEffect(()=>{


fetch("http://localhost:5000/customers")

.then(res=>res.json())

.then(data=>setCustomers(data));




fetch("http://localhost:5000/products")

.then(res=>res.json())

.then(data=>setProducts(data));




getSales();



},[]);







const getSales=()=>{


fetch("http://localhost:5000/sales")

.then(res=>res.json())

.then(data=>setSales(data));


};







const selectProduct=(e)=>{


const name=e.target.value;


const product=

products.find(

p=>p.name===name

);



setItem({

productName:name,

price:product?.price || "",

quantity:""

});


};







const addProduct=()=>{


if(!item.productName || !item.quantity){

alert("Select product and quantity");

return;

}



setSelectedProducts([

...selectedProducts,

item

]);



setItem({

productName:"",

price:"",

quantity:""

});


};








const createChallan=async()=>{


if(!sale.customerName || selectedProducts.length===0){

alert("Select customer and products");

return;

}




const data={


customerName:sale.customerName,


products:selectedProducts,


status:sale.status


};





const res=

await fetch(

"http://localhost:5000/sales",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(data)

}

);




const result=await res.json();



alert(result.message);



setSale({

customerName:"",

status:"Draft"

});


setSelectedProducts([]);


getSales();



};







return(


<div style={{padding:"20px"}}>


<h2>
Sales Challan
</h2>




<h3>
Customer
</h3>



<select

value={sale.customerName}

onChange={(e)=>

setSale({

...sale,

customerName:e.target.value

})

}

>


<option>
Select Customer
</option>


{

customers.map(c=>(


<option key={c.id}>

{c.name}

</option>


))


}


</select>







<h3>
Status
</h3>



<select

value={sale.status}

onChange={(e)=>

setSale({

...sale,

status:e.target.value

})

}

>


<option>
Draft
</option>

<option>
Confirmed
</option>

<option>
Cancelled
</option>


</select>







<hr/>





<h3>
Add Products
</h3>



<select

value={item.productName}

onChange={selectProduct}

>


<option>
Select Product
</option>



{

products.map(p=>(


<option key={p.id}>

{p.name}

</option>


))


}


</select>





<br/><br/>



<input

placeholder="Price"

value={item.price}

readOnly

/>





<input

placeholder="Quantity"

value={item.quantity}

onChange={(e)=>

setItem({

...item,

quantity:e.target.value

})

}

/>





<button onClick={addProduct}>

Add Product

</button>







<h3>
Selected Products
</h3>





<table

border="1"

cellPadding="10"

style={{

borderCollapse:"collapse"

}}

>


<thead>

<tr>

<th>
Product
</th>

<th>
Price
</th>

<th>
Quantity
</th>


</tr>

</thead>



<tbody>


{

selectedProducts.map((p,index)=>(


<tr key={index}>


<td>{p.productName}</td>

<td>₹{p.price}</td>

<td>{p.quantity}</td>


</tr>


))


}


</tbody>


</table>






<br/>





<button onClick={createChallan}>

Generate Challan

</button>







<hr/>





<h3>
Challan History
</h3>





{

sales.map(s=>(


<div

key={s.id}

style={{

background:"#f5f5f5",

padding:"10px",

margin:"10px"

}}

>


<b>
{s.challanNumber}
</b>


<br/>

Customer:
{s.customerName}


<br/>

Status:
{s.status}


<br/>

Amount:
₹{s.totalAmount}


</div>


))


}



</div>


);


}


export default Sales;