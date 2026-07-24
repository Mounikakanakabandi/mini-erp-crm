import { useEffect, useState } from "react";

function Sales() {

  const emptySale = {
    customerName: "",
    productName: "",
    quantity: "",
    price: "",
    discount: "",
    gst: "",
    status: "Draft",
  };


  const [sale, setSale] = useState(emptySale);

  const [sales, setSales] = useState([]);

  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);



  const handleChange = (e) => {

    setSale({
      ...sale,
      [e.target.name]: e.target.value,
    });

  };



  const getSales = async () => {

    const response = await fetch(
      "http://localhost:5000/sales"
    );

    const data = await response.json();

    setSales(data);

  };



  useEffect(() => {

    getSales();

  }, []);





  const saveSale = async () => {


    if(
      sale.customerName === "" ||
      sale.productName === "" ||
      sale.quantity === ""
    ){

      alert("Customer, Product and Quantity required");

      return;

    }



    let url =
    "http://localhost:5000/sales";


    let method="POST";



    if(editId){

      url =
      `http://localhost:5000/sales/${editId}`;

      method="PUT";

    }



    const response =
    await fetch(url,{

      method:method,

      headers:{
        "Content-Type":"application/json",
      },

      body:JSON.stringify(sale)

    });



    const data =
    await response.json();



    alert(data.message);



    setSale(emptySale);

    setEditId(null);

    getSales();


  };






  const editSale = (item)=>{


    setSale({

      customerName:item.customerName,

      productName:item.productName,

      quantity:item.quantity,

      price:item.price,

      discount:item.discount,

      gst:item.gst,

      status:item.status,

    });


    setEditId(item.id);


  };






  const deleteSale = async(id)=>{


    if(!window.confirm("Delete Sale?"))
      return;



    await fetch(

      `http://localhost:5000/sales/${id}`,

      {
        method:"DELETE"
      }

    );


    getSales();


  };






  const filteredSales =
  sales.filter((item)=>

    item.customerName
    .toLowerCase()
    .includes(search.toLowerCase())

    ||

    item.productName
    .toLowerCase()
    .includes(search.toLowerCase())

  );





return (

<div style={{padding:"20px"}}>


<h2>
Sales Management
</h2>



<input

placeholder="Search Customer/Product"

value={search}

onChange={(e)=>
setSearch(e.target.value)
}

/>


<br/><br/>




<input

name="customerName"

placeholder="Customer Name"

value={sale.customerName}

onChange={handleChange}

/>


<br/><br/>




<input

name="productName"

placeholder="Product Name"

value={sale.productName}

onChange={handleChange}

/>


<br/><br/>




<input

type="number"

name="quantity"

placeholder="Quantity"

value={sale.quantity}

onChange={handleChange}

/>


<br/><br/>




<input

type="number"

name="price"

placeholder="Price"

value={sale.price}

onChange={handleChange}

/>


<br/><br/>




<input

type="number"

name="discount"

placeholder="Discount"

value={sale.discount}

onChange={handleChange}

/>


<br/><br/>




<input

type="number"

name="gst"

placeholder="GST"

value={sale.gst}

onChange={handleChange}

/>


<br/><br/>




<select

name="status"

value={sale.status}

onChange={handleChange}

>

<option>
Draft
</option>

<option>
Confirmed
</option>

</select>



<br/><br/>




<button onClick={saveSale}>

{
editId
?
"Update Sale"
:
"Add Sale"
}

</button>





<hr/>





<h3>
Sales List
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

<th>Challan No</th>

<th>Customer</th>

<th>Product</th>

<th>Quantity</th>

<th>Total</th>

<th>Status</th>

<th>Date</th>

<th>Actions</th>

</tr>

</thead>





<tbody>


{

filteredSales.map((item)=>(


<tr key={item.id}>


<td>
{item.challanNumber}
</td>


<td>
{item.customerName}
</td>


<td>
{item.productName}
</td>


<td>
{item.quantity}
</td>


<td>
₹ {item.total}
</td>


<td>
{item.status}
</td>


<td>
{item.date}
</td>




<td>


<button
onClick={()=>editSale(item)}
>
Edit
</button>



<button

onClick={()=>deleteSale(item.id)}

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


export default Sales;