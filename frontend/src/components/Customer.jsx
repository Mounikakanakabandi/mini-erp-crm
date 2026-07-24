import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function Customer(){


const navigate = useNavigate();


const emptyCustomer={

name:"",
mobile:"",
email:"",
business:"",
gstNumber:"",
type:"Retail",
address:"",
city:"",
state:"",
status:"Lead",
followUpDate:"",
notes:""

};



const [customer,setCustomer]=useState(emptyCustomer);

const [customers,setCustomers]=useState([]);

const [search,setSearch]=useState("");

const [editId,setEditId]=useState(null);





const handleChange=(e)=>{

setCustomer({

...customer,

[e.target.name]:e.target.value

});

};





const getCustomers=async()=>{


const res=await fetch(
"http://localhost:5000/customers"
);


const data=await res.json();


setCustomers(data);


};





useEffect(()=>{

getCustomers();

},[]);






const saveCustomer=async()=>{


if(!customer.name || !customer.mobile){

alert("Name and Mobile required");

return;

}



let url="http://localhost:5000/customers";

let method="POST";



if(editId){

url=

`http://localhost:5000/customers/${editId}`;

method="PUT";

}



const res=await fetch(url,{

method,

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(customer)

});



const data=await res.json();


alert(data.message);



setCustomer(emptyCustomer);

setEditId(null);

getCustomers();


};







const editCustomer=(item)=>{


setCustomer(item);

setEditId(item.id);


};







const deleteCustomer=async(id)=>{


if(!window.confirm("Delete Customer?"))

return;



await fetch(

`http://localhost:5000/customers/${id}`,

{

method:"DELETE"

}

);



getCustomers();


};








const filteredCustomers=

customers.filter((item)=>

item.name

?.toLowerCase()

.includes(search.toLowerCase())

);








return(


<div style={{padding:"20px"}}>


<h2>
Customer CRM Management
</h2>





<input

placeholder="Search Customer"

value={search}

onChange={(e)=>setSearch(e.target.value)}

style={{

padding:"10px",

width:"300px"

}}

/>



<br/><br/>





<input

name="name"

placeholder="Customer Name"

value={customer.name}

onChange={handleChange}

/>



<br/><br/>



<input

name="mobile"

placeholder="Mobile Number"

value={customer.mobile}

onChange={handleChange}

/>



<br/><br/>




<input

name="email"

placeholder="Email"

value={customer.email}

onChange={handleChange}

/>



<br/><br/>




<input

name="business"

placeholder="Business Name"

value={customer.business}

onChange={handleChange}

/>



<br/><br/>




<input

name="gstNumber"

placeholder="GST Number"

value={customer.gstNumber}

onChange={handleChange}

/>



<br/><br/>




<select

name="type"

value={customer.type}

onChange={handleChange}

>

<option>Retail</option>

<option>Wholesale</option>

<option>Distributor</option>

</select>




<br/><br/>




<input

name="city"

placeholder="City"

value={customer.city}

onChange={handleChange}

/>



<br/><br/>




<select

name="status"

value={customer.status}

onChange={handleChange}

>

<option>Lead</option>

<option>Active</option>

<option>Inactive</option>

</select>




<br/><br/>




<input

name="followUpDate"

type="date"

value={customer.followUpDate}

onChange={handleChange}

/>



<br/><br/>




<textarea

name="notes"

placeholder="Follow-up Notes"

value={customer.notes}

onChange={handleChange}

/>



<br/><br/>




<button onClick={saveCustomer}>

{

editId

?

"Update Customer"

:

"Add Customer"

}

</button>






<hr/>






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

<th>Name</th>

<th>Mobile</th>

<th>Status</th>

<th>Actions</th>

</tr>


</thead>





<tbody>


{

filteredCustomers.map((item)=>(


<tr key={item.id}>


<td>{item.name}</td>


<td>{item.mobile}</td>


<td>{item.status}</td>


<td>


<button

onClick={()=>navigate(

"/customer-details",

{

state:item

}

)}

>

View

</button>





<button

onClick={()=>editCustomer(item)}

style={{marginLeft:"10px"}}

>

Edit

</button>





<button

onClick={()=>deleteCustomer(item.id)}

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


export default Customer;