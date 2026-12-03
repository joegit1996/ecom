import { RouterProvider, useRouter } from './lib/router';
import { CartProvider } from './lib/cart';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/Home';
import { CategoryPage } from './pages/Category';
import { CategoriesPage } from './pages/Categories';
import { SearchPage } from './pages/Search';
import { FamilyPage } from './pages/Family';
import { FamiliesPage } from './pages/Families';
import { ProductPage } from './pages/Product';
import { ShopPage } from './pages/Shop';
import { ShopsPage } from './pages/Shops';
import { BrandPage } from './pages/Brand';
import { BrandsPage } from './pages/Brands';
import { DealsPage } from './pages/Deals';
import { CartPage } from './pages/Cart';
import { CheckoutPage } from './pages/Checkout';
import { AccountPage } from './pages/Account';

function Routes() {
  const { path } = useRouter();

  if (path === '/' || path === '') return <HomePage />;
  if (path === '/categories') return <CategoriesPage />;
  if (path.startsWith('/c/')) return <CategoryPage slug={path.slice(3)} />;
  if (path === '/search') return <SearchPage />;
  if (path === '/families') return <FamiliesPage />;
  if (path.startsWith('/f/')) return <FamilyPage key={path} id={path.slice(3)} />;
  if (path.startsWith('/p/')) return <ProductPage key={path} id={path.slice(3)} />; // key: fresh colour/storage state per product
  if (path === '/brands') return <BrandsPage />;
  if (path.startsWith('/brand/')) return <BrandPage key={path} slug={path.slice(7)} />;
  if (path === '/deals') return <DealsPage />;
  if (path.startsWith('/s/')) return <ShopPage id={path.slice(3)} />;
  if (path === '/shops') return <ShopsPage />;
  if (path === '/cart') return <CartPage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/account') return <AccountPage />;

  return <NotFound />;
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <div className="fraunces-tight text-[10rem] font-black leading-none text-primary">404</div>
        <p className="text-lg mt-4">This corner of 4Sale is empty.</p>
        <a href="#/" className="btn-primary mt-8">Back to home</a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <Header />
        <main>
          <Routes />
        </main>
        <Footer />
      </CartProvider>
    </RouterProvider>
  );
}
