import React, { useEffect, useState } from "react"

import "./MovieList.css"
import MovieCard from "./MovieCard/MovieCard"
import Loader from "./Loader"




const MovieList = () => {

    const API_TOKEN = import.meta.env.VITE_TMDB_API_KEY;

    const [movies, setMovies] = useState([]);
    const [filtMovies, setFiltMovies] = useState([]);
    const [minimalRat, setMinimalRat] = useState(0);
    const [searchMov, setSearchMov] = useState([]);
    const [val, setVal] = useState("");
    const [loading, setLoading] = useState((false));
    const change = event => {
        setVal(event.target.value)
    }

    useEffect(() => {
        fetchMov();
    }, [])

    const handleFilter = rate => {
        setMinimalRat(rate);

        const filt = movies.filter(movie => movie.vote_average >= rate);
        setFiltMovies(filt);
    }

    // Function to get the movies from the API, setFilt allows to store them 
    // so that we always have them
    const fetchMov = async () => {
        setLoading(true);
        const answer = await fetch(
            `https://api.themoviedb.org/3/movie/popular?api_key=${API_TOKEN}`
        );
        const data = await answer.json();
        setLoading(false);
        setMovies(data.results);
        setFiltMovies(data.results);
    } 

    const searchEng = async (stringSearch) => {
        setSearchMov(stringSearch);
        setLoading(true);
        const searchAnswer = await fetch(
            `https://api.themoviedb.org/3/search/movie?query=${stringSearch}&api_key=${API_TOKEN}`
        );  
        const data = await searchAnswer.json();
        setLoading(false);
        setMovies(data.results);
        setFiltMovies(data.results);
    }

        
    return (
        <section className="movie_lst">
            <header className="movie_lst_headr">
                <h2 className="movie_lst_heading">
                    Popular
                </h2>
                <div className="movie_lst_fs">
                    <ul className="movie_filter">
                        <li className={minimalRat === 8 ? "movie_filter_item active" : "movie_filter_item"} onClick={()=> handleFilter(8)}>Peak</li>
                        <li className={minimalRat === 5 ? "movie_filter_item active" : "movie_filter_item"} onClick={()=> handleFilter(5)}>Decent</li>
                        <li className={minimalRat === 0 ? "movie_filter_item active" : "movie_filter_item"} onClick={()=> handleFilter(0)}>All</li>
                    </ul>
                    <div>    
                        <input className="movie_srt" placeholder="Enter a Movie" onChange={change} 
                        onKeyDown={(e) => 
                            {if (e.key == "Enter")
                                {searchEng(encodeURIComponent(val))}
                        }} value = {val} />
                        <button className="movie_srt" onClick={() => searchEng(encodeURIComponent(val))}> Search </button>
                    </div>
                </div>
            </header>
            { loading ? (
            <Loader />) 
            : (
            <div className="movieCard">
                
                {
                    filtMovies.map((movie) => (
                        <MovieCard key={movie.id} movie = {movie} />
                    )
                )
                }
            </div>
            )}
        </section>
    )
};

export default MovieList;