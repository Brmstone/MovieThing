import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import './MoviePannel.css';
import Loader from "./Loader";

export default function MoviePannel () {
    
    const { id } = useParams();
    const API_TOKEN = import.meta.env.VITE_TMDB_API_KEY;

    const [movieData, setMovieData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [minLoadingPassed, setMinLoadingPassed] = useState(false);

    useEffect(() => {
        const minLoadingTimer = setTimeout(() => {
            setMinLoadingPassed(true);
        }, 1000);

        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_TOKEN}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Failed to fetch movie data: ${res.status}`);
                }
                return res.json();
            })
            .then(data => {
                if (data.success === false){
                    throw new Error(data.status_message || 'Movie not found');
                }
                setMovieData(data);
                console.log(data);
                setLoading(false);
                setError(null);
            }
            )
            .catch(err => {
                console.error(err);
                setError(err.message);
                setLoading(false);
            })       
            .finally(() => {
                // Wait for minimum loading time to pass before hiding loader
                if (minLoadingPassed) {
                    setLoading(false);
                } else {
                    // If fetch finished before minimum time, wait for timer
                    setTimeout(() => {
                        setLoading(false);
                }, 1000 - (Date.now() - startTime));
            }
            })        
        const startTime = Date.now();
        
        return () => {
            clearTimeout(minLoadingTimer);
        };
    }, [id, minLoadingPassed]);

    const showLoader = loading || !minLoadingPassed;


    return ( 
        <div className="moviePannel">
            { showLoader ? (
            <Loader /> 
            ) : error ? (
                    <div className="error-message">
                        <h2>Something went wrong.</h2>
                        <p>{error}</p>
                        <p>Please try again later or check if the movie ID is correct.</p>
                        <button onClick={() => window.history.back()} className="back-button">
                            Go Back
                        </button>
                </div>
            ) : (
            <div className="moviePannel">
                <img src={`https://image.tmdb.org/t/p/w500${movieData.poster_path}`} className="moviePannelPoster"/>
                <div className="moviePannelText">
                    <h1>
                        {movieData.title}
                    </h1>
                    <div className="averageVote">
                        <h2>
                            AVG : 
                            {movieData.vote_average} / 10
                        </h2>
                    </div>
                    <div className="paragraphMoviePannel">
                        {movieData.overview}
                    </div>
                </div>
            </div>
            )}
        </div>
    );
}