import { Link, useLocation } from "react-router-dom";


function Sidebar(){

const location = useLocation();


const role = localStorage.getItem("role");



const menus = {


Admin:[

{
name:"🏠 Dashboard",
path:"/"
},

{
name:"👥 Customers",
path:"/customers"
},

{
name:"📦 Products",
path:"/products"
},

{
name:"🏭 Inventory",
path:"/inventory"
},

{
name:"🛒 Sales",
path:"/sales"
},

{
name:"💰 Accounts",
path:"/accounts"
}

],




Sales:[

{
name:"🏠 Dashboard",
path:"/"
},

{
name:"👥 Customers",
path:"/customers"
},

{
name:"🛒 Sales",
path:"/sales"
}

],




Warehouse:[

{
name:"🏠 Dashboard",
path:"/"
},

{
name:"📦 Products",
path:"/products"
},

{
name:"🏭 Inventory",
path:"/inventory"
}

],




Accounts:[

{
name:"🏠 Dashboard",
path:"/"
},

{
name:"🛒 Sales",
path:"/sales"
},

{
name:"💰 Accounts",
path:"/accounts"
}

]


};




const menuList = menus[role] || [];





return(


<div

style={{

width:"240px",

height:"100vh",

background:"#2c3e50",

color:"white"

}}

>



<h2

style={{

textAlign:"center",

padding:"20px"

}}

>

🚀 Mini ERP

</h2>




<p

style={{

textAlign:"center",

color:"#ddd"

}}

>

Role: {role}

</p>





{

menuList.map((item)=>(


<Link

key={item.path}

to={item.path}

style={{

display:"block",

padding:"14px 20px",

margin:"5px",

color:"white",

textDecoration:"none",

fontSize:"16px",

borderRadius:"6px",

background:

location.pathname===item.path

?

"#3498db"

:

"transparent"

}}

>


{item.name}


</Link>


))


}



</div>


);


}


export default Sidebar;