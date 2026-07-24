import { useEffect, useState } from "react";

function Customers() {

  const emptyCustomer = {
    name: "",
    mobile: "",
    email: "",
    business: "",
    gstNumber: "",
    address: "",
    city: "",
    state: "",
    status: "Lead",
    followUpDate: "",
    notes: "",
  };


  const [customer, setCustomer] = useState(emptyCustomer);

  const [customers, setCustomers] = useState([]);

  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);



  const handleChange = (e) => {

    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });

  };



  const getCustomers = async () => {

    const response = await fetch(
      "http://localhost:5000/customers"
    );

    const data = await response.json();

    setCustomers(data);

  };



  useEffect(() => {

    getCustomers();

  }, []);




  const saveCustomer = async () => {


    if(
      customer.name === "" ||
      customer.mobile === ""
    ){

      alert("Name and Mobile are required");
      return;

    }



    let url =
    "http://localhost:5000/customers";


    let method = "POST";



    if(editId){

      url =
      `http://localhost:5000/customers/${editId}`;

      method="PUT";

    }



    const response = await fetch(
      url,
      {
        method:method,
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify(customer)
      }
    );



    const data = await response.json();


    alert(data.message);


    setCustomer(emptyCustomer);

    setEditId(null);

    getCustomers();

  };






  const editCustomer = (item)=>{


    setCustomer({

      name:item.name,
      mobile:item.mobile,
      email:item.email,
      business:item.business,
      gstNumber:item.gstNumber,
      address:item.address,
      city:item.city,
      state:item.state,
      status:item.status,
      followUpDate:item.followUpDate,
      notes:item.notes,

    });


    setEditId(item.id);


  };






  const deleteCustomer = async(id)=>{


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






  const filteredCustomers =
  customers.filter((item)=>

    item.name
    .toLowerCase()
    .includes(
      search.toLowerCase()
    )

  );





return (

<div style={{padding:"20px"}}>


<h2>
Customer CRM Management
</h2>



<input

placeholder="Search Customer"

value={search}

onChange={(e)=>
setSearch(e.target.value)
}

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




<input
name="address"
placeholder="Address"
value={customer.address}
onChange={handleChange}
/>


<br/><br/>




<input
name="city"
placeholder="City"
value={customer.city}
onChange={handleChange}
/>


<br/><br/>




<input
name="state"
placeholder="State"
value={customer.state}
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
type="date"
name="followUpDate"
value={customer.followUpDate}
onChange={handleChange}
/>


<br/><br/>




<textarea

name="notes"

placeholder="Notes"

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





<h3>
Customer List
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

<th>Code</th>
<th>Name</th>
<th>Mobile</th>
<th>Status</th>
<th>Follow Up</th>
<th>Actions</th>

</tr>

</thead>




<tbody>


{
filteredCustomers.map((item)=>(


<tr key={item.id}>


<td>
{item.customerCode}
</td>


<td>
{item.name}
</td>


<td>
{item.mobile}
</td>


<td>
{item.status}
</td>


<td>
{item.followUpDate}
</td>



<td>

<button
onClick={()=>editCustomer(item)}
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


export default Customers;