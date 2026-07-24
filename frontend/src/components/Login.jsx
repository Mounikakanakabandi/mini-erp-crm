import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login(){

const navigate = useNavigate();


const [username,setUsername]=useState("");
const [password,setPassword]=useState("");



const handleLogin=(e)=>{

e.preventDefault();



let role="";


if(username==="admin" && password==="admin"){

role="Admin";

}


else if(username==="sales" && password==="sales"){

role="Sales";

}


else if(username==="warehouse" && password==="warehouse"){

role="Warehouse";

}


else if(username==="accounts" && password==="accounts"){

role="Accounts";

}


else{

alert("Invalid Username or Password");

return;

}



localStorage.setItem(
"isLoggedIn",
"true"
);


localStorage.setItem(
"username",
username
);


localStorage.setItem(
"role",
role
);



navigate("/");


};






return(


<div

style={{

height:"100vh",

display:"flex",

justifyContent:"center",

alignItems:"center",

background:"#ecf0f1"

}}

>



<form

onSubmit={handleLogin}

style={{

background:"white",

padding:"30px",

width:"400px",

borderRadius:"10px",

boxShadow:"0 0 10px gray"

}}

>


<h2 style={{textAlign:"center"}}>

Mini ERP + CRM Login

</h2>



<input

placeholder="Username"

value={username}

onChange={(e)=>setUsername(e.target.value)}

style={{

width:"100%",

padding:"10px"

}}

/>



<br/><br/>



<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

style={{

width:"100%",

padding:"10px"

}}

/>



<br/><br/>




<button

style={{

width:"100%",

padding:"10px",

background:"#3498db",

color:"white",

border:"none"

}}

>

Login

</button>





<div

style={{

marginTop:"20px",

background:"#f5f6fa",

padding:"15px"

}}

>


<h3>
Demo Login Details
</h3>


<table

border="1"

cellPadding="8"

style={{

width:"100%",

borderCollapse:"collapse"

}}

>


<tbody>


<tr>

<th>Role</th>

<th>Username</th>

<th>Password</th>

</tr>


<tr>

<td>Admin</td>

<td>admin</td>

<td>admin</td>

</tr>



<tr>

<td>Sales</td>

<td>sales</td>

<td>sales</td>

</tr>




<tr>

<td>Warehouse</td>

<td>warehouse</td>

<td>warehouse</td>

</tr>




<tr>

<td>Accounts</td>

<td>accounts</td>

<td>accounts</td>

</tr>


</tbody>


</table>


</div>



</form>


</div>


);


}


export default Login;