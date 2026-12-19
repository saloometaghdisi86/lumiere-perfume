import { useState } from 'react';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetails from './components/ProductDetails';

import { popularProducts } from './components/Home/PopularPerfumes';
import { products } from './components/Home/ProductsSection';

function App() {
  const [page, setPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const allProducts = [...popularProducts, ...products];

  function addToCart(product) {
    setCartItems((currentItems) => [...currentItems, product]);
  }

  function handlePageChange(newPage) {
    setPage(newPage);
    setSelectedProduct(null);
  }

  function showProductDetails(product) {
    setSelectedProduct(product);
    setPage('details');
  }

  let currentPage;

  if (page === 'home') {
    currentPage = (
      <Home
        addToCart={addToCart}
        showProductDetails={showProductDetails}
      />
    );
  } else if (page === 'shop') {
    currentPage = (
      <Shop
        addToCart={addToCart}
        showProductDetails={showProductDetails}
      />
    );
  } else if (page === 'about') {
    currentPage = <About />;
  } else if (page === 'contact') {
    currentPage = <Contact />;
  } else if (page === 'details' && selectedProduct) {
    currentPage = (
      <ProductDetails
        product={selectedProduct}
        onAddToCart={addToCart}
        onNavigate={handlePageChange}
      />
    );
  }

  return (
    <MainLayout
      setPage={handlePageChange}
      cartCount={cartItems.length}
      products={allProducts}
      showProductDetails={showProductDetails}
    >
      {currentPage}
    </MainLayout>
  );
}

export default App;