import { useEffect, useState } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import MovieCard from "../components/MovieCard";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load movies");
        return res.json();
      })
      .then((data) => setMovies(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const updateMovieState = (episode, next) => {
    setMovies((prev) => prev.map((m) => (m.episode === episode ? { ...m, ...next } : m)));
  };

  if (loading) return <div className="text-center py-5"><Spinner animation="border" /></div>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <Row className="g-4">
      {movies.map((movie) => (
        <Col key={movie.episode} xs={12} md={6} lg={4}>
          <MovieCard movie={movie} onStateChange={updateMovieState} />
        </Col>
      ))}
    </Row>
  );
}
