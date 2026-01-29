import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

const Home = () => {
    // Mock Data
    const featuredProducts = [
        { id: 1, name: "Premium Leather Bag", price: 129, description: "Handcrafted Italian leather." },
        { id: 2, name: "Minimalist Watch", price: 199, description: "Timeless design for every occasion." },
        { id: 3, name: "Wool Blend Coat", price: 299, description: "Warm, stylish, and durable." },
        { id: 4, name: "Suede Loafers", price: 149, description: "Comfort meets sophistication." },
    ];

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <Hero />

            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>Featured Collection</h2>
                    <a href="/products" style={{ color: 'var(--primary)', fontWeight: '600' }}>View All &rarr;</a>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '2rem'
                }}>
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            <section style={{ marginTop: '6rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>Why Shop With Us?</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                    <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🚚</div>
                        <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Free Shipping</h3>
                        <p style={{ color: 'var(--text-muted)' }}>On all orders over $100</p>
                    </div>
                    <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
                        <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Secure Payment</h3>
                        <p style={{ color: 'var(--text-muted)' }}>100% secure payment</p>
                    </div>
                    <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>↩️</div>
                        <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Easy Returns</h3>
                        <p style={{ color: 'var(--text-muted)' }}>30 day return policy</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
