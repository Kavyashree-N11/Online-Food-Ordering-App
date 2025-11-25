import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const { token } = useContext(AuthContext);

    useEffect(() => {
        if (token) {
            axios.get('http://localhost:5000/api/orders', {
                headers: { 'x-auth-token': token }
            })
            .then(res => setOrders(res.data))
            .catch(err => console.error(err));
        }
    }, [token]);

    return (
        <div>
            <h2>Order History</h2>
            {orders.map(order => (
                <div key={order._id} className="order-card" style={{border: '1px solid #ccc', margin: '10px', padding: '10px'}}>
                    <h4>Order ID: {order._id}</h4>
                    <p>Status: {order.status}</p>
                    <p>Total: ${order.totalAmount}</p>
                    <ul>
                        {order.items.map((item, idx) => (
                            <li key={idx}>{item.name} (${item.price})</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default Orders;