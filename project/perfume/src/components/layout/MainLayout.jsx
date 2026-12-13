import Header from './Header';
import Footer from './Footer';

export default function MainLayout({ children, setPage, cartCount }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--background)' }}>
      <Header setPage={setPage} cartCount={cartCount} />

      <main className="flex-grow">
        {children}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}