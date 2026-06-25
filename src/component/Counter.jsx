import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Count: {count}</h1>

      <button onClick={increase} style={{ margin: "10px" }}>
        Increase
      </button>

      <button onClick={decrease}>
        Decrease
      </button>
    </div>
  );
}

export default Counter;