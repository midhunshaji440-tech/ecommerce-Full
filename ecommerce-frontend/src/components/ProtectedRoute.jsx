import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axiosInstance from '../api/axiosInstance';
import { logout } from '../redux/slices/authSlice';

export default function ProtectedRoute({ children }) {
  const { token, isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const location = useLocation();
  const [validation, setValidation] = useState(token ? 'checking' : 'guest');

  useEffect(() => {
    if (!token) return;
    let active = true;
    axiosInstance.get('/users/me')
      .then(() => { if (active) setValidation('valid'); })
      .catch(() => {
        if (!active) return;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        dispatch(logout());
        setValidation('guest');
      });
    return () => { active = false; };
  }, [token, dispatch]);

  if (!token || !isAuthenticated || validation === 'guest') {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }
  if (validation === 'checking') return <div className="loading-state" role="status">Checking your session…</div>;
  return children;
}
