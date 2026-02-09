import React, { use, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./Bottles.css";
import { addItemToLocalStorage } from "../../utilities/LocalStroage";

const Bottles = ({ bottlePromise }) => {
  const bottles = use(bottlePromise);
   
   const [cart , setCart] = useState([]);

   const handleAddToCart = (bottle) => 
   {
    const newCart = [...cart , bottle];
    setCart(newCart);

    // save the bottle in the local storage
    addItemToLocalStorage(bottle.id);
   }
   
  return (
    <div>
      <h2>Total Bottle : {bottles.length}</h2>
      <h3>Added To Cart : {cart.length}</h3>
      <div className="Bottles-container">
        {bottles.map((bottle) => (
          <Bottle key={bottle.id} 
          bottle={bottle}
          handleAddToCart={handleAddToCart}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
