
import DealsSection from '@/components/DealsSection';
import HomeOutdoor from '@/components/HomeOutdoor';
import HeroPage from '@/components/HeroPage';
import ElectronicsSection from '@/components/ElectronicSection';
import SupplierRequestSection from '@/components/SupplierRequestSection';
import SourcingPage from '@/components/Sourcing/SourcingPage';
import ExtraServicesPage from '@/components/ExtraServicePage';
import SuppliersPage from '@/components/Supplier/SupplierPage';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
 
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Hero Section with ALL boxes in one row */}
        <HeroPage />
        
        {/* Deals Section */}
        <DealsSection />
        
        {/* Home & Outdoor Section */}
        <HomeOutdoor />
        
        {/* Trending Products */}
        <ElectronicsSection />

        {/* Supplier Request Section */}
        <SupplierRequestSection />

        
         {/* Sourcing Page */}
        <SourcingPage />

        {/* ExtraService page */}
        <ExtraServicesPage />

        {/* Supplier Page */}
        <SuppliersPage />
        
      </main>
      
    </div>
  );
}