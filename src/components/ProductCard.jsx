import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { HiHeart, HiStar } from 'react-icons/hi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Card = styled.div`
  background: #FFFFFF;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const DiscountBadge = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;
  background: #FF9F43;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
`;

const WishlistButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${props => props.isInWishlist ? '#FF6B6B' : '#2C2C2C'};
`;

const ProductInfo = styled.div`
  padding: 16px;
`;

const ProductName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #2C2C2C;
  margin: 0 0 8px 0;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
`;

const Stars = styled.div`
  display: flex;
  gap: 2px;
`;

const Star = styled(HiStar)`
  color: #FFD700;
  font-size: 14px;
`;

const RatingText = styled.span`
  font-size: 12px;
  color: #666;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
`;

const CurrentPrice = styled.span`
  font-size: 18px;
  font-weight: bold;
  color: #4A5D4F;
`;

const OriginalPrice = styled.span`
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
`;

const AddToCartButton = styled.button`
  width: 100%;
  padding: 12px;
  background: #4A5D4F;
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #3d4a42;
  }
`;

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleWishlistToggle = () => {
    addToWishlist(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star key={i} style={{ color: i <= rating ? '#FFD700' : '#E0E0E0' }} />
      );
    }
    return stars;
  };

  return (
    <Card>
      <ImageContainer>
        <Link to={`/product/${product.id}`}>
          <ProductImage src={product.image} alt={product.name} />
        </Link>
        {product.discount && (
          <DiscountBadge>{product.discount}% off</DiscountBadge>
        )}
        <WishlistButton
          isInWishlist={isInWishlist(product.id)}
          onClick={handleWishlistToggle}
        >
          <HiHeart />
        </WishlistButton>
      </ImageContainer>

      <ProductInfo>
        <ProductName>{product.name}</ProductName>

        {product.rating && (
          <RatingContainer>
            <Stars>{renderStars(Math.floor(product.rating))}</Stars>
            <RatingText>{product.rating} ({product.reviews})</RatingText>
          </RatingContainer>
        )}

        <PriceContainer>
          <CurrentPrice>€{product.price.toFixed(2)}</CurrentPrice>
          {product.originalPrice && (
            <OriginalPrice>€{product.originalPrice.toFixed(2)}</OriginalPrice>
          )}
        </PriceContainer>

        <AddToCartButton onClick={handleAddToCart}>
          Add to Cart
        </AddToCartButton>
      </ProductInfo>
    </Card>
  );
};

export default ProductCard;
