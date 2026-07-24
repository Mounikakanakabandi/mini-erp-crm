import { useNavigate } from "react-router-dom";


function Navbar(){

const navigate = useNavigate();


const username =
localStorage.getItem("username") || "User";


const role =
localStorage.getItem("role") || "Role";



const logout = ()=>{

localStorage.clear();

navigate("/login");

};



return(

<div

style={{

height:"70px",

background:"#fff",

display:"flex",

justifyContent:"space-between",

alignItems:"center",

padding:"0 30px",

boxShadow:"0 2px 5px rgba(0,0,0,0.1)"

}}

>


<h2>

Mini ERP + CRM Dashboard

</h2>




<div

style={{

display:"flex",

alignItems:"center",

gap:"15px"

}}

>


<div>

<b>{username}</b>

<br/>

<small>
{role}
</small>


</div>




<button

onClick={logout}

style={{

background:"red",

color:"white",

border:"none",

padding:"8px 15px",

borderRadius:"5px",

cursor:"pointer"

}}

>

Logout

</button>


</div>



</div>


);


}


export default Navbar;