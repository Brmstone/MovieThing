import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

import "./Navbar.css";
import Ludo from "../../assets/Ludo.PNG";
import searchEng from "../MovieList/MovieList.jsx"



const Navbar = () => {
    const home = useNavigate();
    const goHome = () => home(`/`)
    return (
    <nav className="navbar">
        <h1 onClick={ goHome }>
            MovieThing
        </h1>
    </nav>);
};

export default Navbar;