import { Navigate } from 'react-router-dom'
import { useDemoContext } from '../context/useDemoContext'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { state } = useDemoContext()

  if (!state.session) {
    return <Navigate to="/login" replace />
  }

  return children
}
