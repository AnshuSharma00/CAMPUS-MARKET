import { useState } from "react";
import "./Search.css";

function Search() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  // ✅ Items list with categories
  const items = [
    { id: 1, name: "Used Laptop", category: "Electronics", price: "₹25,000", image: "https://via.placeholder.com/200?text=Laptop" },
    { id: 2, name: "Cycle", category: "Transport", price: "₹3,500", image: "https://via.placeholder.com/200?text=Cycle" },
    { id: 3, name: "Engineering Books", category: "Books", price: "₹800", image: "https://via.placeholder.com/200?text=Books" },
    { id: 4, name: "Mobile Charger", category: "Electronics", price: "₹400", image: "https://via.placeholder.com/200?text=Charger" },
    { id: 5, name: "Headphones", category: "Electronics", price: "₹1,200", image: "https://via.placeholder.com/200?text=Headphones" },
    { id: 6, name: "Backpack", category: "Accessories", price: "₹900", image: "https://via.placeholder.com/200?text=Backpack" },
    { id: 7, name: "Table Lamp", category: "Furniture", price: "₹600", image: "https://via.placeholder.com/200?text=Lamp" },
    { id: 8, name: "Scientific Calculator", category: "Electronics", price: "₹700", image: "https://via.placeholder.com/200?text=Calculator" },
    { id: 9, name: "USB Keyboard", category: "Electronics", price: "₹550", image: "https://via.placeholder.com/200?text=Keyboard" },
    { id: 10, name: "Study Chair", category: "Furniture", price: "₹2,500", image: "https://via.placeholder.com/200?text=Chair" },
  ];

  const categories = ["All", "Electronics", "Books", "Furniture", "Accessories", "Transport"];

  // ✅ Combined filters
  const filteredItems = items.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="search-container">
      <h2>Search Items 🔍</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search items (e.g. Laptop, Books, Cycle)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      {/* Category Buttons */}
      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      <div className="search-results">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div key={item.id} className="search-card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">{item.price}</p>
              <p className="category">{item.category}</p>
              <button>View</button>
            </div>
          ))
        ) : (
          <p className="no-results">No items found 😔</p>
        )}
      </div>
    </div>
  );
}

export default Search;
