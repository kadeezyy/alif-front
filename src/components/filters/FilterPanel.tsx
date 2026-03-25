import type { PropertyFilters } from '../../types';

interface Props {
  filters: PropertyFilters;
  onChange: (filters: PropertyFilters) => void;
  onReset: () => void;
}

const CITIES = ['Душанбе', 'Худжанд', 'Бохтар', 'Куляб', 'Истаравшан', 'Турсунзаде'];
const ROOM_OPTIONS = [1, 2, 3, 4, 5];

export default function FilterPanel({ filters, onChange, onReset }: Props) {
  const update = (key: keyof PropertyFilters, value: string | number | undefined) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = Object.values(filters).some(
    (v) => v !== undefined && v !== '',
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Фильтры</h3>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Сбросить
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Город</label>
          <select
            value={filters.city || ''}
            onChange={(e) => update('city', e.target.value || undefined)}
            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Все города</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Комнаты</label>
          <div className="flex gap-1">
            {ROOM_OPTIONS.map((r) => (
              <button
                key={r}
                onClick={() => update('rooms', filters.rooms === r ? undefined : r)}
                className={`flex-1 py-2 text-sm rounded-lg border transition-colors ${
                  filters.rooms === r
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Цена (TJS)</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="от"
              value={filters.priceMin ?? ''}
              onChange={(e) => update('priceMin', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="number"
              placeholder="до"
              value={filters.priceMax ?? ''}
              onChange={(e) => update('priceMax', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Площадь (м²)</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="от"
              value={filters.areaMin ?? ''}
              onChange={(e) => update('areaMin', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="number"
              placeholder="до"
              value={filters.areaMax ?? ''}
              onChange={(e) => update('areaMax', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
