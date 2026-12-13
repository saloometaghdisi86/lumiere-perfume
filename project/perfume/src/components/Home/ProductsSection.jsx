
import ProductCard from './ProductCard';

const products = [
  {
    id: 1,
    title: 'Baccarat Rouge 540',
    brand: 'Maison Francis Kurkdjian',
    description: 'رایحه‌ای گرم، شیرین و لوکس با نت‌های زعفران، یاس و چوب عنبر.',
    price: '15.000.000',
    image: '/pimg/p7.jpeg',
  },
  {
    id: 2,
    title: 'Yves Saint Laurent Libre',
    brand: 'Yves Saint Laurent',
    description: 'عطری گرم و گلی با ترکیبی از اسطوخودوس، شکوفه پرتقال و وانیل.',
    price: '26.000.000',
    image: '/pimg/p8.jpeg',
  },
  {
    id: 3,
    title: 'Creed Aventus',
    brand: 'Creed',
    description: 'رایحه‌ای چوبی و میوه‌ای با نت‌های آناناس، انگور سیاه و مشک.',
    price: '40.000.000',
    image: '/pimg/p9.jpeg',
  },
  {
    id: 4,
    title: 'Versace Bright Crystal',
    brand: 'Versace',
    description: 'عطری خنک و لطیف با رایحه انار، یوزو، گل صدتومانی و مشک.',
    price: '17.000.000',
    image: '/pimg/p10.jpeg',
  },
];

export default function ProductsSection({ showProductDetails, addToCart }) {
  return (
    <section className="page-section">
      <div className="section-header">
        <h2 className="section-title">محصولات</h2>
      </div>

      <div className="products-grid">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
            showProductDetails={showProductDetails}
          />
        ))}
      </div>
    </section>
  );
}
