import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchProperties, setFilters, clearFilters } from '../store/propertiesSlice';
import PropertyList from '../components/properties/PropertyList';
import FilterPanel from '../components/filters/FilterPanel';
import SearchBar from '../components/filters/SearchBar';
import type { PropertyFilters } from '../types';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { items, filters, loading } = useAppSelector((state) => state.properties);

  const loadProperties = useCallback(
    (f: PropertyFilters) => {
      dispatch(fetchProperties(f));
    },
    [dispatch],
  );

  useEffect(() => {
    loadProperties(filters);
  }, [loadProperties, filters]);

  const handleFiltersChange = (newFilters: PropertyFilters) => {
    dispatch(setFilters(newFilters));
  };

  const handleSearchChange = (search: string) => {
    dispatch(setFilters({ ...filters, search }));
  };

  const handleReset = () => {
    dispatch(clearFilters());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Недвижимость</h1>
        <p className="text-gray-500">Найдите свой идеальный дом</p>
      </div>

      <div className="space-y-6">
        <SearchBar value={filters.search || ''} onChange={handleSearchChange} />
        <FilterPanel filters={filters} onChange={handleFiltersChange} onReset={handleReset} />
        <PropertyList properties={items} loading={loading} />
      </div>
    </div>
  );
}
