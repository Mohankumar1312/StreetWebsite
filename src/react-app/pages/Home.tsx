import NavBar from '@/react-app/components/NavBar';
import EcomHero from '@/react-app/components/EcomHero';
import TrendingProducts from '@/react-app/components/TrendingProducts';
import FeaturedCollections from '@/react-app/components/FeaturedCollections';
import Footer from '@/react-app/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <NavBar />
      <EcomHero />
      <TrendingProducts />
      <FeaturedCollections />
      <Footer />
    </div>
  );
}
