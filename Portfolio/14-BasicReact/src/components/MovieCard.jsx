import { useState } from "react";

const affiliationLogo = {
  Jedi: "/images/jedi.png",
  Sith: "/images/sith.png",
  Rebellion: "/images/rebel.png",
  Empire: "/images/empire.png",
};

export default function MovieCard({ movie, good, likes, dislikes, onMore, onLike, onDislike }) {
  const [hover, setHover] = useState(false);
  const logo = affiliationLogo[movie.best_character.affiliation];
  const imgSrc = hover && logo ? logo : `/images/${movie.poster}`;
  const hoverClass = hover ? (good ? "affiliation-good" : "affiliation-evil") : "";

  return (
    <div
      className={`card movie-card h-100 ${hoverClass}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={imgSrc} className="card-img-top" alt={movie.title} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{movie.title}</h5>
        <h6 className="card-subtitle mb-3 text-body-secondary">{movie.year}</h6>
        <div className="mt-auto d-flex gap-2 flex-wrap align-items-center">
          <button className="btn btn-link p-0" onClick={onMore}>More...</button>
          <button className="btn btn-outline-success btn-sm" onClick={onLike}>👍 {likes}</button>
          <button className="btn btn-outline-danger btn-sm" onClick={onDislike}>👎 {dislikes}</button>
        </div>
      </div>
    </div>
  );
}
