// import React, { useState } from "react";
// import "../assets/AmazonCard.css";

// function AmazonCard({
//   image,
//   title,
//   reviewCount,
//   boughtCount,
//   discount,
//   price,
//   mrp,
//   deliveryDate,
// }) {
//   const [count, setCount] = useState(0);

//   const increase = () => {
//     setCount(count + 1);
//   };

//   const decrease = () => {
//     if (count > 0) {
//       setCount(count - 1);
//     }
//   };

//   return (
//     <div className="amazon-card">
//       <img src={image} alt={title} className="product-image" />

//       <h3 className="product-title">{title}</h3>

//       <div className="rating-section">
//         <span className="stars">⭐⭐⭐⭐☆</span>
//         <span className="review-count">{reviewCount}</span>
//       </div>

//       <p className="bought-count">{boughtCount}</p>

//       <div className="price-section">
//         <span className="discount">{discount}</span>
//         <span className="price">₹{price}</span>
//       </div>

//       <p className="mrp">
//         M.R.P: <span>₹{mrp}</span>
//       </p>

//       <p className="prime">✓ Prime FREE Delivery</p>

//       <p className="delivery-date">{deliveryDate}</p>

//       {/* Counter Section */}
//       <div className="counter-section">
//         <button onClick={decrease}>-</button>

//         <span className="count">{count}</span>

//         <button onClick={increase}>+</button>
//       </div>
//     </div>
//   );
// }

// export default AmazonCard;
// import { useState } from "react";
// import "../assets/AmazonCard.css";

// function App() {
//   const [products, setProducts] = useState([
//     {
//       id: 1,
//       name: "Laptop",
//       price: 55000,
//       stock: 5,
//       image:
//         "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
//     },
//     {
//       id: 2,
//       name: "Smartphone",
//       price: 25000,
//       stock: 8,
//       image:
//         "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
//     },
//     {
//       id: 3,
//       name: "Headphones",
//       price: 2999,
//       stock: 10,
//       image:
//         "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
//     },
//     {
//       id: 4,
//       name: "Smart Watch",
//       price: 4999,
//       stock: 7,
//       image:
//         "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
//     },
//   ]);

//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     if (product.stock === 0) return;

//     const updatedProducts = products.map((item) =>
//       item.id === product.id
//         ? { ...item, stock: item.stock - 1 }
//         : item
//     );

//     setProducts(updatedProducts);
//     setCart([...cart, product]);
//   };

//   const totalPrice = cart.reduce(
//     (total, item) => total + item.price,
//     0
//   );

//   return (
//     <div className="container">
//       <header>
//         <h1>Tech Store</h1>
//         <p>Best Electronics at Affordable Prices</p>
//       </header>

//       <div className="main-section">
//         <div className="products">
//           {products.map((product) => (
//             <div className="card" key={product.id}>
//               <img src={product.image} alt={product.name} />

//               <h3>{product.name}</h3>

//               <p className="price">
//                 ₹{product.price.toLocaleString()}
//               </p>

//               <p className="stock">
//                 Stock Left : {product.stock}
//               </p>

//               <button
//                 disabled={product.stock === 0}
//                 onClick={() => addToCart(product)}
//               >
//                 {product.stock === 0
//                   ? "Out of Stock"
//                   : "Add To Cart"}
//               </button>
//             </div>
//           ))}
//         </div>

//         <div className="cart">
//           <h2>Shopping Cart</h2>

//           {cart.length === 0 ? (
//             <p>No Items Added</p>
//           ) : (
//             <>
//               {cart.map((item, index) => (
//                 <div className="cart-item" key={index}>
//                   <span>{item.name}</span>
//                   <span>₹{item.price}</span>
//                 </div>
//               ))}

//               <hr />

//               <h3>Total: ₹{totalPrice.toLocaleString()}</h3>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;
// import React, { useState } from "react";
// import "../assets/AmazonCard.css";

// function App() {
//   const [products, setProducts] = useState([
//     {
//       id: 1,
//       name: "Wireless Mouse",
//       price: 599,
//       stock: 5,
//       image:
//         "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
//     },
//     {
//       id: 2,
//       name: "Gaming Keyboard",
//       price: 1499,
//       stock: 4,
//       image:
//         "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500",
//     },
//     {
//       id: 3,
//       name: "Headphones",
//       price: 999,
//       stock: 3,
//       image:
//         "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
//     },
//     {
//       id: 4,
//       name: "Smart Watch",
//       price: 2499,
//       stock: 2,
//       image:
//         "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
//     },
//   ]);

//   const [cart, setCart] = useState([]);

//   const addToCart = (productId) => {
//     const updatedProducts = products.map((product) => {
//       if (product.id === productId && product.stock > 0) {
//         setCart((prevCart) => [...prevCart, product]);
//         return { ...product, stock: product.stock - 1 };
//       }
//       return product;
//     });

//     setProducts(updatedProducts);
//   };

//   const totalPrice = cart.reduce(
//     (total, item) => total + item.price,
//     0
//   );

//   return (
//     <div className="container">
//       <h1>🛒 My Shopping Store</h1>

//       <div className="product-section">
//         {products.map((product) => (
//           <div className="card" key={product.id}>
//             <img src={product.image} alt={product.name} />

//             <h3>{product.name}</h3>

//             <p className="price">₹{product.price}</p>

//             <p className="stock">
//               Stock Left: {product.stock}
//             </p>

//             <button
//               disabled={product.stock === 0}
//               onClick={() => addToCart(product.id)}
//             >
//               {product.stock === 0
//                 ? "Out of Stock"
//                 : "Add To Cart"}
//             </button>
//           </div>
//         ))}
//       </div>

//       <div className="cart-section">
//         <h2>Cart Items Array</h2>

//         {cart.length === 0 ? (
//           <p>No Items Added</p>
//         ) : (
//           <>
//             <ul>
//               {cart.map((item, index) => (
//                 <li key={index}>
//                   {item.name} - ₹{item.price}
//                 </li>
//               ))}
//             </ul>

//             <h3>Total: ₹{totalPrice}</h3>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;

import React from "react";

function ProductCard({ product, addToCart }) {
  return (
   <div className="card">

  <img src={product.image} alt={product.name} />

  <div className="card-body">

    <span className="category">
      {product.category}
    </span>

    <h3>{product.name}</h3>

    <p className="rating">
      ⭐ {product.rating}
    </p>

    <p className="price">
      ₹{product.price}
    </p>

    <p className="stock">
      Stock : {product.stock}
    </p>

    <button
      disabled={product.stock === 0}
      onClick={() => addToCart(product.id)}
    >
      Add To Cart
    </button>

  </div>

</div>
  );
}

export default ProductCard;