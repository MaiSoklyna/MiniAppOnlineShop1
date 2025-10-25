import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { HiMenu, HiSearch, HiShoppingCart } from 'react-icons/hi';
import { useCart } from '../context/CartContext';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #FFFFFF;
  border-bottom: 1px solid #E8DDD3;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #2C2C2C;
  cursor: pointer;
`;

const Logo = styled(Link)`
  font-size: 24px;
  font-weight: bold;
  color: #4A5D4F;
  text-decoration: none;
`;

const SearchButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #2C2C2C;
  cursor: pointer;
`;

const CartButton = styled(Link)`
  position: relative;
  font-size: 24px;
  color: #2C2C2C;
  text-decoration: none;
`;

const CartBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: #FF9F43;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
`;

const Header = () => {
  const { cart } = useCart();
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <HeaderContainer>
      <MenuButton>
        <HiMenu />
      </MenuButton>
      <Logo to="/">BeautyShop</Logo>
      <div style={{ display: 'flex', gap: '16px' }}>
        <SearchButton>
          <HiSearch />
        </SearchButton>
        <CartButton to="/cart">
          <HiShoppingCart />
          {cartItemCount > 0 && <CartBadge>{cartItemCount}</CartBadge>}
        </CartButton>
      </div>
    </HeaderContainer>
  );
};

export default Header;
