import React from 'react';
import './Cart.css'

const Cart = ({cart,handleRemoveFromCart}) => {
    return (
        <div className='cart-co'>
            {
             cart.map(bottle => <div key={bottle.id}>
             <img src={bottle.img} alt="" />
             <button onClick={()=>handleRemoveFromCart(bottle.id)}>x</button>
             </div>)
            }
        </div>
    );
};

export default Cart;
// import React from "react";

// const Cart = ({ cart }) => {
//   return (
//     <div>
//       {
//         cart.map((bottle) => (
//           <div key={bottle.id}>
//             <img src={bottle.img} alt="" />
//           </div>
//         ))
//       }
//     </div>
//   );
// };

// export default Cart;
