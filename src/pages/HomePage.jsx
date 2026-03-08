import Hero from '../components/Hero/Hero';
import PromoBanner from '../components/Banners/PromoBanner';
import ProductGrid from '../components/Products/ProductGrid';
import BusinessFeatures from '../components/Business/BusinessFeatures';

const HomePage = () => {
  return (
    <>
      <Hero />
      <PromoBanner />
      <ProductGrid />
      <BusinessFeatures />
    </>
  );
};

export default HomePage;
