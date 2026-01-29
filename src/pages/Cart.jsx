import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();
    const shipping = 10;
    const subtotal = getCartTotal();
    const total = subtotal + shipping;

    if (cart.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center', minHeight: '60vh' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>Your Cart is Empty</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
                <Link to="/products" className="btn btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '3rem' }}>Your Cart</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem' }}>

                {/* Cart Items List */}
                <div>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                            <tr>
                                <th style={{ paddingBottom: '1rem' }}>Product</th>
                                <th style={{ paddingBottom: '1rem' }}>Quantity</th>
                                <th style={{ paddingBottom: '1rem' }}>Price</th>
                                <th style={{ paddingBottom: '1rem' }}>Total</th>
                                <th style={{ paddingBottom: '1rem' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.map(item => (
                                <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1.5rem 0' }}>
                                        <div style={{ fontWeight: '600' }}>{item.name}</div>
                                    </td>
                                    <td style={{ padding: '1.5rem 0' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                style={{ width: '24px', height: '24px', border: '1px solid var(--border)', borderRadius: '4px' }}
                                            >-</button>
                                            <span>{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                style={{ width: '24px', height: '24px', border: '1px solid var(--border)', borderRadius: '4px' }}
                                            >+</button>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.5rem 0' }}>${item.price}</td>
                                    <td style={{ padding: '1.5rem 0' }}>${item.price * item.quantity}</td>
                                    <td style={{ padding: '1.5rem 0' }}>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            style={{ color: 'var(--error)', fontWeight: '500' }}
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Order Summary */}
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>Order Summary</h3>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                        <span style={{ fontWeight: '500' }}>${subtotal}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                        <span style={{ fontWeight: '500' }}>${shipping}</span>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border)', margin: '1rem 0' }}></div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.25rem', fontWeight: '700' }}>
                        <span>Total</span>
                        <span>${total}</span>
                    </div>

                    <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                        Proceed to Checkout
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default Cart;
