export default function ProductCard({ product, addToCart , showProductDetails }) {
  return (
    <div className="product-card" onClick={ 
      
      () => {showProductDetails(product);
            console.log('کارت کلیک شد:', product);;
             }} >

      <div className="product-img-box">
        <img
          src={product.image}
          alt={product.title}
          className="product-img"
        />
      </div>

      <div className="product-body">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">{product.price} تومان</p>

        <button   className="add-cart-btn"    onClick={() => addToCart(product)}>
          افزودن به سبد خرید
        </button>
      </div>
    </div>
  );
}