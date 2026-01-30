import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import StarRating from '../components/StarRating';
import '../styles/pages/index.css';

const Home = () => {
    const { addToCart } = useCart();
    const [searchParams] = useSearchParams();
    const [addedMessages, setAddedMessages] = useState({});

    const searchTerm = searchParams.get('search') || '';

    const filteredProducts = products.filter(product => {
        if (!searchTerm) return true;
        return product.name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    const handleAddToCart = (productId, quantity) => {
        addToCart(productId, quantity);

        // Show "Added" message
        setAddedMessages(prev => ({ ...prev, [productId]: true }));

        // Hide after 2 seconds
        setTimeout(() => {
            setAddedMessages(prev => ({ ...prev, [productId]: false }));
        }, 2000);
    };

    return (
        <div>
            <Header />
            <div className="home-page">
                <div className="products-grid">
                    {filteredProducts.length === 0 ? (
                        <div style={{ padding: '20px', fontSize: '1.2rem' }}>No products found matching "{searchTerm}".</div>
                    ) : filteredProducts.map(product => (
                        <ProductItem
                            key={product.id}
                            product={product}
                            onAddToCart={handleAddToCart}
                            showAddedMessage={!!addedMessages[product.id]}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

const ProductItem = ({ product, onAddToCart, showAddedMessage }) => {
    const [quantity, setQuantity] = useState(1);
    const [currentRating, setCurrentRating] = useState(0);
    const [ratingCount, setRatingCount] = useState(product.rating.count);

    useEffect(() => {
        if (product) {
            setRatingCount(product.rating.count);
            // Extract number from string
            const match = product.rating.stars.match(/rating-(\d+)/);
            if (match) {
                const rawValue = parseInt(match[1], 10);
                setCurrentRating(rawValue / 10);
            } else {
                setCurrentRating(0);
            }
        }
    }, [product]);

    const handleRatingChange = (newRating) => {
        setCurrentRating(newRating);
        setRatingCount(prev => prev + 1);
    };

    return (
        <div className="product-container">
            <div className="product-image-container">
                <Link to={`/product/${product.id}`}>
                    <img className="product-image" src={`/${product.image}`} alt={product.name} />
                </Link>
            </div>

            <div className="product-name limit-text-to-2-lines">
                <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    {product.name}
                </Link>
            </div>

            <div className="product-rating-container">
                <StarRating
                    initialRating={currentRating}
                    onRatingChange={handleRatingChange}
                />
                <div className="product-rating-count link-primary" style={{ marginLeft: '5px' }}>
                    {ratingCount}
                </div>
            </div>

            <div className="product-price">
                ${(product.priceCents / 100).toFixed(2)}
            </div>

            <div className="product-quantity-container">
                <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
                    {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                </select>
            </div>

            <div className="product-spacer"></div>

            <div className="added-to-cart" style={{ opacity: showAddedMessage ? 1 : 0 }}>
                <img src="/images/icons/checkmark.png" alt="checkmark" />
                Added
            </div>

            <button
                className="add-to-cart-button button-primary"
                onClick={() => onAddToCart(product.id, quantity)}
            >
                Add to Cart
            </button>
        </div>
    );
};

export default Home;
