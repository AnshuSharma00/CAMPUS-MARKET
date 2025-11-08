import React, { createContext, useState } from "react";

// Create the context
export const ItemContext = createContext();

// Provider component
export const ItemProvider = ({ children }) => {
  const [items, setItems] = useState([
    {
      id: 1,
      title: "Second-Hand Laptop",
      price: "25000",
      category: "Electronics",
      image: "https://via.placeholder.com/200",
    },
    {
      id: 2,
      title: "Java Programming Book",
      price: "400",
      category: "Books",
      image: "https://via.placeholder.com/200",
    },
  ]);

  const addItem = (newItem) => {
    setItems((prev) => [...prev, { id: Date.now(), ...newItem }]);
  };

  return (
    <ItemContext.Provider value={{ items, addItem }}>
      {children}
    </ItemContext.Provider>
  );
};
