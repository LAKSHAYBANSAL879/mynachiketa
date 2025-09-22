import { Route, Routes } from 'react-router-dom'
import './App.css'
import Profile from './Components/Profile'
import Tournament from './Components/Tournament'

function App() {

  return (
    <>
     <Routes>
      <Route path='/' element={<Profile/>}/>
      <Route path='/tournament' element={<Tournament/>}/>

     </Routes>
    </>
  )
}

export default App
