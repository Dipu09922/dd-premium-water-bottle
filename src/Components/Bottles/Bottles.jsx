import React, { use, useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./Bottles.css";
import { addItemToLocalStorage, getStoredCart, removeFromCart } from "../../utilities/LocalStorage";
import Cart from "../Cart/Cart";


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

   const handleRemoveFromCart=(id)=>
   {
    console.log("removed",id)
    const remainingCart = cart.filter(bottle=> bottle.id !==id)
    setCart(remainingCart);
    removeFromCart(id);
   }

  //  useEffect
  
  useEffect(()=>
    {
      const storedCartIds = getStoredCart();
      // console.log(storedCartIds,bottles);
      const storedCart = [];
      for(const id of storedCartIds)
      {
          const cartBottle = bottles.find(bottle => bottle.id===id);
          if(cartBottle)
          {
              storedCart.push(cartBottle);
          }
      }
      setCart(storedCart);
      
    },[bottles])

  return (
    <div>
      <h2>Total Bottle : {bottles.length}</h2>
      <h3>Added To Cart : {cart.length}</h3>
      <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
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
