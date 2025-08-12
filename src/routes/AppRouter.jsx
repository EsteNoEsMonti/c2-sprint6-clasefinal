import { Route, Routes } from "react-router"
import Home from '../components/pages/Home.jsx'
import SuperheroList from '../components/pages/SuperheroList.jsx'
import SuperheroCreate from '../components/pages/SuperheroCreate.jsx'
import SuperheroEdit from '../components/pages/SuperheroEdit.jsx'
import Login from '../components/pages/Login.jsx'
import PrivateRoute from './PrivateRoute.jsx'

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/list"
        // element={<SuperheroList />} />
        element={
          <PrivateRoute>
            <SuperheroList />
          </PrivateRoute>
        } />
      <Route path="/new" element={<PrivateRoute><SuperheroCreate /></PrivateRoute>} />
      <Route path="/edit/:id" element={<PrivateRoute><SuperheroEdit /></PrivateRoute>} />

      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  )
}

export default AppRouter