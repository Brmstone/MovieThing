import React from "react"
import { useNavigate } from "react-router-dom";

import "./MovieCard.css"

const MovieCard = ({movie}) => {
        
    const navigate = useNavigate();
    const goTo = () => navigate(`/movie/${movie.id}`)
    return (

        <div onClick={ goTo } className="movie_card">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} className="movie_card_image" />
        </div>

    );
};

export default MovieCard;