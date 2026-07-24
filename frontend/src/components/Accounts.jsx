import { useEffect, useState } from "react";


function Accounts(){


const [sales,setSales]=useState([]);



const getSales=async()=>{


const res = await fetch(
"http://localhost:5000/sales"
);


const data = await res.json();


setSales(data);


};





useEffect(()=>{

getSales();

},[]);






const totalSales = sales.reduce(

(sum,item)=>

sum + Number(item.totalAmount || 0),

0

);






const confirmedBills = sales.filter(

(item)=>

item.status==="Confirmed"

).length;







return(


<div style={{padding:"20px"}}>


<h2>
Accounts Management
</h2>


<p>
Manage invoices, payments and sales reports
</p>





<div

style={{

display:"flex",

gap:"20px",

marginTop:"20px"

}}

>




<div

style={{

background:"#3498db",

color:"white",

padding:"25px",

borderRadius:"10px",

width:"220px",

textAlign:"center"

}}

>


<h3>
Total Sales
</h3>


<h2>

₹ {totalSales}

</h2>


</div>






<div

style={{

background:"#2ecc71",

color:"white",

padding:"25px",

borderRadius:"10px",

width:"220px",

textAlign:"center"

}}

>


<h3>
Confirmed Bills
</h3>


<h2>

{confirmedBills}

</h2>


</div>



</div>







<hr/>





<h2>
Invoice / Payment Details
</h2>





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

<th>
Challan No
</th>


<th>
Customer
</th>


<th>
Amount
</th>


<th>
Status
</th>


<th>
Date
</th>


</tr>


</thead>





<tbody>


{

sales.length > 0 ?


sales.map((item)=>(


<tr key={item.id}>


<td>

{item.challanNumber}

</td>



<td>

{item.customerName}

</td>




<td>

₹ {item.totalAmount || 0}

</td>




<td>

{item.status}

</td>



<td>

{item.date}

</td>



</tr>


))


:


<tr>

<td colSpan="5">

No Invoice Data Found

</td>

</tr>


}



</tbody>


</table>





</div>


);


}


export default Accounts;