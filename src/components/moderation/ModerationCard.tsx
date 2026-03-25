import { Link } from 'react-router-dom';
import type { Property } from '../../types';

interface Props {
  property: Property;
}

export default function ModerationCard({ property }: Props) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'TJS', maximumFractionDigits: 0 }).format(price);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <Link
      to={`/moderation/${property.id}`}
      className="flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow"
    >
      <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 shrink-0">
        {property.images.length > 0 ? (
          <img src={property.images[0]} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            </svg>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 truncate">{property.title}</h3>
          <span className="shrink-0 px-2 py-0.5 bg-amber-100 text-amber-800 text-xs font-medium rounded-full">
            На модерации
          </span>
        </div>
        <p className="text-indigo-600 font-bold mt-1">{formatPrice(property.price)}</p>
        <p className="text-sm text-gray-500 mt-1">
          {property.city}, {property.district} &middot; {property.rooms} комн. &middot; {property.area} м²
        </p>
        <p className="text-xs text-gray-400 mt-1">
          от {property.contactName} &middot; {formatDate(property.createdAt)}
        </p>
      </div>
    </Link>
  );
}
