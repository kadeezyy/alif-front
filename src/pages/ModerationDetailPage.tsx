import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import {
  fetchModerationById,
  approveProperty,
  rejectProperty,
  clearModerationCurrent,
} from '../store/moderationSlice';
import ModerationDetails from '../components/moderation/ModerationDetails';

export default function ModerationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { current, loading, actionLoading } = useAppSelector((state) => state.moderation);

  useEffect(() => {
    if (id) dispatch(fetchModerationById(Number(id)));
    return () => { dispatch(clearModerationCurrent()); };
  }, [id, dispatch]);

  const handleApprove = async () => {
    if (id) {
      await dispatch(approveProperty(Number(id)));
      navigate('/moderation');
    }
  };

  const handleReject = async () => {
    if (id) {
      await dispatch(rejectProperty(Number(id)));
      navigate('/moderation');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-6 bg-gray-200 rounded w-32" />
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="aspect-[16/9] bg-gray-200" />
            <div className="p-6 space-y-4">
              <div className="h-8 bg-gray-200 rounded w-2/3" />
              <div className="h-6 bg-gray-200 rounded w-1/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Заявка не найдена</h2>
        <Link to="/moderation" className="text-indigo-600 hover:text-indigo-700 font-medium">
          Вернуться к списку
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/moderation" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 mb-6 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Назад к списку
      </Link>
      <ModerationDetails
        property={current}
        actionLoading={actionLoading}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
