import React from 'react'
import DashboardCards from "./components/DashboardCards/DashboardCards"
import {Routes, Route} from "react-router-dom"
import TeamDetails from './components/TeamDetails/TeamDetails'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<DashboardCards />} />
      <Route path='/team-details/:id' element={<TeamDetails />} />
    </Routes>
    
  )
}

export default App
