import { useEffect, useState } from "react";

function Products() {

  const emptyProduct = {
    sku: "",
    name: "",
    category: "",
    price: "",
    stock: "",
    minimumStock: "",
    warehouseLocation: "",
  };


  const [product, setProduct] = useState(emptyProduct);

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);



  const handleChange = (e) => {

    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });

  };



  const getProducts = async () => {

    const response = await fetch(
      "http://localhost:5000/products"
    );

    const data = await response.json();

    setProducts(data);

  };



  useEffect(() => {

    getProducts();

  }, []);




  const saveProduct = async () => {


    if(
      product.name === "" ||
      product.price === ""
    ){

      alert("Product name and price required");
      return;

    }



    let url =
    "http://localhost:5000/products";


    let method="POST";



    if(editId){

      url =
      `http://localhost:5000/products/${editId}`;

      method="PUT";

    }



    const response =
    await fetch(url,{

      method:method,

      headers:{
        "Content-Type":"application/json",
      },

      body:JSON.stringify(product)

    });



    const data =
    await response.json();


    alert(data.message);



    setProduct(emptyProduct);

    setEditId(null);

    getProducts();


  };






  const editProduct = (item)=>{


    setProduct({

      sku:item.sku,

      name:item.name,

      category:item.category,

      price:item.price,

      stock:item.stock,

      minimumStock:item.minimumStock,

      warehouseLocation:item.warehouseLocation

    });


    setEditId(item.id);


  };






  const deleteProduct = async(id)=>{


    if(!window.confirm("Delete Product?"))
      return;



    await fetch(

      `http://localhost:5000/products/${id}`,

      {
        method:"DELETE"
      }

    );


    getProducts();


  };







  const filteredProducts =
  products.filter((item)=>

    item.name
    .toLowerCase()
    .includes(
      search.toLowerCase()
    )

  );





return (

<div style={{padding:"20px"}}>


<h2>
Product Management
</h2>



<input

placeholder="Search Product"

value={search}

onChange={(e)=>
setSearch(e.target.value)
}

/>



<br/><br/>




<input

name="sku"

placeholder="SKU"

value={product.sku}

onChange={handleChange}

/>


<br/><br/>




<input

name="name"

placeholder="Product Name"

value={product.name}

onChange={handleChange}

/>


<br/><br/>




<input

name="category"

placeholder="Category"

value={product.category}

onChange={handleChange}

/>


<br/><br/>




<input

type="number"

name="price"

placeholder="Price"

value={product.price}

onChange={handleChange}

/>


<br/><br/>




<input

type="number"

name="stock"

placeholder="Stock"

value={product.stock}

onChange={handleChange}

/>


<br/><br/>




<input

type="number"

name="minimumStock"

placeholder="Minimum Stock"

value={product.minimumStock}

onChange={handleChange}

/>


<br/><br/>




<input

name="warehouseLocation"

placeholder="Warehouse Location"

value={product.warehouseLocation}

onChange={handleChange}

/>


<br/><br/>




<button onClick={saveProduct}>

{
editId
?
"Update Product"
:
"Add Product"
}

</button>





<hr/>





<h3>
Product List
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

<th>SKU</th>

<th>Name</th>

<th>Category</th>

<th>Price</th>

<th>Stock</th>

<th>Actions</th>


</tr>

</thead>





<tbody>


{

filteredProducts.map((item)=>(


<tr key={item.id}>


<td>
{item.productCode}
</td>


<td>
{item.sku}
</td>


<td>
{item.name}
</td>


<td>
{item.category}
</td>


<td>
₹ {item.price}
</td>


<td>

{
Number(item.stock)
<=
Number(item.minimumStock)

?

<span style={{color:"red"}}>
{item.stock} (Low Stock)
</span>

:

item.stock

}


</td>



<td>


<button
onClick={()=>editProduct(item)}
>
Edit
</button>



<button

onClick={()=>deleteProduct(item.id)}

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


export default Products;