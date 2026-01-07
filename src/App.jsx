import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Booking from './pages/Bookings'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/movie/:id' element={<MovieDetails/>}/>
      <Route path='/booking' element={<Booking/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
