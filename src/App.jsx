import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router'
import Login from './Components/Login/login'
import Home from './Components/Home/home'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        {/* <Route path="/popular" element={<Popular/>} /> */}
        <Route path="/login" element={<Login/>} />
        {/* <Route path="/movies/:id" element={<MovieItemDetails/>} />
        <Route path="/search" element={<Search/>} />
        <Route path="/account" element={<Account/>} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
