
import { useState } from 'react';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetails from './components/ProductDetails';

function App() {
  const [page, setPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  function addToCart(product) {
    console.log('محصول اضافه شد:', product);

    setCartItems((currentItems) => {
      return [...currentItems, product];
    });
  }

  function ShowProductDetails(product) {
    setSelectedProduct(product);
  }

  function handlePageChange(newPage) {
    setSelectedProduct(null);
    setPage(newPage);
  }

  let currentPage;

  if (page === 'home') {
    currentPage = (
      <Home
        addToCart={addToCart}
        showProductDetails={ShowProductDetails}
      />
    );
  } else if (page === 'shop') {
    currentPage = <Shop addToCart={addToCart}  showProductDetails={ShowProductDetails}/>;
  } else if (page === 'about') {
    currentPage = <About />;
  } else if (page === 'contact') {
    currentPage = <Contact />;
  }

  const pageContent = selectedProduct
    ? <ProductDetails
        product={selectedProduct}
        addToCart={addToCart}
      />
    : currentPage;

  return (
    <MainLayout
      setPage={handlePageChange}
      cartCount={cartItems.length}
    >
      {pageContent}
    </MainLayout>
  );
}

export default App;
