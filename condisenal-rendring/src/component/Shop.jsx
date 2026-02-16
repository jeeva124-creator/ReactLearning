import React, { useState } from 'react'
import Productitem from './productitem'

function Shop() {

    let [product,useproduct]=useState(
      {name:"iphon",
        price:10000,
        description:"8 GB Ram 128GB",})
  return (
    <div>
      <h1>Welcome to my Shop</h1>
      <Productitem product={product}/>
    </div>
  )
}

export default Shop
