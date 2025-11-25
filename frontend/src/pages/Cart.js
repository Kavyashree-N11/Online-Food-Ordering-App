import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cart, total, clearCart } = useContext(CartContext);
    // Get logout function from AuthContext to handle expired sessions
    const { token, logout } = useContext(AuthContext); 
    const navigate = useNavigate();

    const placeOrder = async () => {
        if (!token) {
            alert("You must be logged in to place an order!");
            navigate('/login');
            return;
        }
        
        const orderItems = cart.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity || 1
        }));

        try {
            await axios.post('http://localhost:5000/api/orders', 
                { 
                    items: orderItems, 
                    totalAmount: total 
                },
                { headers: { 'x-auth-token': token } }
            );
            
            alert('Order Placed Successfully!');
            clearCart();
            navigate('/orders');
        } catch (err) {
            console.error("Order Error:", err);
            
            // --- NEW: Handle Invalid Token (401 Error) ---
            if (err.response && err.response.status === 401) {
                alert("Session expired. Please login again.");
                logout(); // Clear the invalid token
                navigate('/login'); // Send user to login page
                return;
            }

            const errorMessage = err.response?.data?.msg || err.message || "Failed to place order";
            alert(`Error: ${errorMessage}`);
        }
    };

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>
            {cart.length === 0 ? (
                <p style={{ textAlign: 'center', marginTop: '20px' }}>Your cart is empty.</p>
            ) : (
                <>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {cart.map((item, index) => (
                            <li key={index} style={{ 
                                borderBottom: '1px solid #eee', 
                                padding: '10px 0', 
                                display: 'flex', 
                                justifyContent: 'space-between' 
                            }}>
                                <span>{item.name}</span>
                                <span>${item.price}</span>
                            </li>
                        ))}
                    </ul>
                    <div style={{ marginTop: '20px', textAlign: 'right' }}>
                        <h3>Total: ${total.toFixed(2)}</h3>
                        <button 
                            onClick={placeOrder} 
                            style={{ 
                                backgroundColor: '#28a745', 
                                color: 'white', 
                                padding: '10px 20px', 
                                border: 'none', 
                                borderRadius: '5px', 
                                cursor: 'pointer',
                                fontSize: '16px',
                                marginTop: '10px'
                            }}
                        >
                            Place Order
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;