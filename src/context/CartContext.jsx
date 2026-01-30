import React, { createContext, useContext, useState, useEffect } from 'react';
import { products } from '../data/products';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [orders, setOrders] = useState(() => {
        const savedOrders = localStorage.getItem('orders');
        return savedOrders ? JSON.parse(savedOrders) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders]);

    const addToCart = (productId, quantity = 1) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.productId === productId);
            if (existingItem) {
                return prevCart.map(item =>
                    item.productId === productId
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prevCart, { productId, quantity, deliveryOptionId: '1' }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.productId !== productId));
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 0) return;
        if (newQuantity === 0) {
            removeFromCart(productId);
            return;
        }
        setCart(prevCart =>
            prevCart.map(item =>
                item.productId === productId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const updateDeliveryOption = (productId, deliveryOptionId) => {
        setCart(prevCart =>
            prevCart.map(item =>
                item.productId === productId ? { ...item, deliveryOptionId } : item
            )
        );
    };

    const getCartQuantity = () => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    };

    const getCartSummary = () => {
        let itemsPriceCents = 0;
        let shippingPriceCents = 0;

        cart.forEach(cartItem => {
            const product = products.find(p => p.id === cartItem.productId);
            if (product) {
                itemsPriceCents += product.priceCents * cartItem.quantity;
            }

            // Basic shipping logic based on deliveryOptionId (mocked)
            if (cartItem.deliveryOptionId === '2') shippingPriceCents += 499;
            if (cartItem.deliveryOptionId === '3') shippingPriceCents += 999;
        });

        const totalBeforeTaxCents = itemsPriceCents + shippingPriceCents;
        const taxCents = totalBeforeTaxCents * 0.1;
        const totalCents = totalBeforeTaxCents + taxCents;

        return {
            itemsPriceCents,
            shippingPriceCents,
            totalBeforeTaxCents,
            taxCents,
            totalCents
        };
    };

    const placeOrder = () => {
        const summary = getCartSummary();
        const newOrder = {
            id: crypto.randomUUID(),
            date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
            totalCents: summary.totalCents,
            items: [...cart]
        };

        setOrders(prev => [newOrder, ...prev]);
        setCart([]); // Clear cart
        return newOrder.id;
    };

    return (
        <CartContext.Provider value={{
            cart,
            orders,
            addToCart,
            removeFromCart,
            updateQuantity,
            updateDeliveryOption,
            getCartQuantity,
            getCartSummary,
            placeOrder
        }}>
            {children}
        </CartContext.Provider>
    );
};
