import { useSelector } from 'react-redux'
import { ROLES } from '@/utils/constants'

export function useRole() {
  const { role } = useSelector((state) => state.auth)

  const isTeacher = role === ROLES.TEACHER
  const isStudent = role === ROLES.STUDENT
  const isAdmin = role === ROLES.ADMIN

  const hasRole = (requiredRole) => role === requiredRole
  const hasAnyRole = (roles) => roles.includes(role)

  return {
    role,
    isTeacher,
    isStudent,
    isAdmin,
    hasRole,
    hasAnyRole,
  }
}

export default useRole
