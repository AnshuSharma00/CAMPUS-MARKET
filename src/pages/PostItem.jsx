import { useState } from "react";
import "./PostItem.css";

function PostItem() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validate required fields
    if (!form.title || !form.price || !form.category || !form.image) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price), // ensure number format
          category: form.category.trim(), // clean up spaces
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message || "Item posted successfully!");
        setForm({
          title: "",
          price: "",
          category: "",
          image: "",
          description: "",
        });
      } else {
        alert(data.message || "Failed to post item");
      }
    } catch (err) {
      console.error("Error posting item:", err);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="post-container">
      <h2>Post a New Item 🛒</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Item Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={handleChange}
          required
        />
        <input
          name="category"
          placeholder="Category (e.g. Electronics, Books...)"
          value={form.category}
          onChange={handleChange}
          required
        />
        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={handleChange}
        />
        <button type="submit">Post Item</button>
      </form>
    </div>
  );
}

export default PostItem;
