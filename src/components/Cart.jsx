import React from 'react';
import styled from 'styled-components';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';

const CartContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const CartTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
`;

const CartItems = styled.div`
  margin-bottom: 2rem;
`;

const EmptyCart = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: #666;
  margin: 2rem 0;
`;

const CartSummary = styled.div`
  background-color: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 2rem;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;

  &.total {
    font-weight: bold;
    font-size: 1.2rem;
    border-top: 1px solid #dee2e6;
    padding-top: 1rem;
    margin-top: 1rem;
  }
`;

const CheckoutButton = styled.button`
  width: 100%;
  padding: 1rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  margin-top: 1rem;
  transition: background-color 0.2s;

  &:hover {
    background-color: #0056b3;
  }

  &:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
  }
`;

const Cart = () => {
  const { cart, getTotalPrice, getTotalItems, clearCart } = useCart();

  const handleCheckout = () => {
    // Navigate to checkout page
    console.log('Proceeding to checkout...');
  };

  if (cart.length === 0) {
    return (
      <CartContainer>
        <CartTitle>Your Cart</CartTitle>
        <EmptyCart>Your cart is empty</EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <CartTitle>Your Cart ({getTotalItems()} items)</CartTitle>
      <CartItems>
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </CartItems>
      <CartSummary>
        <SummaryRow>
          <span>Subtotal:</span>
          <span>${getTotalPrice().toFixed(2)}</span>
        </SummaryRow>
        <SummaryRow>
          <span>Shipping:</span>
          <span>Free</span>
        </SummaryRow>
        <SummaryRow className="total">
          <span>Total:</span>
          <span>${getTotalPrice().toFixed(2)}</span>
        </SummaryRow>
        <CheckoutButton onClick={handleCheckout}>
          Proceed to Checkout
        </CheckoutButton>
      </CartSummary>
    </CartContainer>
  );
};

export default Cart;
