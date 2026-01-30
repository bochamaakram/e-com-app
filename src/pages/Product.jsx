
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { getProduct } from '../data/products';
import { useCart } from '../context/CartContext';
import StarRating from '../components/StarRating';
import '../styles/pages/product.css';

const Product = () => {
    const { id } = useParams();
    const product = getProduct(id);
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [addedMessage, setAddedMessage] = useState(false);
    const [currentRating, setCurrentRating] = useState(0);
    const [ratingCount, setRatingCount] = useState(0);

    // Parse initial rating from image path string (e.g., "images/ratings/rating-45.png" -> 4.5)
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

    if (!product) {
        return (
            <div>
                <Header />
                <div className="product-page">
                    <div className="product-not-found">
                        <h2>Product not found</h2>
                        <Link to="/" className="button-primary">Back to Home</Link>
                    </div>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product.id, quantity);
        setAddedMessage(true);
        setTimeout(() => setAddedMessage(false), 2000);
    };

    const handleRatingChange = (newRating) => {
        setCurrentRating(newRating);
        // In a real app, we would send this to the backend
        // For now, let's just increment the count locally to show feedback
        setRatingCount(prev => prev + 1);
    };

    return (
        <div>
            <Header />
            <div className="product-page">
                <Link to="/" className="back-link">Back to results</Link>

                <div className="product-details-grid">
                    <div className="product-image-section">
                        <img
                            src={`/${product.image}`}
                            alt={product.name}
                            className="product-main-image"
                        />
                    </div>

                    <div className="product-info-section">
                        <h1 className="product-title">{product.name}</h1>

                        <div className="product-rating-row">
                            <StarRating
                                initialRating={currentRating}
                                onRatingChange={handleRatingChange}
                            />
                            <span className="product-rating-count">
                                {ratingCount} ratings
                            </span>
                        </div>

                        <div className="product-price-row">
                            <span className="product-price">
                                ${(product.priceCents / 100).toFixed(2)}
                            </span>
                        </div>

                        <div className="product-description">
                            <p>
                                NOTE: This is a sample description for {product.name}.
                                In a real application, this would come from the product data.
                            </p>
                        </div>
                    </div>

                    <div className="product-action-section">
                        <div className="action-box">
                            <div className="action-price-row">
                                <span className="action-price">
                                    ${(product.priceCents / 100).toFixed(2)}
                                </span>
                            </div>

                            <div className="action-stock-row">
                                <span className="in-stock">In Stock</span>
                            </div>

                            <div className="action-quantity-row">
                                <label htmlFor="quantity">Qty:</label>
                                <select
                                    id="quantity"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                >
                                    {[...Array(10)].map((_, i) => (
                                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                                    ))}
                                </select>
                            </div>

                            <button
                                className="add-to-cart-button button-primary"
                                onClick={handleAddToCart}
                            >
                                Add to Cart
                            </button>

                            {addedMessage && (
                                <div className="added-to-cart-message">
                                    <img src="/images/icons/checkmark.png" alt="checkmark" width="15" />
                                    Added to cart
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;
