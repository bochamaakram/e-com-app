import React from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();

    // Mock Data (In a real app, you'd fetch this by ID)
    const product = {
        id: parseInt(id) || 1,
        name: "Premium Leather Backpack",
        price: 249,
        description: "Crafted from full-grain leather, this backpack is designed for durability and style. Features a dedicated laptop compartment and multiple organizer pockets.",
        features: [
            "100% Full-grain leather",
            "Water-resistant lining",
            "Fits 15-inch laptop",
            "Ergonomic straps"
        ]
    };

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                {/* Product Image */}
                <div style={{
                    backgroundColor: '#f1f5f9',
                    borderRadius: 'var(--radius-lg)',
                    aspectRatio: '1/1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    color: '#cbd5e1'
                }}>
                    [Product Image Larger View]
                </div>

                {/* Product Info */}
                <div>
                    <span style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.875rem' }}>NEW ARRIVAL</span>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0.5rem 0' }}>{product.name}</h1>
                    <p style={{ fontSize: '1.5rem', fontWeight: '500', color: 'var(--text-main)', marginBottom: '2rem' }}>${product.price}</p>

                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '2rem' }}>
                        {product.description}
                    </p>

                    <ul style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {product.features.map((feature, idx) => (
                            <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ color: 'var(--success)' }}>✓</span> {feature}
                            </li>
                        ))}
                    </ul>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                        <button
                            className="btn btn-primary"
                            style={{ flex: 1, padding: '1rem' }}
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
                        </button>
                        <button className="btn btn-secondary" style={{ padding: '1rem' }}>❤️</button>
                    </div>

                    <div style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                        <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Free Delivery</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Enter your postal code for Delivery Availability</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProductDetail;
