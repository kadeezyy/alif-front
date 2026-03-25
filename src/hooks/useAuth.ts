import { useAppSelector } from '../store';

export function useAuth() {
  const { user, token } = useAppSelector((state) => state.auth);

  return {
    user,
    token,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'admin',
    isModerator: user?.role === 'moderator',
  };
}
