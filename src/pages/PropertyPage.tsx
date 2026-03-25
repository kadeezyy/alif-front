import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchPropertyById, clearCurrent } from '../store/propertiesSlice';
import PropertyDetails from '../components/properties/PropertyDetails';

export default function PropertyPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { current, loading, error } = useAppSelector((state) => state.properties);

  useEffect(() => {
    if (id) dispatch(fetchPropertyById(Number(id)));
    return () => { dispatch(clearCurrent()); };
  }, [id, dispatch]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-6 bg-gray-200 rounded w-24" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-[4/3] bg-gray-200 rounded-2xl" />
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4" />
              <div className="h-10 bg-gray-200 rounded w-1/3" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !current) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Объект не найден</h2>
        <Link to="/" className="text-indigo-600 hover:text-indigo-700 font-medium">
          Вернуться к каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 mb-6 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Назад к каталогу
      </Link>
      <PropertyDetails property={current} />
    </div>
  );
}
