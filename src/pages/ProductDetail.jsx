import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetailContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ProductTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #333;
`;

const ProductPrice = styled.p`
  font-size: 1.5rem;
  font-weight: bold;
  color: #007bff;
  margin-bottom: 1rem;
`;

const ProductDescription = styled.p`
  margin-bottom: 2rem;
  line-height: 1.6;
  color: #666;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;

  &.primary {
    background-color: #007bff;
    color: white;

    &:hover {
      background-color: #0056b3;
    }
  }

  &.secondary {
    background-color: #f8f9fa;
    color: #333;
    border: 1px solid #dee2e6;

    &:hover {
      background-color: #e9ecef;
    }
  }
`;

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    // Mock data for demonstration
    const mockProduct = {
      id: parseInt(id),
      name: `Product ${id}`,
      price: 29.99 + parseInt(id) * 10,
      description: `This is a detailed description of Product ${id}. It has many features and benefits that make it perfect for your needs.`,
      image: '/api/placeholder/400/400',
      category: 'electronics'
    };

    setProduct(mockProduct);
    setLoading(false);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleToggleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  if (loading) {
    return <ProductDetailContainer>Loading...</ProductDetailContainer>;
  }

  if (!product) {
    return <ProductDetailContainer>Product not found</ProductDetailContainer>;
  }

  return (
    <ProductDetailContainer>
      <ProductGrid>
        <ProductImage src={product.image} alt={product.name} />
        <ProductInfo>
          <ProductTitle>{product.name}</ProductTitle>
          <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
          <ProductDescription>{product.description}</ProductDescription>
          <ButtonGroup>
            <Button className="primary" onClick={handleAddToCart}>
              Add to Cart
            </Button>
            <Button className="secondary" onClick={handleToggleWishlist}>
              {isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </Button>
          </ButtonGroup>
        </ProductInfo>
      </ProductGrid>
    </ProductDetailContainer>
  );
};

export default ProductDetail;
