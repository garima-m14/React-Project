import React from "react";

function Cart({ cart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="cart">
      <h2>🛍 Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>No Item Added</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;