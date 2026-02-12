const getCartFromLocalStroage = () =>
{
    const storedCartString = localStorage.getItem('cart');
    
    if(storedCartString)
    {
      const storedConvertedCart = JSON.parse(storedCartString);
      return storedConvertedCart;
    }
    return [];
} 


const addItemToLocalStorage = (id) =>
{
  const cart = getCartFromLocalStroage();
  cart.push(id);
//   const newCart = [...cart,id]; evabeo push na kore kora jabe
// save the new cart to the local storage
SaveCartToLocalStorage(cart);

}

const SaveCartToLocalStorage = (cart) =>
{

    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart',cartStringified);
}

const removeFromLocalStorage=(id)=>{
  const storedCart =getCartFromLocalStroage();
  const remainingCart = storedCart.filter(storedCartId=> storedCartId !==id);
  SaveCartToLocalStorage(remainingCart);
}

export{getCartFromLocalStroage as getStoredCart,
    addItemToLocalStorage ,
    removeFromLocalStorage as removeFromCart
}