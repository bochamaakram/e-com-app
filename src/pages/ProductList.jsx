import React from 'react';
import ProductCard from '../components/ProductCard';

const ProductList = () => {
    // Mock Data
    const products = Array.from({ length: 8 }, (_, i) => ({
        id: i + 1,
        name: `Product Item ${i + 1}`,
        price: 99 + (i * 10),
        description: "High quality item with premium finish."
    }));

    return (
        <div className="container" style={{ padding: '3rem 1rem', display: 'flex', gap: '3rem' }}>

            {/* Sidebar Filter */}
            <aside style={{ width: '250px', flexShrink: 0 }}>
                <h3 style={{ marginBottom: '1.5rem', fontWeight: '700' }}>Filters</h3>

                <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ fontWeight: '600', marginBottom: '1rem' }}>Categories</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <li><label><input type="checkbox" /> Clothing</label></li>
                        <li><label><input type="checkbox" /> Accessories</label></li>
                        <li><label><input type="checkbox" /> Electronics</label></li>
                        <li><label><input type="checkbox" /> Home</label></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontWeight: '600', marginBottom: '1rem' }}>Price Range</h4>
                    <input type="range" style={{ width: '100%' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                        <span>$0</span>
                        <span>$1000</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>All Products</h2>
                    <select style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                        <option>Sort by: Featured</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                    </select>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                    gap: '2rem'
                }}>
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductList;
