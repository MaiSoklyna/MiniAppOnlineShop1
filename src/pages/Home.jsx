import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import CategoryTabs from '../components/CategoryTabs';
import ProductList from '../components/ProductList';
import { getProducts } from '../services/api';

const Container = styled.div`
  background: #F5F5F5;
  min-height: 100vh;
`;

const Content = styled.div`
  padding-top: 80px; /* Account for fixed header */
`;

const Home = () => {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Women');
  const [loading, setLoading] = useState(true);

  const categories = ['Kids', 'Women', 'Cream', 'Face Wash'];

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const popularProducts = products.filter(p => p.rating >= 4.8).slice(0, 4);
  const recentProducts = products.slice(-4);

  if (loading) {
    return (
      <Container>
        <Header />
        <Content>
          <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>
        </Content>
      </Container>
    );
  }

  return (
    <Container>
      <Header />
      <Content>
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <ProductList
          products={popularProducts}
          title="Popular"
          showSeeAll={true}
        />

        <ProductList
          products={recentProducts}
          title="Recent Products"
        />
      </Content>
    </Container>
  );
};

export default Home;
