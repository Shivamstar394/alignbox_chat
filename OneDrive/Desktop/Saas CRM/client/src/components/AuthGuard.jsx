import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const AuthGuard = ({ children, requiredRoles = [] }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
      navigate('/dashboard'); // or unauthorized page
      return;
    }
  }, [user, navigate, requiredRoles]);

  if (!user) {
    return <div>Loading...</div>; // or spinner
  }

  if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
    return <div>Unauthorized</div>;
  }

  return children;
};

export default AuthGuard;
