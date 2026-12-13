
import PopularPerfumes from '../components/Home/PopularPerfumes';

export default function Shop({ addToCart, showProductDetails }) {
  return (
    <div className="page-container page-section">
      <h1 className="page-title">فروشگاه عطر لومیر</h1>
      <p className="page-subtitle">مجموعه عطرهای اورجینال و لوکس</p>

      <PopularPerfumes
        addToCart={addToCart}
        showProductDetails={showProductDetails}
      />
    </div>
  );
}
