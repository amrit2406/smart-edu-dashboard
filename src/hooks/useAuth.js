import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginStart, loginSuccess, loginFailure, logout } from '@/redux/slices/authSlice'
import { authService } from '@/services/authService'

export function useAuth() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, isAuthenticated, loading, error, role } = useSelector((state) => state.auth)

  const login = async (credentials) => {
    dispatch(loginStart())
    try {
      const response = await authService.login(credentials)
      dispatch(loginSuccess(response))
      navigate(response.user.role === 'teacher' ? '/teacher' : '/student')
      return response
    } catch (err) {
      dispatch(loginFailure(err.message || 'Login failed'))
      throw err
    }
  }

  const handleLogout = async () => {
    await authService.logout()
    dispatch(logout())
    navigate('/login')
  }

  const checkAuth = async () => {
    try {
      const user = await authService.getCurrentUser()
      if (user) {
        dispatch(loginSuccess({ user }))
      }
      return user
    } catch {
      dispatch(logout())
      return null
    }
  }

  return {
    user,
    isAuthenticated,
    loading,
    error,
    role,
    login,
    logout: handleLogout,
    checkAuth,
  }
}

export default useAuth
