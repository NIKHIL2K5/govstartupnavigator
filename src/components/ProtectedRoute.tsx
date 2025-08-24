
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import LoadingScreen from '@/components/LoadingScreen';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'student' | 'startup' | 'official';
  requireOrgEmail?: boolean;
}

export const ProtectedRoute = ({ children, requiredRole, requireOrgEmail }: ProtectedRouteProps) => {
  const { user, profile, loading, canAccessStartupDashboard } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // Redirect to appropriate login page based on the route
        if (location.pathname.includes('/dashboard/student')) {
          navigate('/login/student');
        } else if (location.pathname.includes('/dashboard/startup')) {
          navigate('/login/startup');
        } else if (location.pathname.includes('/dashboard/official')) {
          navigate('/login/official');
        } else {
          navigate('/');
        }
        return;
      }

      // If user is authenticated, check role-based access
      if (profile) {
        if (requiredRole && profile.role !== requiredRole) {
          // Redirect to the appropriate dashboard based on user's actual role
          if (profile.role === 'student') {
            navigate('/dashboard/student');
          } else if (profile.role === 'startup') {
            navigate('/dashboard/startup');
          } else if (profile.role === 'official') {
            navigate('/dashboard/official');
          } else {
            navigate('/');
          }
          return;
        }

        if (requireOrgEmail && !canAccessStartupDashboard()) {
          navigate('/dashboard/student');
          return;
        }
      }
    }
  }, [user, profile, loading, navigate, location.pathname, requiredRole, requireOrgEmail, canAccessStartupDashboard]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return null;
  }

  if (requiredRole && profile?.role !== requiredRole) {
    return null;
  }

  if (requireOrgEmail && !canAccessStartupDashboard()) {
    return null;
  }

  return <>{children}</>;
};
