import { useState } from "react";
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const affiliationLogo = {
  Jedi: "/images/jedi.png",
  Sith: "/images/sith.png",
  Rebellion: "/images/rebel.png",
  Empire: "/images/empire.png",
};

const goodAffiliations = new Set(["Jedi", "Rebellion"]);

export default function MovieCard({ movie, onStateChange }) {
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();
  const good = goodAffiliations.has(movie.best_character.affiliation);
  const logo = affiliationLogo[movie.best_character.affiliation];
  const imgSrc = hover && logo ? logo : `/images/${movie.poster}`;
  const hoverClass = hover ? (good ? "affiliation-good" : "affiliation-evil") : "";

  const vote = async (type) => {
    const res = await fetch(`/api/movies/${movie.episode}/${type}`, { method: "POST" });
    if (!res.ok) return;
    const data = await res.json();
    onStateChange(movie.episode, data);
  };

  return (
    <Card
      className={`movie-card h-100 ${hoverClass}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Card.Img variant="top" src={imgSrc} alt={movie.title} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.title}</Card.Title>
        <Card.Subtitle className="mb-3 text-body-secondary">{movie.year}</Card.Subtitle>
        <div className="mt-auto d-flex gap-2 flex-wrap align-items-center">
          <Button variant="link" className="p-0" onClick={() => navigate(`/movie/${movie.episode}`)}>More...</Button>
          <Button variant="outline-success" size="sm" onClick={() => vote("like")}>👍 {movie.likes}</Button>
          <Button variant="outline-danger" size="sm" onClick={() => vote("dislike")}>👎 {movie.dislikes}</Button>
        </div>
      </Card.Body>
    </Card>
  );
}
