import { Routes, Route, Navigate } from "react-router-dom";


import Layout from "./layout/Layout";


import Login from "./components/Login";
import Customer from "./components/Customer";
import Product from "./components/Product";
import Inventory from "./components/Inventory";
import Sales from "./components/Sales";
import Accounts from "./components/Accounts";


import Dashboard from "./pages/Dashboard";
import CustomerDetails from "./pages/CustomerDetails";




function ProtectedRoute({children, allowedRoles}){


const login =
localStorage.getItem("isLoggedIn")==="true";


const role =
localStorage.getItem("role");



if(!login){

return <Navigate to="/login"/>;

}



if(
allowedRoles &&
!allowedRoles.includes(role)
){

return <Navigate to="/unauthorized"/>;

}



return children;


}





function Unauthorized(){

return(

<div style={{textAlign:"center",marginTop:"100px"}}>

<h1>
403 Unauthorized
</h1>

<p>
No permission
</p>

</div>

);

}






function App(){


return(

<Routes>


<Route

path="/login"

element={<Login/>}

/>





<Route

path="/"

element={

<ProtectedRoute
allowedRoles={[
"Admin",
"Sales",
"Warehouse",
"Accounts"
]}
>

<Layout>

<Dashboard/>

</Layout>

</ProtectedRoute>

}

/>







<Route

path="/customers"

element={

<ProtectedRoute

allowedRoles={[
"Admin",
"Sales"
]}

>

<Layout>

<Customer/>

</Layout>

</ProtectedRoute>

}

/>






<Route

path="/customer-details"

element={

<ProtectedRoute

allowedRoles={[
"Admin",
"Sales"
]}

>

<Layout>

<CustomerDetails/>

</Layout>

</ProtectedRoute>

}

/>







<Route

path="/products"

element={

<ProtectedRoute

allowedRoles={[
"Admin",
"Warehouse"
]}

>

<Layout>

<Product/>

</Layout>

</ProtectedRoute>

}

/>







<Route

path="/inventory"

element={

<ProtectedRoute

allowedRoles={[
"Admin",
"Warehouse"
]}

>

<Layout>

<Inventory/>

</Layout>

</ProtectedRoute>

}

/>







<Route

path="/sales"

element={

<ProtectedRoute

allowedRoles={[
"Admin",
"Sales",
"Accounts"
]}

>

<Layout>

<Sales/>

</Layout>

</ProtectedRoute>

}

/>







<Route

path="/accounts"

element={

<ProtectedRoute

allowedRoles={[
"Admin",
"Accounts"
]}

>

<Layout>

<Accounts/>

</Layout>

</ProtectedRoute>

}

/>







<Route

path="/unauthorized"

element={<Unauthorized/>}

/>





<Route

path="*"

element={<Navigate to="/login"/>}

/>



</Routes>


);


}


export default App;