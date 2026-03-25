import { useState } from 'react';
import type { Property } from '../../types';

interface Props {
  property: Property;
  actionLoading: boolean;
  onApprove: () => void;
  onReject: () => void;
}

export default function ModerationDetails({ property, actionLoading, onApprove, onReject }: Props) {
  const [activeImage, setActiveImage] = useState(0);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'TJS', maximumFractionDigits: 0 }).format(price);

  const statusLabel: Record<string, { text: string; class: string }> = {
    pending: { text: 'На модерации', class: 'bg-amber-100 text-amber-800' },
    approved: { text: 'Одобрено', class: 'bg-green-100 text-green-800' },
    rejected: { text: 'Отклонено', class: 'bg-red-100 text-red-800' },
  };

  const status = statusLabel[property.status];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <span className={`px-3 py-1 text-sm font-medium rounded-full ${status.class}`}>
          {status.text}
        </span>
        {property.status === 'pending' && (
          <div className="flex gap-3">
            <button
              onClick={onReject}
              disabled={actionLoading}
              className="px-6 py-2.5 border border-red-300 text-red-600 hover:bg-red-50 disabled:opacity-50 font-medium rounded-xl transition-colors text-sm"
            >
              Отклонить
            </button>
            <button
              onClick={onApprove}
              disabled={actionLoading}
              className="px-6 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium rounded-xl transition-colors text-sm"
            >
              Одобрить
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        {property.images.length > 0 && (
          <div>
            <div className="aspect-[16/9] bg-gray-100">
              <img
                src={property.images[activeImage]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>
            {property.images.length > 1 && (
              <div className="flex gap-2 p-3 overflow-x-auto">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${
                      idx === activeImage ? 'border-indigo-600' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="p-6 space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{property.title}</h1>
            <p className="text-2xl font-bold text-indigo-600">{formatPrice(property.price)}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="font-bold text-gray-900">{property.rooms}</p>
              <p className="text-xs text-gray-500">Комнат</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="font-bold text-gray-900">{property.area} м²</p>
              <p className="text-xs text-gray-500">Площадь</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="font-bold text-gray-900 truncate">{property.city}</p>
              <p className="text-xs text-gray-500">Город</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="font-bold text-gray-900 truncate">{property.district}</p>
              <p className="text-xs text-gray-500">Район</p>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 mb-2">Описание</h2>
            <p className="text-gray-600 whitespace-pre-line">{property.description}</p>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 mb-2">Адрес</h2>
            <p className="text-gray-600">{property.city}, {property.district}, {property.address}</p>
          </div>

          <div className="bg-indigo-50 rounded-xl p-4">
            <h2 className="font-semibold text-gray-900 mb-2">Контакты заявителя</h2>
            <p className="text-gray-700">{property.contactName}</p>
            <p className="text-gray-700">{property.contactPhone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
