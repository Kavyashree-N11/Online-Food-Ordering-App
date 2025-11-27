import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const { token } = useContext(AuthContext);

    // Fetch Orders on Load
    useEffect(() => {
        if (token) {
            fetchOrders();
        }
        // eslint-disable-next-line
    }, [token]);

    const fetchOrders = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/orders', {
                headers: { 'x-auth-token': token }
            });
            setOrders(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    // --- NEW: Delete Function ---
    const handleDelete = async (orderId) => {
        if(!window.confirm("Are you sure you want to delete this order history?")) return;

        try {
            await axios.delete(`http://localhost:5000/api/orders/${orderId}`, {
                headers: { 'x-auth-token': token }
            });
            // Remove the deleted order from the screen immediately
            setOrders(orders.filter(order => order._id !== orderId));
        } catch (err) {
            alert('Failed to delete order');
            console.error(err);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2>Order History</h2>
            
            {orders.length === 0 ? (
                <p>No past orders found.</p>
            ) : (
                orders.map(order => (
                    <div key={order._id} className="order-card" style={{
                        border: '1px solid #ddd', 
                        borderRadius: '8px',
                        margin: '15px 0', 
                        padding: '15px',
                        backgroundColor: '#f9f9f9'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h4>Order ID: <span style={{fontSize: '0.8em', color: '#666'}}>{order._id}</span></h4>
                                <p><strong>Date:</strong> {new Date(order.date).toLocaleDateString()}</p>
                                <p><strong>Status:</strong> <span style={{ color: order.status === 'Completed' ? 'green' : 'orange' }}>{order.status}</span></p>
                            </div>
                            
                            {/* NEW: Delete Button */}
                            <button 
                                onClick={() => handleDelete(order._id)}
                                style={{
                                    backgroundColor: '#dc3545',
                                    color: 'white',
                                    border: 'none',
                                    padding: '8px 12px',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                Delete
                            </button>
                        </div>

                        <hr style={{ margin: '10px 0', border: '0', borderTop: '1px solid #eee' }} />
                        
                        <p><strong>Total Amount:</strong> ${order.totalAmount}</p>
                        
                        <ul style={{ marginTop: '10px' }}>
                            {order.items.map((item, idx) => (
                                <li key={idx}>
                                    {item.quantity} x {item.name} (${item.price})
                                </li>
                            ))}
                        </ul>
                    </div>
                ))
            )}
        </div>
    );
};

export default Orders;