import { useDispatch } from 'react-redux';
import { setUser } from '@/redux/authSlice';
import axios from 'axios';
import { toast } from 'react-toastify';

export const getUser = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const dispatch = useDispatch();

  const getUserData = async (forceRefresh = false) => {
    const storedUser = localStorage.getItem('user');
    const isLogin = localStorage.getItem('isLogin') === 'true';

    if (storedUser && isLogin && !forceRefresh) {
      dispatch(setUser(JSON.parse(storedUser)));
      return;
    }

    try {
      const { data } = await axios.get(`${BACKEND_URL}/api/user/userinfo`, {
        withCredentials: true,
      });

      if (data.success) {
        localStorage.setItem('user', JSON.stringify(data.userData));
        localStorage.setItem('isLogin', 'true');
        dispatch(setUser(data.userData));
      } else {
        toast.error(data.message || 'Failed to fetch user data');
      }
    } catch (error) {
      toast.error(error.message || 'User info request failed');
      console.error(error);
    }
  };

  return { getUserData };
};
