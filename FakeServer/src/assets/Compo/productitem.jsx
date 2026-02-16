import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import {LifeLine} from "react-loading-indicators";
import useFetch from "./Costam-hook/Usefetch";
import { styled } from "@mui/material";
import { MdAddShoppingCart } from "react-icons/md";
import { FaUserEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from 'sweetalert2'  
function Productitem() {
  let navigate = useNavigate();

 


  let  {products,error,isLoding,setProducts}=useFetch('http://localhost:4000/products')

let  handleDelite= (id)=>{

  axios.delete(`http://localhost:4000/products/${id}`)
  .then(()=>{
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
 let newproduct=products.filter((product)=>product.id !==id);
 setProducts(newproduct);
});

  })
}
 
 if (isLoding){
  return <LifeLine color="#32cd32" size="medium" text="" textColor="" />

 }
else{
    return (
 
    <div className="container mt-4">
      <article>
        <span>To Create New Product</span>
       <Button onClick={()=>navigate("/newproduct")}>Click Me </Button>
      </article>
      { products.length >0 &&
          <section style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <Card style={{ width: "20rem", height: "40rem" }} key={product.id}>
            <Card.Img variant="top" src={product.image}     />
            <Card.Body>
              <Card.Title>{product.title}</Card.Title>
               <Card.Text>
                {product.price}
              </Card.Text>
             
              <Button variant="primary" ><MdAddShoppingCart /></Button>
              <Button variant="secondary" onClick={()=>{navigate(`/Update/${product.id}`)}}><FaUserEdit /></Button>
              <Button variant="danger" onClick={()=>{handleDelite(product.id)}}><MdDeleteForever /></Button>
            </Card.Body>
          </Card>
        
        ))}
      </section>
      }
    
        {error && <p>{error}</p> }
    </div>
    
  );
}
}
export default Productitem;
