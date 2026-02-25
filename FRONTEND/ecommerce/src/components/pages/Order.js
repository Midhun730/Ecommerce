import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../AuthContext';

const Order = () => {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const { currentUser } = useAuth();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const ordersResponse = await axios.get('http://127.0.0.1:8000/api/order/');
                const productsResponse = await axios.get('http://127.0.0.1:8000/api/product/');

                console.log('Orders:', ordersResponse.data);
                console.log('Products:', productsResponse.data);

                setOrders(ordersResponse.data.filter(order => order.user === currentUser.id));
                setProducts(productsResponse.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        if (currentUser.id) {
            fetchOrders();
        }
    }, [currentUser.id]);

    const getProductNames = (productIds) => {
        return productIds.map(productId => {
            const product = products.find(product => product.id === productId);
            return product ? product.name : 'Product not found';
        });
    };

    return (
        <div>
            
            <h1>Order Details</h1>
            <div className='order-container'>
                {orders.map(order => (
                    <div key={order.id} className='order-item'>
                        <strong>Order ID:</strong> {order.id}<br />
                        <strong>Total Price:</strong> ${order.total_price}<br />
                        <strong>Product Names:</strong> {getProductNames(order.product).join(', ')}<br />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Order;