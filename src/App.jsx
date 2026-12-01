import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';
import Signup from './pages/Signup';
import Search from './pages/Search';
import Series from './pages/Series';
import Trending from './pages/Trending';
import Playlist from './pages/Playlist';

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/home' element={<Home/>}></Route>
      <Route path='/movies' element={<Movies/>}></Route>
      <Route path='/movies/:id' element={<MovieDetails/>}></Route>
      <Route path='/search' element={<Search/>}></Route>
      <Route path='/series' element={<Series/>}></Route>
      <Route path='/trending' element={<Trending/>}></Route>
      <Route path='/playlist' element={<Playlist/>}></Route>
    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App