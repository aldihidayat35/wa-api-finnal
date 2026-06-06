import { useNavigate } from 'react-router-dom'
import { removeToken } from '../utils/auth'

export default function Header() {
  const navigate = useNavigate()

  const handleLogout = () => {
    removeToken()
    navigate('/login', { replace: true })
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      <h1 className="text-lg font-semibold text-gray-900">WhatsApp API Dashboard</h1>
      <button
        onClick={handleLogout}
        className="rounded-md bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100"
      >
        Logout
      </button>
    </header>
  )
}
