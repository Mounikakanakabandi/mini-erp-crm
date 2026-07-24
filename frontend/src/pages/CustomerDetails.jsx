import { useLocation, useNavigate } from "react-router-dom";


function CustomerDetails(){

const location = useLocation();

const navigate = useNavigate();


const customer = location.state;



return(

<div style={{padding:"20px"}}>


<h2>
Customer Details
</h2>


{
customer ?

<div
style={{
background:"white",
padding:"20px",
borderRadius:"10px"
}}
>


<h3>{customer.name}</h3>


<p>
Mobile: {customer.mobile}
</p>


<p>
Email: {customer.email}
</p>


<p>
Business: {customer.business}
</p>


<p>
GST: {customer.gstNumber}
</p>


<p>
Status: {customer.status}
</p>


<p>
Follow Up Date: {customer.followUpDate}
</p>


<p>
Notes: {customer.notes}
</p>


<button
onClick={()=>navigate("/customers")}
>
Back
</button>


</div>


:

<h3>
No Customer Selected
</h3>


}


</div>

);

}


export default CustomerDetails;