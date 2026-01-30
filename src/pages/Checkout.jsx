import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProduct } from '../data/products';
import '../styles/pages/checkout/checkout-header.css';
import '../styles/pages/checkout/checkout.css';

const Checkout = () => {
    const {
        cart,
        removeFromCart,
        updateQuantity,
        updateDeliveryOption,
        getCartQuantity,
        getCartSummary,
        placeOrder
    } = useCart();

    const navigate = useNavigate();
    const summary = getCartSummary();

    const handlePlaceOrder = () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        placeOrder();
        navigate('/orders');
    };

    return (
        <>
            <div className="checkout-header">
                <div className="header-content">
                    <div className="checkout-header-left-section">
                        <Link to="/">
                            <img className="logo" src="/images/logo.png" alt="logo" />
                            <img className="mobile-logo" src="/images/mobile-logo.png" alt="mobile logo" />
                        </Link>
                    </div>

                    <div className="checkout-header-middle-section">
                        Checkout (<Link className="return-to-home-link" to="/">{getCartQuantity()} items</Link>)
                    </div>

                    <div className="checkout-header-right-section">
                        <img src="/images/icons/checkout-lock-icon.png" alt="lock" />
                    </div>
                </div>
            </div>

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <div className="order-summary">
                        {cart.length === 0 ? (
                            <div>Your cart is empty. <Link to="/">Shop now</Link></div>
                        ) : cart.map(cartItem => {
                            const product = getProduct(cartItem.productId);
                            if (!product) return null;

                            return (
                                <div className="cart-item-container" key={cartItem.productId}>
                                    <div className="delivery-date">
                                        Delivery date: Tuesday, June 21
                                    </div>

                                    <div className="cart-item-details-grid">
                                        <img className="product-image" src={`/${product.image}`} alt={product.name} />

                                        <div className="cart-item-details">
                                            <div className="product-name">
                                                {product.name}
                                            </div>
                                            <div className="product-price">
                                                ${(product.priceCents / 100).toFixed(2)}
                                            </div>
                                            <div className="product-quantity">
                                                <span>
                                                    Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                                                </span>
                                                <span
                                                    className="update-quantity-link link-primary"
                                                    onClick={() => {
                                                        const newQty = prompt("Enter new quantity:", cartItem.quantity);
                                                        if (newQty !== null) updateQuantity(cartItem.productId, parseInt(newQty));
                                                    }}
                                                >
                                                    Update
                                                </span>
                                                <span
                                                    className="delete-quantity-link link-primary"
                                                    onClick={() => removeFromCart(cartItem.productId)}
                                                >
                                                    Delete
                                                </span>
                                            </div>
                                        </div>

                                        <div className="delivery-options">
                                            <div className="delivery-options-title">
                                                Choose a delivery option:
                                            </div>
                                            <DeliveryOption
                                                id="1"
                                                priceCents={0}
                                                date="Tuesday, June 21"
                                                isChecked={cartItem.deliveryOptionId === '1'}
                                                onSelect={() => updateDeliveryOption(cartItem.productId, '1')}
                                                name={`delivery-option-${cartItem.productId}`}
                                            />
                                            <DeliveryOption
                                                id="2"
                                                priceCents={499}
                                                date="Wednesday, June 15"
                                                isChecked={cartItem.deliveryOptionId === '2'}
                                                onSelect={() => updateDeliveryOption(cartItem.productId, '2')}
                                                name={`delivery-option-${cartItem.productId}`}
                                            />
                                            <DeliveryOption
                                                id="3"
                                                priceCents={999}
                                                date="Monday, June 13"
                                                isChecked={cartItem.deliveryOptionId === '3'}
                                                onSelect={() => updateDeliveryOption(cartItem.productId, '3')}
                                                name={`delivery-option-${cartItem.productId}`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="payment-summary">
                        <div className="payment-summary-title">Payment Summary</div>

                        <div className="payment-summary-row">
                            <div>Items ({getCartQuantity()}):</div>
                            <div className="payment-summary-money">${(summary.itemsPriceCents / 100).toFixed(2)}</div>
                        </div>

                        <div className="payment-summary-row">
                            <div>Shipping &amp; handling:</div>
                            <div className="payment-summary-money">${(summary.shippingPriceCents / 100).toFixed(2)}</div>
                        </div>

                        <div className="payment-summary-row subtotal-row">
                            <div>Total before tax:</div>
                            <div className="payment-summary-money">${(summary.totalBeforeTaxCents / 100).toFixed(2)}</div>
                        </div>

                        <div className="payment-summary-row">
                            <div>Estimated tax (10%):</div>
                            <div className="payment-summary-money">${(summary.taxCents / 100).toFixed(2)}</div>
                        </div>

                        <div className="payment-summary-row total-row">
                            <div>Order total:</div>
                            <div className="payment-summary-money">${(summary.totalCents / 100).toFixed(2)}</div>
                        </div>

                        <button className="place-order-button button-primary" onClick={handlePlaceOrder}>
                            Place your order
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

const DeliveryOption = ({ id, priceCents, date, isChecked, onSelect, name }) => {
    return (
        <div className="delivery-option" onClick={onSelect}>
            <input type="radio" checked={isChecked} readOnly className="delivery-option-input" name={name} />
            <div>
                <div className="delivery-option-date">{date}</div>
                <div className="delivery-option-price">
                    {priceCents === 0 ? 'FREE Shipping' : `$${(priceCents / 100).toFixed(2)} - Shipping`}
                </div>
            </div>
        </div>
    );
}

export default Checkout;
