
function Header({ setPage, cartCount }) {
  return (
    <header className="site-header">
      <div className="container header-inner">

        <a
          className="brand"
          onClick={() => setPage('home')}
        >
          LUMIÈRE
        </a>

        <nav className="site-nav">
          <button
            className="p-2 px-3 hedernav"
            onClick={() => setPage('home')}
          >
            خانه
          </button>

          <button
            className="p-2 px-3 hedernav"
            onClick={() => setPage('shop')}
          >
            فروشگاه
          </button>

          <button
            className="p-2 px-3 hedernav"
            onClick={() => setPage('about')}
          >
            درباره ما
          </button>

          <button
            className="p-2 px-3 hedernav"
            onClick={() => setPage('contact')}
          >
            تماس با ما
          </button>
        </nav>

        <div className="d-flex align-items-center">

          <a
            href="#"
         className="px-4 cart-link"        
           onClick={(e) => {
              e.preventDefault();
              setPage('cart');
            }}
          >
            <i className="fa-solid fa-bag-shopping"></i>
            <span className="cart-count">{cartCount}</span>
          </a>

          <i className="fa-solid fa-search px-4"></i>

        </div>

      </div>
    </header>
  );
}

export default Header;
