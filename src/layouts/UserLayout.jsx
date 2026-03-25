import NavBar from '@/components/NavBar'
import { Outlet } from 'react-router'

function UserLayout() {
  return (
    <div>
      <Outlet />
      <NavBar />
    </div>
  )
}

export default UserLayout