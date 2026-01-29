import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { getCartCount } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header style={{
            backgroundColor: 'var(--surface)',
            boxShadow: 'var(--shadow-sm)',
            position: 'sticky',
            top: 0,
            zIndex: 50
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '80px'
            }}>
                {/* Logo */}
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>
                    LUXE.
                </Link>

                {/* Navigation */}
                <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/" style={{ fontWeight: '500', color: 'var(--text-main)' }}>Home</Link>
                    <Link to="/products" style={{ fontWeight: '500', color: 'var(--text-main)' }}>Shop</Link>
                    <Link to="/about" style={{ fontWeight: '500', color: 'var(--text-main)' }}>About</Link>
                </nav>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>Hi, {user.name}</span>
                            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                            Login
                        </Link>
                    )}

                    <Link to="/cart" className="btn btn-primary" style={{ position: 'relative', padding: '0.5rem 1rem' }}>
                        Cart
                        {getCartCount() > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                backgroundColor: 'var(--error)',
                                color: 'white',
                                fontSize: '0.75rem',
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {getCartCount()}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
