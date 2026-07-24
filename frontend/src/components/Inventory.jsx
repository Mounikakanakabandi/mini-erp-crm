import { useEffect, useState } from "react";


function Inventory(){


const emptyInventory={

product:"",
movementType:"IN",
quantity:"",
warehouseLocation:"",
reason:""

};



const [inventory,setInventory]=useState(emptyInventory);

const [inventories,setInventories]=useState([]);

const [search,setSearch]=useState("");

const [editId,setEditId]=useState(null);





const handleChange=(e)=>{

setInventory({

...inventory,

[e.target.name]:e.target.value

});

};





const getInventory=async()=>{


const res=await fetch(

"http://localhost:5000/inventory"

);


const data=await res.json();


setInventories(data);


};





useEffect(()=>{

getInventory();

},[]);






const saveInventory=async()=>{


if(!inventory.product || !inventory.quantity){

alert("Product and Quantity required");

return;

}




let url="http://localhost:5000/inventory";

let method="POST";



if(editId){


url=

`http://localhost:5000/inventory/${editId}`;


method="PUT";


}




const res=await fetch(url,{

method,

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(inventory)

});



const data=await res.json();


alert(data.message);



setInventory(emptyInventory);

setEditId(null);

getInventory();


};








const editInventory=(item)=>{


setInventory({

product:item.product || "",

movementType:item.movementType || "IN",

quantity:item.quantity || "",

warehouseLocation:item.warehouseLocation || "",

reason:item.reason || ""

});


setEditId(item.id);


};








const deleteInventory=async(id)=>{


if(!window.confirm("Delete Inventory?"))

return;



await fetch(

`http://localhost:5000/inventory/${id}`,

{

method:"DELETE"

}

);



getInventory();


};









const filteredInventory=

inventories.filter((item)=>

item.product

?.toLowerCase()

.includes(search.toLowerCase())

);







return(


<div style={{padding:"20px"}}>


<h2>
Inventory / Warehouse Management
</h2>




<input

placeholder="Search Product"

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>


<br/><br/>





<input

name="product"

placeholder="Product Name"

value={inventory.product}

onChange={handleChange}

/>


<br/><br/>





<select

name="movementType"

value={inventory.movementType}

onChange={handleChange}

>


<option value="IN">

Stock IN

</option>


<option value="OUT">

Stock OUT

</option>


</select>



<br/><br/>





<input

name="quantity"

type="number"

placeholder="Quantity"

value={inventory.quantity}

onChange={handleChange}

/>


<br/><br/>





<input

name="warehouseLocation"

placeholder="Warehouse Location"

value={inventory.warehouseLocation}

onChange={handleChange}

/>


<br/><br/>





<input

name="reason"

placeholder="Reason"

value={inventory.reason}

onChange={handleChange}

/>


<br/><br/>





<button onClick={saveInventory}>


{

editId

?

"Update Movement"

:

"Add Movement"

}


</button>





<hr/>





<h3>
Stock Movement History
</h3>





<table

border="1"

cellPadding="10"

style={{

width:"100%",

borderCollapse:"collapse"

}}

>



<thead>


<tr>

<th>Product</th>

<th>Type</th>

<th>Quantity</th>

<th>Warehouse</th>

<th>Reason</th>

<th>Date</th>

<th>Actions</th>

</tr>


</thead>





<tbody>



{

filteredInventory.map((item)=>(


<tr key={item.id}>


<td>{item.product}</td>


<td>

{

item.movementType==="IN"

?

<span style={{color:"green"}}>
IN
</span>

:

<span style={{color:"red"}}>
OUT
</span>

}


</td>


<td>{item.quantity}</td>


<td>{item.warehouseLocation}</td>


<td>{item.reason}</td>


<td>{item.date}</td>


<td>


<button

onClick={()=>editInventory(item)}

>

Edit

</button>





<button

onClick={()=>deleteInventory(item.id)}

style={{

marginLeft:"10px",

background:"red",

color:"white"

}}

>

Delete

</button>


</td>


</tr>


))


}



</tbody>


</table>


</div>


);


}


export default Inventory;