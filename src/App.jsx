import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import Navbar from './Navbar';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<>
            <Navbar />
            <ProductList />
        </>} />
        <Route path="/cart" element={<>
            <Navbar />
            <CartItem />
        </>} />
        {/* Adding AboutUs for completeness, accessible via URL if not link */}
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </Router>
  );
}

const LandingPage = () => {
    return (
        <div className="landing-page">
            <div className="landing-content">
                <h1 className="landing-title">Paradise Nursery</h1>
                <p className="landing-subtitle">Where Green Meets Serenity</p>
                <Link to="/products">
                    <button className="get-started-button">Get Started</button>
                </Link>
            </div>
            <div style={{marginTop: '20px'}}>
              <AboutUs /> {/* Optional to include AboutUs on landing or separate */}
            </div>
        </div>
    );
};

export default App;
