
export default function ProductDetails({ product, addToCart }) {
  return (
    <section className="product-details">

      <div className="details-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="details-info">

        <span className="details-label">LUMIÈRE COLLECTION</span>

        <h1>{product.title}</h1>

        <p className="details-brand">
          {product.brand}
        </p>

        <div className="details-divider"></div>

        <p className="details-description">
          {product.description || 'رایحه‌ای خاص و ماندگار برای لحظه‌هایی فراموش‌نشدنی.'}
        </p>

        <p className="details-price">
          {product.price} <span>تومان</span>
        </p>

        <button
          className="details-cart-btn"
          onClick={() => addToCart(product)}
        >
          افزودن به سبد خرید
        </button>

      </div>
    </section>
  );
}
