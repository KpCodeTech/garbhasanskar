import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileNav from "./components/MobileNav";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Journey from "./pages/Journey";
import Library from "./pages/Library";
import Experts from "./pages/Experts";
import Pricing from "./pages/Pricing";
import Join from "./pages/Join";

function App() {
  // Shared user authentication state (persisted in localStorage)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("garbh_user");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("garbh_user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("garbh_user");
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        {/* Top Navbar */}
        <Header user={user} onLogout={handleLogout} />
        
        {/* Page Routing Outlet */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/join" replace />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/library" element={<Library />} />
            <Route path="/experts" element={<Experts />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/join" element={<Join onLogin={handleLogin} />} />
          </Routes>
        </div>
        
        {/* Shared Bottom Footer */}
        <Footer />
        
        {/* Mobile Navigation Dock */}
        <MobileNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
