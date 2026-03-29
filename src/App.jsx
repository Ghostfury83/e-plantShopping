import React, { useState } from "react";
import ProductList from "./ProductList";
import "./App.css";

const App = () => {
  const [showProducts, setShowProducts] = useState(false);

  const handleGetStarted = () => {
    setShowProducts(true);
  };

  return (
    <div className="landing">
      {!showProducts ? (
        <>
          <h1>Welcome to Paradise Nursery</h1>
          <button onClick={handleGetStarted}>Get Started</button>
        </>
      ) : (
        <ProductList />
      )}
    </div>
  );
};

export default App;
