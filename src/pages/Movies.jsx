//import React from 'react'
import MainTitle from "../assets/card-img.avif"
import Plus from "../assets/add-circle-line.svg"
import Thumb from "../assets/thumb-up-line.svg"
import title from "../assets/title-2.webp"
import './movies.css';
import MovieCard from "../components/MovieCard"
function Movies() {
  return (
    <div className="m-section">
    <div className="m-hero">
      {/* <img src={MainTitle} alt="" /> */}
        <img src={title} alt="" />
      <div className="m-hero-button">
        <button className="ply">Play</button>
        <div className="special">
          <button><img src={Plus} alt="" /></button>
          <button><img src={Thumb} alt="" /></button>
        </div>
      </div>
    </div>
    <div className="content">
      <div className="side1">
        <p>In 1986 Madras, a timid eight-year-old boy accidentally locks a feared criminal inside a school restroom. As the man faces hunger and isolation, an unexpected friendship forms between them, transforming both their lives.</p>
      </div>
      <div className="side2">
        <div className="cast">
          <h1>Cast :</h1><p>Vijay Sethupathi
Vijay Sethupathi
Baththa
Lijo Mol Jose
Lijo Mol Jose
Kannima
Hari Krishnan
Thirunavukarasu
Sai Prithviraj
Sabari
Sahasra Sree
Thenmozhi</p>
        </div>
        <div className="genre">
          <h1>Genre :</h1><p>Dark Comedy,Drama,Action</p>
        </div>
      </div>
    </div>
    <MovieCard/>
    </div>
  )
}

export default Movies