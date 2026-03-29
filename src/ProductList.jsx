import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./CartSlice";

const plantCategories = [
  {
    category: "Indoor Plants",
    plants: [
      { id: 1, name: "Snake Plant", price: 250, image: "https://via.placeholder.com/150" },
      { id: 2, name: "Money Plant", price: 180, image: "https://via.placeholder.com/150" },
      { id: 3, name: "Peace Lily", price: 300, image: "https://via.placeholder.com/150" },
      { id: 4, name: "Spider Plant", price: 220, image: "https://via.placeholder.com/150" },
      { id: 5, name: "Aloe Vera", price: 200, image: "https://via.placeholder.com/150" },
      { id: 6, name: "ZZ Plant", price: 350, image: "https://via.placeholder.com/150" }
    ]
  },
  {
    category: "Outdoor Plants",
    plants: [
      { id: 7, name: "Rose", price: 150, image: "https://via.placeholder.com/150" },
      { id: 8, name: "Hibiscus", price: 180, image: "https://via.placeholder.com/150" },
      { id: 9, name: "Jasmine", price: 200, image: "https://via.placeholder.com/150" },
      { id: 10, name: "Tulsi", price: 120, image: "https://via.placeholder.com/150" },
      { id: 11, name: "Bougainvillea", price: 250, image: "https://via.placeholder.com/150" },
      { id: 12, name: "Sunflower", price: 160, image: "https://via.placeholder.com/150" }
    ]
  }
];

const ProductList = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Our Plants</h2>

      {plantCategories.map((cat) => (
        <div key={cat.category}>
          <h3>{cat.category}</h3>

          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {cat.plants.map((plant) => (
              <div key={plant.id} style={{ margin: "10px", border: "1px solid #ccc", padding: "10px" }}>
                <img src={plant.image} alt={plant.name} />
                <h4>{plant.name}</h4>
                <p>₹{plant.price}</p>
                <button onClick={() => dispatch(addItem(plant))}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
