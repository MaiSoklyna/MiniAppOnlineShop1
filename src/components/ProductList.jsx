import React from 'react';
import styled from 'styled-components';
import ProductCard from './ProductCard';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  padding: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 16px;
    padding: 16px;
  }
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: #2C2C2C;
  margin: 20px 20px 0 20px;

  @media (max-width: 768px) {
    font-size: 20px;
    margin: 16px 16px 0 16px;
  }
`;

const SeeAllLink = styled.button`
  background: none;
  border: none;
  color: #4A5D4F;
  font-weight: 600;
  cursor: pointer;
  margin: 20px 20px 0 20px;
  align-self: flex-end;

  @media (max-width: 768px) {
    margin: 16px 16px 0 16px;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const ProductList = ({ products, title, showSeeAll = false }) => {
  return (
    <div>
      {(title || showSeeAll) && (
        <SectionHeader>
          {title && <SectionTitle>{title}</SectionTitle>}
          {showSeeAll && <SeeAllLink>See all</SeeAllLink>}
        </SectionHeader>
      )}
      <Grid>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>
    </div>
  );
};

export default ProductList;
