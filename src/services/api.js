const API_BASE_URL = 'https://dummyjson.com';

export const getProducts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/products`);
    const data = await response.json();
    return data.products.map(product => ({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.thumbnail,
      rating: product.rating,
      reviews: Math.floor(Math.random() * 100) + 10,
      discount: Math.random() > 0.7 ? Math.floor(Math.random() * 50) + 10 : null,
      originalPrice: product.price * (1 + Math.random() * 0.5),
      organic: Math.random() > 0.8,
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const getProductById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    const product = await response.json();
    return {
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.thumbnail,
      images: product.images,
      rating: product.rating,
      reviews: Math.floor(Math.random() * 100) + 10,
      discount: Math.random() > 0.7 ? Math.floor(Math.random() * 50) + 10 : null,
      originalPrice: product.price * (1 + Math.random() * 0.5),
      organic: Math.random() > 0.8,
      description: product.description,
      category: product.category,
      brand: product.brand,
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
};
