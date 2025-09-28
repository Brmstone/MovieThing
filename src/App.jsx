import React from 'react';
import './App.css';
import Navbar from './components/navbar/Navbar';
import MovieList from './components/MovieList/MovieList';
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import MoviePannel from './components/MovieList/MoviePannel';


const App = () => {
  return (
    <BrowserRouter className='app'>
      
      <Navbar/>  

      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={ <MoviePannel /> } />
      </Routes>

    </BrowserRouter>
  )
}



export default App