import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';
import { getProduct } from '../data/products';
import '../styles/pages/orders.css';

const Orders = () => {
    const { orders, addToCart } = useCart();

    return (
        <div>
            <Header />
            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <div className="orders-grid">
                    {orders.length === 0 ? (
                        <div>You have placed no orders yet.</div>
                    ) : orders.map(order => (
                        <div className="order-container" key={order.id}>
                            <div className="order-header">
                                <div className="order-header-left-section">
                                    <div className="order-date">
                                        <div className="order-header-label">Order Placed:</div>
                                        <div>{order.date}</div>
                                    </div>
                                    <div className="order-total">
                                        <div className="order-header-label">Total:</div>
                                        <div>${(order.totalCents / 100).toFixed(2)}</div>
                                    </div>
                                </div>

                                <div className="order-header-right-section">
                                    <div className="order-header-label">Order ID:</div>
                                    <div>{order.id}</div>
                                </div>
                            </div>

                            <div className="order-details-grid">
                                {order.items.map(item => {
                                    const product = getProduct(item.productId);
                                    if (!product) return null;

                                    return (
                                        <div key={item.productId} style={{ display: 'contents' }}>
                                            <div className="product-image-container">
                                                <img src={`/${product.image}`} alt={product.name} />
                                            </div>

                                            <div className="product-details">
                                                <div className="product-name">
                                                    {product.name}
                                                </div>
                                                <div className="product-delivery-date">
                                                    Arriving on: August 15
                                                </div>
                                                <div className="product-quantity">
                                                    Quantity: {item.quantity}
                                                </div>
                                                <button
                                                    className="buy-again-button button-primary"
                                                    onClick={() => {
                                                        addToCart(product.id, 1);
                                                        alert('Added to cart!');
                                                    }}
                                                >
                                                    <img className="buy-again-icon" src="/images/icons/buy-again.png" alt="buy again" />
                                                    <span className="buy-again-message">Add to Cart</span>
                                                </button>
                                            </div>

                                            <div className="product-actions">
                                                <Link to={`/tracking?orderId=${order.id}&productId=${product.id}&quantity=${item.quantity}`}>
                                                    <button className="track-package-button button-secondary">
                                                        Track package
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Orders;
