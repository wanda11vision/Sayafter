
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home/Home'
import MainLayout from '../Layouts/MainLayout'

function AppRoutes() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<MainLayout/> } >
            <Route index element={<Home/>} />
        </Route>
      </Routes>
    </div>
  )
}

export default AppRoutes
