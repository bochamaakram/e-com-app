import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/shared/header.css';

const Header = () => {
    const { getCartQuantity } = useCart();
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSearch = () => {
        if (searchTerm.trim()) {
            navigate(`/?search=${encodeURIComponent(searchTerm)}`);
        } else {
            navigate('/');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="header">
            <div className="left-section">
                <Link to="/" className="header-link">
                    <img className="logo" src="/images/logo-white.png" alt="logo" />
                    <img className="mobile-logo" src="/images/mobile-logo-white.png" alt="mobile logo" />
                </Link>
            </div>

            <div className="middle-section">
                <input
                    className="search-bar"
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                <button className="search-button" onClick={handleSearch}>
                    <img className="search-icon" src="/images/icons/search-icon.png" alt="search" />
                </button>
            </div>

            <div className="right-section">
                <Link className="orders-link header-link" to="/orders">
                    <span className="orders-text">Orders</span>
                </Link>

                <Link className="cart-link header-link" to="/checkout">
                    <img className="cart-icon" src="/images/icons/cart-icon.png" alt="cart" />
                    <div className="cart-quantity">{getCartQuantity()}</div>
                    <div className="cart-text">Cart</div>
                </Link>
            </div>
        </div>
    );
};

export default Header;
