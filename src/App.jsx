import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostItem from "./pages/PostItem";
import Search from "./pages/Search";
import LoginSignup from "./pages/LoginSignup"; // ✅ import confirmed
import Dashboard from "./pages/Dashboard"; // ✅ dashboard route
import "./styles/main.css";

function App() {
  return (
    <Router>
      <div className="app-container min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        {/* ✅ Navbar visible on all pages except /auth */}
        {window.location.pathname !== "/auth" && <Navbar />}

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post" element={<PostItem />} />
            <Route path="/search" element={<Search />} />
            <Route path="/auth" element={<LoginSignup />} /> {/* ✅ Login page */}
            <Route path="/dashboard" element={<Dashboard />} /> {/* ✅ Protected route */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
