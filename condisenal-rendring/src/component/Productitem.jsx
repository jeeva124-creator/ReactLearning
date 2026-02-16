import React from "react";
import Productdetials from "./productdetials";

function Productitem({ product }) {
  return (
    <div>
      <h1>Displaying Product Items</h1>

      <Productdetials
        deepName={product.name}
        deepPrice={product.price}
        deepDescription={product.description}
      />
    </div>
  );
}

export default Productitem;
