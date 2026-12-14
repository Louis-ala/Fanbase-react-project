import { Outlet } from "react-router"
import Navbar from "../components/Navbar.tsx"

export default function MainLayout() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
