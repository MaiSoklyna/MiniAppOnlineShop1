import React from 'react';
import styled from 'styled-components';

const TabsContainer = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px 20px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Tab = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 20px;
  background: ${props => props.active ? '#4A5D4F' : '#F5F5F5'};
  color: ${props => props.active ? '#FFFFFF' : '#2C2C2C'};
  font-weight: 500;
  font-size: 14px;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.active ? '#4A5D4F' : '#E8DDD3'};
  }
`;

const CategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <TabsContainer>
      {categories.map(category => (
        <Tab
          key={category}
          active={activeCategory === category}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </Tab>
      ))}
    </TabsContainer>
  );
};

export default CategoryTabs;
