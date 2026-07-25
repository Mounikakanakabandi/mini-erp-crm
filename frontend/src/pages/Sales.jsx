const saveSale = async () => {

  if(
    sale.customerName === "" ||
    sale.productName === "" ||
    sale.quantity === ""
  ){

    alert("Customer, Product and Quantity required");

    return;

  }


  let url = "http://localhost:5000/sales";

  let method = "POST";


  if(editId){

    url = `http://localhost:5000/sales/${editId}`;

    method = "PUT";

  }


  const saleData = {

    customerName: sale.customerName,

    products:[
      {
        productName: sale.productName,
        quantity: Number(sale.quantity),
        price: Number(sale.price)
      }
    ],

    status: sale.status

  };


  const response = await fetch(url,{

    method: method,

    headers:{
      "Content-Type":"application/json",
    },

    body: JSON.stringify(saleData)

  });


  const data = await response.json();


  alert(data.message);


  setSale(emptySale);

  setEditId(null);

  getSales();

};