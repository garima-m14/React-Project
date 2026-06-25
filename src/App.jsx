import React, { useState } from "react";
import ProductCard from "./component/ProductCard";
import Cart from "./component/Cart";
import "./App.css";
import "./component/UseEffectExample"
import UseEffectExample from "./component/UseEffectExample";
import CheckSyntheticEvents from "./component/CheckSyntheticEvents"; 
import FormValidation from "./component/FormValidation";

function App() {
 const [products, setProducts] = useState([
  {
    id: 1,
    name: "iPhone 15",
    category: "Mobile",
    price: 79999,
    stock: 5,
    rating: 4.8,
    image: "https://tse3.mm.bing.net/th/id/OIP.-Ka1xWG2AGuRf99YFCJVcQHaEK?pid=Api&P=0&h=180"
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    category: "Mobile",
    price: 69999,
    stock: 4,
    rating: 4.7,
    image: "https://tse3.mm.bing.net/th/id/OIP.zW2vsaFBpmTlfDo9gypsCgHaHd?pid=Api&P=0&h=180"
  },
  {
    id: 3,
    name: "MacBook Air",
    category: "Laptop",
    price: 99999,
    stock: 3,
    rating: 4.9,
    image: "https://tse2.mm.bing.net/th/id/OIP.XIViuNxLvOR0Gf1AgFjv4gAAAA?pid=Api&P=0&h=180"
  },
  {
    id: 4,
    name: "Dell Laptop",
    category: "Laptop",
    price: 59999,
    stock: 6,
    rating: 4.5,
    image: "https://tse1.mm.bing.net/th/id/OIP.d2VBNfjeY88btYk1Ux8o3wHaE1?pid=Api&P=0&h=180"
  },
  {
    id: 5,
    name: "Boat Headphones",
    category: "Audio",
    price: 2999,
    stock: 10,
    rating: 4.4,
    image: "https://tse3.mm.bing.net/th/id/OIP.UOHEztQ3bZK2A4lJ5NYJFQHaHa?pid=Api&P=0&h=180"
  },
  {
    id: 6,
    name: "Sony Headphones",
    category: "Audio",
    price: 4999,
    stock: 8,
    rating: 4.8,
    image: "https://tse4.mm.bing.net/th/id/OIP.WAb4laB2UujQjU6Vifbu1QHaHa?pid=Api&P=0&h=180"
  },
  {
    id: 7,
    name: "Smart Watch",
    category: "Wearable",
    price: 3999,
    stock: 7,
    rating: 4.3,
    image: "https://m.media-amazon.com/images/I/71AcGKTe9+L._AC_SL1500_.jpg"
  },
  {
    id: 8,
    name: "Gaming Mouse",
    category: "Accessories",
    price: 1499,
    stock: 9,
    rating: 4.5,
    image: "https://tse2.mm.bing.net/th/id/OIP.P5-noHdfw7RIs9rpIruiAgHaHa?pid=Api&P=0&h=180"
  },
  {
    id: 9,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 2499,
    stock: 5,
    rating: 4.6,
    image: "https://tse3.mm.bing.net/th/id/OIP.BCn0nr2tvWnBj8buLeb8gQHaGH?pid=Api&P=0&h=180"
  },
  {
    id: 10,
    name: "Bluetooth Speaker",
    category: "Audio",
    price: 1999,
    stock: 12,
    rating: 4.2,
    image: "https://tse3.mm.bing.net/th/id/OIP.hJ5dQXc-PlDAr9o4dXdHxwHaE6?pid=Api&P=0&h=180"
  },
  {
    id: 11,
    name: "Tablet",
    category: "Electronics",
    price: 24999,
    stock: 4,
    rating: 4.7,
    image: "https://img.us.news.samsung.com/us/wp-content/uploads/2019/07/30155346/Product-Image-Galaxy-Tab-S6-2.jpg"
  },
  {
    id: 12,
    name: "Power Bank",
    category: "Accessories",
    price: 999,
    stock: 15,
    rating: 4.1,
    image: "https://tse2.mm.bing.net/th/id/OIP.X-E5JyMNhSz3duRP9pZTHAHaFR?pid=Api&P=0&h=180"
  }
]);

  const [cart, setCart] = useState([]);

  const addToCart = (id) => {
    const updatedProducts = products.map((product) => {
      if (product.id === id && product.stock > 0) {
        setCart([...cart, product]);
        return { ...product, stock: product.stock - 1 };
      }
      return product;
    });

    setProducts(updatedProducts);
  };

  return (
    <>
     <FormValidation/>
    <div>

      <h1>Search User</h1>
      
    </div>
    
    <div>
     
      <CheckSyntheticEvents/>
      <UseEffectExample/>
        <header className="navbar">
  <h1>🛒 ShopEasy</h1>

  <div className="cart-count">
    Cart ({cart.length})
  </div>
      </header>

      <div className="main-container">
        <div className="products">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>

        <Cart cart={cart} />
      </div>
    </div>
    </>
  );
}

export default App;