import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaWarehouse
} from "react-icons/fa";


function Dashboard(){


const navigate = useNavigate();


const [customers,setCustomers]=useState([]);
const [products,setProducts]=useState([]);
const [sales,setSales]=useState([]);



useEffect(()=>{


fetch("http://localhost:5000/customers")
.then(res=>res.json())
.then(data=>setCustomers(data));



fetch("http://localhost:5000/products")
.then(res=>res.json())
.then(data=>setProducts(data));



fetch("http://localhost:5000/sales")
.then(res=>res.json())
.then(data=>setSales(data));


},[]);




const totalSales = sales.reduce(

(sum,item)=>

sum + Number(item.totalAmount || 0),

0

);



const lowStock = products.filter(

(p)=>

Number(p.stock)<=Number(p.minimumStock)

).length;






const cards=[


{

title:"Customers",

value:customers.length,

icon:<FaUsers/>,

color:"#3498db",

path:"/customers"

},



{

title:"Products",

value:products.length,

icon:<FaBox/>,

color:"#2ecc71",

path:"/products"

},



{

title:"Sales",

value:"₹ "+totalSales,

icon:<FaShoppingCart/>,

color:"#9b59b6",

path:"/sales"

},



{

title:"Inventory",

value:lowStock+" Low Stock",

icon:<FaWarehouse/>,

color:"#e67e22",

path:"/inventory"

}


];





return(


<div style={{padding:"25px"}}>


<h1>
ERP + CRM Dashboard
</h1>


<p>
Business overview and management summary
</p>





<div

style={{

display:"grid",

gridTemplateColumns:"repeat(4,1fr)",

gap:"20px",

marginTop:"30px"

}}

>



{

cards.map((card,index)=>(


<div

key={index}

onClick={()=>navigate(card.path)}

style={{


background:card.color,

color:"white",

padding:"25px",

borderRadius:"15px",

cursor:"pointer",

boxShadow:"0 5px 15px rgba(0,0,0,0.2)",

transition:"0.3s"


}}


>


<div

style={{

fontSize:"35px"

}}

>

{card.icon}

</div>



<h3>

{card.title}

</h3>



<h2>

{card.value}

</h2>



</div>



))


}



</div>


</div>


);


}


export default Dashboard;