import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const OrdersContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const OrdersTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
`;

const OrderCard = styled.div`
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border: 1px solid #dee2e6;
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const OrderId = styled.h3`
  font-size: 1.2rem;
  color: #333;
  margin: 0;
`;

const OrderDate = styled.span`
  color: #666;
  font-size: 0.9rem;
`;

const OrderStatus = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: bold;
  text-transform: uppercase;

  &.pending {
    background-color: #fff3cd;
    color: #856404;
  }

  &.processing {
    background-color: #cce5ff;
    color: #004085;
  }

  &.shipped {
    background-color: #d1ecf1;
    color: #0c5460;
  }

  &.delivered {
    background-color: #d4edda;
    color: #155724;
  }
`;

const OrderItems = styled.div`
  margin-bottom: 1rem;
`;

const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e9ecef;

  &:last-child {
    border-bottom: none;
  }
`;

const ItemDetails = styled.div`
  flex: 1;
`;

const ItemName = styled.span`
  font-weight: 500;
  color: #333;
`;

const ItemQuantity = styled.span`
  color: #666;
  margin-left: 0.5rem;
`;

const ItemPrice = styled.span`
  font-weight: 500;
  color: #007bff;
`;

const OrderTotal = styled.div`
  text-align: right;
  font-weight: bold;
  font-size: 1.1rem;
  color: #333;
`;

const EmptyOrders = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: #666;
  margin: 2rem 0;
`;

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for demonstration
    const mockOrders = [
      {
        id: 'ORD-001',
        date: '2023-12-01',
        status: 'delivered',
        items: [
          { name: 'Product 1', quantity: 2, price: 29.99 },
          { name: 'Product 2', quantity: 1, price: 39.99 }
        ],
        total: 99.97
      },
      {
        id: 'ORD-002',
        date: '2023-11-28',
        status: 'shipped',
        items: [
          { name: 'Product 3', quantity: 1, price: 19.99 }
        ],
        total: 19.99
      }
    ];

    setOrders(mockOrders);
    setLoading(false);
  }, []);

  if (loading) {
    return <OrdersContainer>Loading...</OrdersContainer>;
  }

  if (orders.length === 0) {
    return (
      <OrdersContainer>
        <OrdersTitle>Your Orders</OrdersTitle>
        <EmptyOrders>You haven't placed any orders yet.</EmptyOrders>
      </OrdersContainer>
    );
  }

  return (
    <OrdersContainer>
      <OrdersTitle>Your Orders</OrdersTitle>
      {orders.map(order => (
        <OrderCard key={order.id}>
          <OrderHeader>
            <div>
              <OrderId>{order.id}</OrderId>
              <OrderDate>{new Date(order.date).toLocaleDateString()}</OrderDate>
            </div>
            <OrderStatus className={order.status}>{order.status}</OrderStatus>
          </OrderHeader>
          <OrderItems>
            {order.items.map((item, index) => (
              <OrderItem key={index}>
                <ItemDetails>
                  <ItemName>{item.name}</ItemName>
                  <ItemQuantity>Qty: {item.quantity}</ItemQuantity>
                </ItemDetails>
                <ItemPrice>${(item.price * item.quantity).toFixed(2)}</ItemPrice>
              </OrderItem>
            ))}
          </OrderItems>
          <OrderTotal>Total: ${order.total.toFixed(2)}</OrderTotal>
        </OrderCard>
      ))}
    </OrdersContainer>
  );
};

export default Orders;
