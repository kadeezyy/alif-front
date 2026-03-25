import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchPending } from '../store/moderationSlice';
import ModerationList from '../components/moderation/ModerationList';

export default function ModerationPage() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((state) => state.moderation);

  useEffect(() => {
    dispatch(fetchPending());
  }, [dispatch]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Модерация заявок</h1>
        <p className="text-gray-500 mt-1">
          {items.length > 0 ? `${items.length} заявок ожидают проверки` : 'Проверяйте и одобряйте заявки на публикацию'}
        </p>
      </div>
      <ModerationList items={items} loading={loading} />
    </div>
  );
}
