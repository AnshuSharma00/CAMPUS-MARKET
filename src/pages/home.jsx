import { useEffect, useState } from "react";
import "./Home.css";

function Home() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Electronics",
    "Books",
    "Furniture",
    "Clothing",
    "Accessories",
    "Sports",
    "Transport",
    "Stationery",
    "Home Decor",
    "Appliances",
    "Other",
  ];

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/items");
        const data = await res.json();

        // ✅ Sort alphabetically by category name
        const sorted = [...data].sort((a, b) =>
          a.category.localeCompare(b.category)
        );

        setItems(sorted);
        setFilteredItems(sorted);
      } catch (err) {
        console.error("Error fetching items:", err);
      }
    };

    fetchItems();
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredItems(items);
    } else {
      setFilteredItems(items.filter((item) => item.category === category));
    }
  };

  return (
    <div className="home-container">
      <h2>Available Items 🛍️</h2>

      {/* Category Filter Buttons */}
      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${
              selectedCategory === cat ? "active" : ""
            }`}
            onClick={() => handleCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="item-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div key={item._id} className="item-card">
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>₹{item.price}</p>
              <p className="category">{item.category}</p>
              <p className="desc">{item.description}</p>
            </div>
          ))
        ) : (
          <p>No items found for this category 😔</p>
        )}
      </div>
    </div>
  );
}

export default Home;
