
import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { getProduct } from '../data/products';
import '../styles/pages/tracking.css';

const Tracking = () => {
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get('orderId');
    const productId = searchParams.get('productId');
    const quantity = searchParams.get('quantity') || 1;

    const product = getProduct(productId);

    if (!product) {
        return (
            <div>
                <Header />
                <div className="tracking-page">
                    <div>Product not found</div>
                    <Link to="/orders">Back to Orders</Link>
                </div>
            </div>
        );
    }

    // Mock tracking status
    const deliveryDate = "Monday, June 13";
    const status = "Shipped"; // Preparing, Shipped, Delivered
    const progress = 50; // Percentage

    return (
        <div>
            <Header />
            <div className="tracking-page">
                <Link to="/orders" className="back-to-orders-link">View all orders</Link>

                <div className="delivery-date">
                    Arriving on {deliveryDate}
                </div>

                <div className="product-info">
                    {product.name}
                </div>

                <div className="product-info">
                    Quantity: {quantity}
                </div>

                <img className="product-image" src={`/${product.image}`} alt={product.name} />

                <div className="progress-labels-container">
                    <div className="progress-label">
                        Preparing
                    </div>
                    <div className={`progress-label ${status === 'Shipped' ? 'current-status' : ''}`}>
                        Shipped
                    </div>
                    <div className="progress-label">
                        Delivered
                    </div>
                </div>

                <div className="progress-bar-container">
                    <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                </div>
            </div>
        </div>
    );
};

export default Tracking;
