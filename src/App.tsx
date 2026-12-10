import { useEffect, useMemo, useState } from 'react';
import BrandStrip from './components/BrandStrip';
import BrowseByType from './components/BrowseByType';
import CtaCards from './components/CtaCards';
import FeaturedCars, { type InventoryChipFilter } from './components/FeaturedCars';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import InquiryModal, { type InquiryMode } from './components/InquiryModal';
import Navbar from './components/Navbar';
import type { SearchCriteria } from './components/SearchCard';
import Testimonials from './components/Testimonials';
import VehicleModal from './components/VehicleModal';
import WhyUs from './components/WhyUs';
import type { Car, VehicleBodyType } from './lib/vehicles';

export default function App() {
  const [vehicles, setVehicles] = useState<Car[]>([]);
  const [clientName, setClientName] = useState<string>('');
  const [clientWhatsapp, setClientWhatsapp] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [activeChip, setActiveChip] = useState<InventoryChipFilter>('All');
  const [selectedBodyType, setSelectedBodyType] = useState<VehicleBodyType | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/vehicles')
        .then((res) => (res.ok ? res.json() : { vehicles: [] }))
        .catch(() => ({ vehicles: [] })),
      fetch('/api/client-check')
        .then((res) => (res.ok ? res.json() : { client: null }))
        .catch(() => ({ client: null })),
    ])
      .then(([vehiclesPayload, clientPayload]) => {
        if (!active) return;
        if (Array.isArray(vehiclesPayload?.vehicles)) {
          setVehicles(vehiclesPayload.vehicles);
        }
        if (clientPayload?.client?.name) {
          setClientName(String(clientPayload.client.name));
        }
        if (clientPayload?.client?.whatsapp) {
          setClientWhatsapp(String(clientPayload.client.whatsapp));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToInventory = () => {
    const el = document.getElementById('inventory');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroSearch = (criteria: SearchCriteria) => {
    setSearchCriteria(criteria);
    setSelectedBrand(null);
    setSelectedBodyType(null);
    if (criteria.originTab === 'Used') {
      setActiveChip('Used');
    } else if (criteria.originTab === 'New' || criteria.originTab === 'CPO') {
      setActiveChip('Imported');
    } else {
      setActiveChip('All');
    }
    scrollToInventory();
  };

  const handleSelectBodyType = (type: VehicleBodyType | null) => {
    setSelectedBodyType(type);
    if (type) {
      scrollToInventory();
    }
  };

  const handleSelectBrand = (brand: string) => {
    setSelectedBrand((prev) => (prev === brand ? null : brand));
    setSearchCriteria(null);
    scrollToInventory();
  };

  const handleResetAllFilters = () => {
    setActiveChip('All');
    setSelectedBodyType(null);
    setSelectedBrand(null);
    setSearchCriteria(null);
  };

  const hasSearchOrFacetFilter = Boolean(
    selectedBodyType ||
      selectedBrand ||
      (searchCriteria &&
        (searchCriteria.make !== 'Any Makes' ||
          searchCriteria.model !== 'Model' ||
          searchCriteria.year !== 'Years' ||
          searchCriteria.maxPrice !== 'Any'))
  );

  const filteredCars = useMemo(() => {
    const basePool = hasSearchOrFacetFilter
      ? vehicles
      : vehicles.filter((car) => car.featured);

    return basePool.filter((car) => {
      if (activeChip === 'Used' && car.origin !== 'Local') return false;
      if (activeChip === 'Imported' && car.origin !== 'Imported') return false;
      if (activeChip === 'Under $10k' && car.price >= 10000) return false;
      if (
        activeChip === 'Japan' ||
        activeChip === 'UK' ||
        activeChip === 'Thailand' ||
        activeChip === 'South Africa'
      ) {
        const country = (car.sourceCountry ?? '').toLowerCase();
        const chipLower = activeChip.toLowerCase();
        const matchesUk = activeChip === 'UK' && (country === 'uk' || country.includes('united kingdom'));
        if (!matchesUk && !country.includes(chipLower)) return false;
      }

      if (selectedBodyType && car.type !== selectedBodyType) return false;

      if (selectedBrand) {
        const normalizedBrand = selectedBrand === 'VW' ? 'volkswagen' : selectedBrand.toLowerCase();
        if (
          !car.make.toLowerCase().includes(normalizedBrand) &&
          !car.name.toLowerCase().includes(normalizedBrand)
        ) {
          return false;
        }
      }

      if (searchCriteria) {
        if (
          searchCriteria.make !== 'Any Makes' &&
          car.make.toLowerCase() !== searchCriteria.make.toLowerCase()
        ) {
          return false;
        }
        if (
          searchCriteria.model !== 'Model' &&
          car.model.toLowerCase() !== searchCriteria.model.toLowerCase()
        ) {
          return false;
        }
        if (searchCriteria.year !== 'Years' && car.year < Number(searchCriteria.year)) {
          return false;
        }
        if (searchCriteria.maxPrice !== 'Any' && car.price > Number(searchCriteria.maxPrice)) {
          return false;
        }
      }

      return true;
    });
  }, [vehicles, hasSearchOrFacetFilter, activeChip, selectedBodyType, selectedBrand, searchCriteria]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        clientWhatsapp={clientWhatsapp}
        onBookTestDrive={() => setInquiryMode('test-drive')}
      />

      <main>
        <Hero vehicles={vehicles} onSearch={handleHeroSearch} />
        <BrandStrip onSelectBrand={handleSelectBrand} />
        <BrowseByType
          vehicles={vehicles}
          selectedType={selectedBodyType}
          onSelectType={handleSelectBodyType}
        />
        <FeaturedCars
          cars={filteredCars}
          loading={loading}
          totalAvailableCount={vehicles.length}
          clientWhatsapp={clientWhatsapp}
          activeChip={activeChip}
          onChangeChip={setActiveChip}
          selectedBodyType={selectedBodyType}
          selectedBrand={selectedBrand}
          searchCriteria={searchCriteria}
          onResetAllFilters={handleResetAllFilters}
          onViewDetails={setSelectedCar}
          onOpenImportRequest={() => setInquiryMode('import')}
        />
        <CtaCards
          onBrowseInventory={() => {
            handleResetAllFilters();
            scrollToInventory();
          }}
          onOpenSellQuote={() => setInquiryMode('sell')}
          onOpenImportRequest={() => setInquiryMode('import')}
        />
        <HowItWorks />
        <WhyUs />
        <Testimonials clientWhatsapp={clientWhatsapp} />
      </main>

      <Footer
        clientName={clientName}
        clientWhatsapp={clientWhatsapp}
        onOpenSellQuote={() => setInquiryMode('sell')}
        onOpenImportRequest={() => setInquiryMode('import')}
      />

      <VehicleModal
        car={selectedCar}
        clientWhatsapp={clientWhatsapp}
        onClose={() => setSelectedCar(null)}
      />
      <InquiryModal
        mode={inquiryMode}
        vehicles={vehicles}
        clientWhatsapp={clientWhatsapp}
        onClose={() => setInquiryMode(null)}
      />
    </div>
  );
}
