import { useMemo, useState, type FormEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Car } from '../lib/vehicles';

export type SearchTab = 'All' | 'New' | 'Used' | 'CPO';

export interface SearchCriteria {
  originTab: SearchTab;
  make: string;
  model: string;
  year: string;
  maxPrice: string;
}

interface SearchCardProps {
  vehicles: Car[];
  onSearch: (criteria: SearchCriteria) => void;
}

const TABS: SearchTab[] = ['All', 'New', 'Used', 'CPO'];

export default function SearchCard({ vehicles, onSearch }: SearchCardProps) {
  const [originTab, setOriginTab] = useState<SearchTab>('All');
  const [make, setMake] = useState('Any Makes');
  const [model, setModel] = useState('Model');
  const [year, setYear] = useState('Years');
  const [maxPrice, setMaxPrice] = useState('Any');

  const makes = useMemo(() => {
    const unique = Array.from(
      new Set(vehicles.map((v) => v.make.trim()).filter(Boolean))
    ).sort();
    return ['Any Makes', ...unique];
  }, [vehicles]);

  const availableModels = useMemo(() => {
    const scoped =
      make === 'Any Makes'
        ? vehicles
        : vehicles.filter((v) => v.make.toLowerCase() === make.toLowerCase());
    const unique = Array.from(
      new Set(scoped.map((v) => v.model.trim()).filter(Boolean))
    ).sort();
    return ['Model', ...unique];
  }, [vehicles, make]);

  const years = useMemo(() => {
    const unique = Array.from(
      new Set(vehicles.map((v) => v.year).filter((y) => y > 0))
    ).sort((a, b) => b - a);
    return ['Years', ...unique.map(String)];
  }, [vehicles]);

  const prices = useMemo(() => {
    if (vehicles.length === 0) {
      return [{ label: 'Price', value: 'Any' }];
    }
    const maxVehiclePrice = Math.max(...vehicles.map((v) => v.price));
    const tiers = [10000, 20000, 35000, 50000, 75000].filter(
      (tier) => tier <= maxVehiclePrice * 1.5
    );
    return [
      { label: 'Price', value: 'Any' },
      ...tiers.map((t) => ({
        label: `Under $${t.toLocaleString('en-US')}`,
        value: String(t),
      })),
    ];
  }, [vehicles]);

  const matchCount = useMemo(() => {
    return vehicles.filter((car) => {
      if (originTab === 'Used' && car.origin !== 'Local') return false;
      if ((originTab === 'New' || originTab === 'CPO') && car.origin !== 'Imported') return false;
      if (make !== 'Any Makes' && car.make.toLowerCase() !== make.toLowerCase()) {
        return false;
      }
      if (model !== 'Model' && car.model.toLowerCase() !== model.toLowerCase()) {
        return false;
      }
      if (year !== 'Years' && car.year < Number(year)) return false;
      if (maxPrice !== 'Any' && car.price > Number(maxPrice)) return false;
      return true;
    }).length;
  }, [vehicles, originTab, make, model, year, maxPrice]);

  const handleMakeChange = (nextMake: string) => {
    setMake(nextMake);
    setModel('Model');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch({
      originTab,
      make,
      model,
      year,
      maxPrice,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Vehicle inventory search"
      className="rounded-xl border border-slate-200/70 bg-white px-5 py-5 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.12)] sm:px-7 sm:py-6"
    >
      <div className="mb-5 flex items-center justify-between border-b border-slate-100">
        <div role="tablist" aria-label="Vehicle condition" className="flex items-center gap-6">
          {TABS.map((tab) => {
            const active = originTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setOriginTab(tab)}
                className={`-mb-px border-b-2 pb-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] ${
                  active
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-400 hover:text-slate-700'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <span className="hidden pb-3 text-[11px] font-medium text-slate-400 tabular-nums sm:inline">
          {matchCount} {matchCount === 1 ? 'match' : 'matches'}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-5 md:gap-3.5">
        <div className="relative">
          <label htmlFor="aevum-make" className="sr-only">
            Any Makes
          </label>
          <select
            id="aevum-make"
            value={make}
            onChange={(e) => handleMakeChange(e.target.value)}
            disabled={makes.length <= 1}
            className="h-11 w-full appearance-none rounded-md border border-slate-200/80 bg-[#F7F8FA] pl-3.5 pr-9 text-xs font-normal text-slate-700 transition-colors hover:border-slate-300 focus:border-[#4361EE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4361EE]/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {makes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
        </div>

        <div className="relative">
          <label htmlFor="aevum-model" className="sr-only">
            Model
          </label>
          <select
            id="aevum-model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            disabled={availableModels.length <= 1}
            className="h-11 w-full appearance-none rounded-md border border-slate-200/80 bg-[#F7F8FA] pl-3.5 pr-9 text-xs font-normal text-slate-700 transition-colors hover:border-slate-300 focus:border-[#4361EE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4361EE]/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {availableModels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
        </div>

        <div className="relative">
          <label htmlFor="aevum-years" className="sr-only">
            Years
          </label>
          <select
            id="aevum-years"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            disabled={years.length <= 1}
            className="h-11 w-full appearance-none rounded-md border border-slate-200/80 bg-[#F7F8FA] pl-3.5 pr-9 text-xs font-normal text-slate-700 transition-colors hover:border-slate-300 focus:border-[#4361EE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4361EE]/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
        </div>

        <div className="relative">
          <label htmlFor="aevum-price" className="sr-only">
            Price
          </label>
          <select
            id="aevum-price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            disabled={prices.length <= 1}
            className="h-11 w-full appearance-none rounded-md border border-slate-200/80 bg-[#F7F8FA] pl-3.5 pr-9 text-xs font-normal text-slate-700 transition-colors hover:border-slate-300 focus:border-[#4361EE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4361EE]/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {prices.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
        </div>

        <button
          type="submit"
          className="h-11 w-full rounded-md bg-[#4361EE] px-5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[#3451DB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4361EE] focus-visible:ring-offset-2"
        >
          Search
        </button>
      </div>
    </form>
  );
}
