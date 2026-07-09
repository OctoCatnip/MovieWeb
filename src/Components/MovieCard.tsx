import React from "react";

interface Movie {
    id: number;
    title: string;
    original_language: string;
    poster_path: string | null;
    vote_average: number;
    release_date: string | null;
    [key: string]: any;
  };
 interface MovieCardProps {
    movie: Movie;
 }

const MovieCard = ({ movie }: MovieCardProps) => {
  const { id, title, vote_average, poster_path, original_language, release_date } = movie;

  return (
    <div className="movie-card">
      {/* <p key={id} className="text-white">
        {title}
      </p> */}
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500${poster_path}`
            : "./src/assets/No-Poster.png"
        }
        alt={title}
      />

      <div className="mt-4">
        <h3>{title}</h3>
        <div className="content">
            <div className="rating">
                <img src="./src/assets/svg/Rating.svg" alt="star" />
                <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
            </div>
            <span>•</span>
            <p className="lang">{original_language}</p>
            <span>•</span>
            <p className="year">{release_date ? release_date.split("-")[0] : "N/A"}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
